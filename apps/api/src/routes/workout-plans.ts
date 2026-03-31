import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { eq, and, desc, sql } from "drizzle-orm";

import { db } from "@repo/db/client";
import {
  workoutPlan,
  clientWorkoutPlan,
  workout,
  workoutExercise,
} from "@repo/db/schemas";
import {
  createWorkoutPlanSchema,
  type ClientActiveWorkoutPlan,
  type ClientWorkoutExercise,
} from "@repo/db/validation";

import { auth } from "../lib/auth";

type AuthEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};

export const workoutPlansRoute = new Hono<AuthEnv>()

  /**
     all workout plans created by the logged-in trainer.
   */
  .get("/", async (c) => {
    const user = c.get("user");

    try {
      const plans = await db.query.workoutPlan.findMany({
        where: (wp, { eq, and }) =>
          and(eq(wp.trainerId, user.id), eq(wp.isArchived, false)),
        orderBy: [desc(workoutPlan.createdAt)],
        with: {
          activeAssignments: {
            with: {
              client: {
                columns: {
                  id: true,
                  name: true,
                  image: true,
                },
              },
            },
          },
        },
      });

      return c.json(plans);
    } catch (err) {
      console.error("Fetch plans error:", err);
      return c.json({ error: "Failed to fetch workout plans" }, 500);
    }
  })

  .get("/my-active-plan", async (c) => {
    const user = c.get("user");

    try {
      const activeAssignment = await db.query.clientWorkoutPlan.findFirst({
        where: (cwp, { eq, and }) =>
          and(
            eq(cwp.clientId, user.id), // Must belong to the logged-in user
            eq(cwp.isActive, true), // Must be the actively assigned plan
          ),
        with: {
          plan: {
            with: {
              workouts: {
                orderBy: (w, { asc }) => [asc(w.orderIndex)],
                with: {
                  exercises: {
                    orderBy: (we, { asc }) => [asc(we.orderIndex)],
                    with: {
                      exercise: {
                        columns: {
                          id: true,
                          title: true,
                          description: true,
                          instructions: true,
                          primaryMuscleGroup: true,
                          videoUrl: true,
                          isArchived: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });

      // assignment doesn't exist
      if (!activeAssignment || !activeAssignment.plan) {
        return c.json(
          {
            error: "No active workout plan found. Please contact your trainer.",
          },
          404,
        );
      }

      // check if the trainer archived the plan entirely
      if (activeAssignment.plan.isArchived) {
        return c.json(
          {
            error:
              "Your active plan is no longer available. Please contact your trainer.",
          },
          404, // Or 410 Gone
        );
      }

      const mappedWorkouts = activeAssignment.plan.workouts.map((workout) => {
        const { exercises, ...restWorkout } = workout;

        return {
          ...restWorkout,
          // Rename 'exercises' to 'workoutExercises'
          workoutExercises: exercises
            .filter((we) => !we.exercise.isArchived)
            .map((we) => {
              const { exercise, ...restWe } = we;
              return {
                ...restWe,
                // Rename 'exercise' to 'exerciseDetails'
                exerciseDetails: exercise,
              } as ClientWorkoutExercise;
            }),
        };
      });

      // final response payload
      const responsePayload: ClientActiveWorkoutPlan = {
        ...activeAssignment.plan,
        workouts: mappedWorkouts,
        assignmentDetails: {
          startDate: activeAssignment.startDate,
          endDate: activeAssignment.endDate,
          currentWeek: activeAssignment.currentWeek,
        },
      };

      // ClientActiveWorkoutPlan
      return c.json(responsePayload, 200);
    } catch (err) {
      console.error("[GET /my-active-plan] Critical database failure:", err);
      return c.json(
        {
          error:
            "An unexpected server error occurred while retrieving your workout plan.",
        },
        500,
      );
    }
  })

  /**
   Get full details of a specific workout plan (including workouts and exercises).
   */
  .get("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    try {
      const plan = await db.query.workoutPlan.findFirst({
        where: (wp, { eq, and }) =>
          and(eq(wp.id, id), eq(wp.trainerId, user.id)),
        with: {
          workouts: {
            orderBy: (w, { asc }) => [asc(w.orderIndex)],
            with: {
              exercises: {
                orderBy: (we, { asc }) => [asc(we.orderIndex)],
                with: {
                  exercise: {
                    columns: {
                      id: true,
                      title: true,
                      primaryMuscleGroup: true,
                    },
                  },
                },
              },
            },
          },
          activeAssignments: {
            columns: {
              startDate: true,
              endDate: true,
              isActive: true,
              currentWeek: true,
            },
            with: {
              client: {
                columns: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
        },
      });

      if (!plan) {
        return c.json({ error: "Workout plan not found" }, 404);
      }

      return c.json(plan);
    } catch (err) {
      console.error("Fetch plan details error:", err);
      return c.json({ error: "Failed to fetch plan details" }, 500);
    }
  })

  /**
   Create a new workout plan with all nested workouts and exercises in a single transaction.
   */
  .post("/", zValidator("json", createWorkoutPlanSchema), async (c) => {
    const user = c.get("user");
    const { clientId, plan, startDate, endDate } = c.req.valid("json");

    try {
      //transaction to ensure all data is saved together or not at all
      const result = await db.transaction(async (tx) => {
        // STEP 0: ENFORCE "ONE ACTIVE PLAN" RULE
        // Deactivate any existing active plans for this client immediately.
        await tx
          .update(clientWorkoutPlan)
          .set({
            isActive: false,
            endDate: new Date(),
          })
          .where(
            and(
              eq(clientWorkoutPlan.clientId, clientId),
              eq(clientWorkoutPlan.isActive, true),
            ),
          );

        // 1. Create the Master Plan Record
        const [newPlan] = await tx
          .insert(workoutPlan)
          .values({
            trainerId: user.id,
            title: plan.title,
            description: plan.description,
            durationWeeks: plan.durationWeeks,
          })
          .returning();

        // 2. Create Workouts and their Exercises
        if (plan.workouts && plan.workouts.length > 0) {
          for (const workoutData of plan.workouts) {
            // Destructure to remove 'tempId' which is frontend-only
            const { tempId, exercises, ...cleanWorkoutData } = workoutData;

            const [newWorkout] = await tx
              .insert(workout)
              .values({
                ...cleanWorkoutData,
                workoutPlanId: newPlan.id,
              })
              .returning();

            // Create Exercises for this Workout
            if (exercises && exercises.length > 0) {
              const exerciseRow = exercises.map((ex, index) => {
                const {
                  tempId: _t,
                  orderIndex: _ignored,
                  ...cleanExerciseData
                } = ex;
                return {
                  ...cleanExerciseData,
                  workoutId: newWorkout.id,
                  orderIndex: index,
                  // Ensure weight/reps are strings/numbers as DB expects
                  weight: cleanExerciseData.weight
                    ? String(cleanExerciseData.weight)
                    : null,
                };
              });

              await tx.insert(workoutExercise).values(exerciseRow);
            }
          }
        }

        // 3. Assign Plan to Client
        await tx.insert(clientWorkoutPlan).values({
          clientId: clientId,
          trainerId: user.id,
          workoutPlanId: newPlan.id,
          startDate: startDate,
          endDate: endDate || null,
          isActive: true,
        });

        return newPlan;
      });

      return c.json(
        { success: true, message: "Plan created successfully", id: result.id },
        201,
      );
    } catch (err) {
      console.error("Create plan error:", err);
      // Differentiate between validation/constraint errors and server errors if needed
      return c.json(
        { error: "Failed to create workout plan. Please try again." },
        500,
      );
    }
  })
  /**
   Update an existing workout plan and its nested workouts/exercises.
   Does not affect client assignments.
   */
  .put("/:id", zValidator("json", createWorkoutPlanSchema), async (c) => {
    const user = c.get("user");
    const planId = c.req.param("id");
    const { plan } = c.req.valid("json");

    console.log("Received update request for plan ID:", planId);

    try {
      // ownership and existence
      const existingPlan = await db.query.workoutPlan.findFirst({
        where: (wp, { eq, and }) =>
          and(eq(wp.id, planId), eq(wp.trainerId, user.id)),
      });

      if (!existingPlan) {
        return c.json({ error: "Plan not found or unauthorized" }, 404);
      }

      await db.transaction(async (tx) => {
        await tx
          .update(workoutPlan)
          .set({
            title: plan.title,
            description: plan.description,
            durationWeeks: plan.durationWeeks,
          })
          .where(eq(workoutPlan.id, planId));

        const oldWorkouts = await tx
          .select({ id: workout.id })
          .from(workout)
          .where(eq(workout.workoutPlanId, planId));

        if (oldWorkouts.length > 0) {
          for (const ow of oldWorkouts) {
            await tx
              .delete(workoutExercise)
              .where(eq(workoutExercise.workoutId, ow.id));
          }
          await tx.delete(workout).where(eq(workout.workoutPlanId, planId));
        }

        if (plan.workouts && plan.workouts.length > 0) {
          for (const workoutData of plan.workouts) {
            const { tempId, exercises, ...cleanWorkoutData } = workoutData;

            const [newWorkout] = await tx
              .insert(workout)
              .values({
                ...cleanWorkoutData,
                workoutPlanId: planId,
              })
              .returning();

            if (exercises && exercises.length > 0) {
              const exerciseRow = exercises.map((ex, index) => {
                const {
                  tempId: _t,
                  orderIndex: _ignored,
                  ...cleanExerciseData
                } = ex;
                return {
                  ...cleanExerciseData,
                  workoutId: newWorkout.id,
                  orderIndex: index,
                  weight: cleanExerciseData.weight
                    ? String(cleanExerciseData.weight)
                    : null,
                };
              });

              await tx.insert(workoutExercise).values(exerciseRow);
            }
          }
        }
      });

      return c.json(
        { success: true, message: "Plan updated successfully", id: planId },
        200,
      );
    } catch (err) {
      console.error("Update plan error:", err);
      return c.json({ error: "Failed to update workout plan." }, 500);
    }
  })
  .delete("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    try {
      const result = await db
        .delete(workoutPlan)
        .where(and(eq(workoutPlan.id, id), eq(workoutPlan.trainerId, user.id)))
        .returning({ id: workoutPlan.id });

      if (result.length === 0) {
        return c.json(
          {
            error: "Plan not found or you do not have permission to delete it",
          },
          404,
        );
      }

      return c.json({ success: true, id: result[0].id });
    } catch (err) {
      console.error("Delete plan error:", err);

      return c.json(
        {
          error:
            "Failed to delete plan. Ensure no active dependencies prevent deletion.",
        },
        500,
      );
    }
  });
