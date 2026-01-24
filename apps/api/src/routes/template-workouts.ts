import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { eq, and, desc, sql } from "drizzle-orm";

import { db } from "@repo/db/client";
import { workoutTemplate, workoutTemplateExercise } from "@repo/db/schemas";
import {
  createWorkoutTemplateSchema,
  updateWorkoutTemplateSchema,
} from "@repo/db/validation";

import { auth } from "../lib/auth";

type AuthEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};

export const workoutTemplatesRoute = new Hono<AuthEnv>()

  // ALL TEMPLATES with Exercise Count
  .get("/", async (c) => {
    const user = c.get("user");

    const data = await db
      .select({
        id: workoutTemplate.id,
        title: workoutTemplate.title,
        description: workoutTemplate.description,
        createdAt: workoutTemplate.createdAt,
        updatedAt: workoutTemplate.updatedAt,

        exerciseCount:
          sql<number>`count(${workoutTemplateExercise.id})`.mapWith(Number),
      })
      .from(workoutTemplate)
      .leftJoin(
        workoutTemplateExercise,
        eq(workoutTemplate.id, workoutTemplateExercise.templateId),
      )
      .where(eq(workoutTemplate.trainerId, user.id))
      .groupBy(workoutTemplate.id)
      .orderBy(desc(workoutTemplate.createdAt));

    return c.json(data);
  })

  // SINGLE TEMPLATE (With Exercises)
  .get("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    const data = await db.query.workoutTemplate.findFirst({
      where: (wt, { eq, and }) => and(eq(wt.id, id), eq(wt.trainerId, user.id)),
      with: {
        exercises: {
          orderBy: (wte, { asc }) => [asc(wte.orderIndex)],
          with: {
            exercise: true,
          },
        },
      },
    });

    if (!data) return c.json({ error: "Workout template not found" }, 404);
    return c.json(data);
  })

  // 3. CREATE TEMPLATE (Transactional)
  .post("/", zValidator("json", createWorkoutTemplateSchema), async (c) => {
    const user = c.get("user");
    const { exercises, ...templateData } = c.req.valid("json");

    try {
      const result = await db.transaction(async (tx) => {
        // A. Insert Template Header
        const [newTemplate] = await tx
          .insert(workoutTemplate)
          .values({
            ...templateData,
            trainerId: user.id,
          })
          .returning();

        if (exercises && exercises.length > 0) {
          const exerciseRows = exercises.map((ex, index) => ({
            templateId: newTemplate.id,
            exerciseId: ex.exerciseId,
            orderIndex: index,
            sets: ex.sets,
            reps: ex.reps,
            weight: ex.weight ? String(ex.weight) : null,
            tempo: ex.tempo,
            restSeconds: ex.restSeconds,
            rir: ex.rir,
            notes: ex.notes,
          }));

          await tx.insert(workoutTemplateExercise).values(exerciseRows);
        }

        return newTemplate;
      });

      return c.json(result, 201);
    } catch (err) {
      console.error("Create template error:", err);
      return c.json({ error: "Failed to create workout template" }, 500);
    }
  })

  // 4. UPDATE TEMPLATE
  .patch("/:id", zValidator("json", updateWorkoutTemplateSchema), async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");
    const { exercises, ...templateData } = c.req.valid("json");

    // Verify ownership
    const existing = await db.query.workoutTemplate.findFirst({
      where: (wt, { eq, and }) => and(eq(wt.id, id), eq(wt.trainerId, user.id)),
    });

    if (!existing) {
      return c.json({ error: "Unauthorized or Not Found" }, 404);
    }

    try {
      const result = await db.transaction(async (tx) => {
        const [updatedTemplate] = await tx
          .update(workoutTemplate)
          .set({
            ...templateData,
            updatedAt: new Date(),
          })
          .where(eq(workoutTemplate.id, id))
          .returning();

        if (exercises) {
          await tx
            .delete(workoutTemplateExercise)
            .where(eq(workoutTemplateExercise.templateId, id));

          if (exercises.length > 0) {
            const exerciseRows = exercises.map((ex, index) => ({
              templateId: id,
              exerciseId: ex.exerciseId,
              orderIndex: index,
              sets: ex.sets,
              reps: ex.reps,
              weight: ex.weight ? String(ex.weight) : null,
              tempo: ex.tempo,
              restSeconds: ex.restSeconds,
              rir: ex.rir,
              notes: ex.notes,
            }));

            await tx.insert(workoutTemplateExercise).values(exerciseRows);
          }
        }

        return updatedTemplate;
      });

      return c.json(result);
    } catch (err) {
      console.error("Update template error:", err);
      return c.json({ error: "Failed to update workout template" }, 500);
    }
  })

  // 5. DELETE TEMPLATE
  .delete("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");
    const [deleted] = await db
      .delete(workoutTemplate)
      .where(
        and(eq(workoutTemplate.id, id), eq(workoutTemplate.trainerId, user.id)),
      )
      .returning();

    if (!deleted) return c.json({ error: "Unauthorized or Not Found" }, 404);

    return c.json({ success: true, id: deleted.id });
  });
