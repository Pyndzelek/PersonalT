import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { eq, and, desc, sql, inArray, asc } from "drizzle-orm";
import type { InferInsertModel } from "drizzle-orm";

import { db } from "@repo/db/client";
import {
  workoutTemplate,
  workoutTemplateExercise,
  exercise,
} from "@repo/db/schemas";
import {
  createWorkoutTemplateSchema,
  updateWorkoutTemplateSchema,
  type ExerciseRowPayload,
} from "@repo/db/validation";

import { auth } from "../lib/auth";

type AuthEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};

type DbExerciseInsert = InferInsertModel<typeof workoutTemplateExercise>;

const mapExercisePayloadToDb = (
  ex: ExerciseRowPayload,
  templateId: string,
  index: number,
): DbExerciseInsert => ({
  id: crypto.randomUUID(),
  templateId,
  exerciseId: ex.exerciseId,
  orderIndex: index,
  sets: ex.sets,
  reps: ex.reps,
  weight: ex.weight != null ? String(ex.weight) : null,
  tempo: ex.tempo ?? null,
  restSeconds: ex.restSeconds ?? null,
  rir: ex.rir ?? null,
  notes: ex.notes ?? null,
});

const validateExercisesOwnership = async (
  exerciseIds: string[],
  trainerId: string,
) => {
  if (exerciseIds.length === 0) return true;

  const validExercises = await db
    .select({ id: exercise.id })
    .from(exercise)
    .where(
      and(inArray(exercise.id, exerciseIds), eq(exercise.trainerId, trainerId)),
    );

  const foundIds = new Set(validExercises.map((e) => e.id));
  const missingIds = exerciseIds.filter((id) => !foundIds.has(id));

  if (missingIds.length > 0) {
    throw new Error(
      `Invalid or unauthorized Exercise IDs: ${missingIds.join(", ")}`,
    );
  }
};

export const workoutTemplatesRoute = new Hono<AuthEnv>()

  .get("/", async (c) => {
    const user = c.get("user");

    try {
      const data = await db
        .select({
          id: workoutTemplate.id,
          title: workoutTemplate.title,
          description: workoutTemplate.description,
          createdAt: workoutTemplate.createdAt,
          updatedAt: workoutTemplate.updatedAt,
          exerciseCount: sql<number>`count(${workoutTemplateExercise.id})::int`,
        })
        .from(workoutTemplate)
        .leftJoin(
          workoutTemplateExercise,
          eq(workoutTemplate.id, workoutTemplateExercise.templateId),
        )
        .where(eq(workoutTemplate.trainerId, user.id))
        .groupBy(workoutTemplate.id)
        .orderBy(asc(workoutTemplate.createdAt));

      return c.json(data);
    } catch (err) {
      console.error("Fetch templates error:", err);
      return c.json({ error: "Failed to fetch templates" }, 500);
    }
  })

  .get("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    const data = await db.query.workoutTemplate.findFirst({
      where: (wt, { eq, and }) => and(eq(wt.id, id), eq(wt.trainerId, user.id)),
      with: {
        exercises: {
          orderBy: (wte, { asc }) => [asc(wte.orderIndex)],
          with: {
            exercise: {
              columns: {
                id: true,
                title: true,
                primaryMuscleGroup: true,
                videoUrl: true,
              },
            },
          },
        },
      },
    });

    if (!data) return c.json({ error: "Workout template not found" }, 404);
    return c.json(data);
  })

  .post("/", zValidator("json", createWorkoutTemplateSchema), async (c) => {
    const user = c.get("user");
    const { exercises, ...templateData } = c.req.valid("json");

    try {
      const uniqueExerciseIds = [
        ...new Set(exercises.map((e) => e.exerciseId)),
      ];
      await validateExercisesOwnership(uniqueExerciseIds, user.id);

      const result = await db.transaction(async (tx) => {
        const [newTemplate] = await tx
          .insert(workoutTemplate)
          .values({
            ...templateData,
            trainerId: user.id,
          })
          .returning();

        if (exercises.length > 0) {
          const exerciseRows = exercises.map((ex, index) =>
            mapExercisePayloadToDb(ex, newTemplate.id, index),
          );

          await tx.insert(workoutTemplateExercise).values(exerciseRows);
        }

        return newTemplate;
      });

      return c.json(result, 201);
    } catch (err) {
      if (
        err instanceof Error &&
        err.message.includes("Invalid or unauthorized")
      ) {
        return c.json({ error: err.message }, 400);
      }
      console.error("Create template error:", err);
      return c.json({ error: "Failed to create workout template" }, 500);
    }
  })

  .patch("/:id", zValidator("json", updateWorkoutTemplateSchema), async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");
    const { exercises, ...templateData } = c.req.valid("json");

    const existing = await db.query.workoutTemplate.findFirst({
      where: (wt, { eq, and }) => and(eq(wt.id, id), eq(wt.trainerId, user.id)),
      columns: { id: true },
    });

    if (!existing) {
      return c.json({ error: "Unauthorized or Not Found" }, 404);
    }

    try {
      if (exercises && exercises.length > 0) {
        const uniqueExerciseIds = [
          ...new Set(exercises.map((e) => e.exerciseId)),
        ];
        await validateExercisesOwnership(uniqueExerciseIds, user.id);
      }

      const result = await db.transaction(async (tx) => {
        const [updatedTemplate] = await tx
          .update(workoutTemplate)
          .set({
            ...templateData,
            updatedAt: new Date(),
          })
          .where(eq(workoutTemplate.id, id))
          .returning();

        if (exercises !== undefined) {
          await tx
            .delete(workoutTemplateExercise)
            .where(eq(workoutTemplateExercise.templateId, id));

          if (exercises.length > 0) {
            const exerciseRows = exercises.map((ex, index) =>
              mapExercisePayloadToDb(ex, id, index),
            );
            await tx.insert(workoutTemplateExercise).values(exerciseRows);
          }
        }

        return updatedTemplate;
      });

      return c.json(result);
    } catch (err) {
      if (
        err instanceof Error &&
        err.message.includes("Invalid or unauthorized")
      ) {
        return c.json({ error: err.message }, 400);
      }
      console.error("Update template error:", err);
      return c.json({ error: "Failed to update workout template" }, 500);
    }
  })

  .delete("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    try {
      const [deleted] = await db
        .delete(workoutTemplate)
        .where(
          and(
            eq(workoutTemplate.id, id),
            eq(workoutTemplate.trainerId, user.id),
          ),
        )
        .returning({ id: workoutTemplate.id });

      if (!deleted) return c.json({ error: "Unauthorized or Not Found" }, 404);

      return c.json({ success: true, id: deleted.id });
    } catch (err) {
      console.error("Delete template error:", err);
      return c.json({ error: "Failed to delete template" }, 500);
    }
  });
