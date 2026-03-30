import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { eq, and, asc } from "drizzle-orm";

import { db } from "@repo/db/client";
import { exercise, muscleGroupEnum } from "@repo/db/schemas";
import {
  exerciseInsertSchema,
  exerciseUpdateSchema,
} from "@repo/db/validation";

import { auth } from "../lib/auth";

type AuthEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};

// INITIALIZE HONO WITH AuthEnv
export const exercisesRoute = new Hono<AuthEnv>()

  .get("/", async (c) => {
    const user = c.get("user");

    let targetTrainerId: string | null = null;

    if (user.role === "trainer") {
      targetTrainerId = user.id;
    } else if (user.role === "client") {
      targetTrainerId = user.trainerId;
    }
    //  clients who haven't been assigned a trainer yet
    if (!targetTrainerId) {
      return c.json({ error: "No trainer associated with this account." }, 400);
    }

    const data = await db.query.exercise.findMany({
      where: (ex, { eq, and }) =>
        and(eq(ex.trainerId, targetTrainerId), eq(ex.isArchived, false)),
      orderBy: (ex, { asc }) => [asc(ex.createdAt)],
    });

    return c.json(data);
  })

  .get("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    const data = await db.query.exercise.findFirst({
      where: (ex, { eq, and }) => and(eq(ex.id, id), eq(ex.trainerId, user.id)),
    });

    if (!data) return c.json({ error: "Exercise not found" }, 404);
    return c.json(data);
  })

  .post("/", zValidator("json", exerciseInsertSchema), async (c) => {
    const user = c.get("user");
    const input = c.req.valid("json");

    const [newItem] = await db
      .insert(exercise)
      .values({
        title: input.title,
        description: input.description,
        instructions: input.instructions,
        primaryMuscleGroup:
          input.primaryMuscleGroup as (typeof muscleGroupEnum.enumValues)[number],
        videoUrl: input.videoUrl,
        trainerId: user.id,
      })
      .returning();

    return c.json(newItem, 201);
  })

  .patch("/:id", zValidator("json", exerciseUpdateSchema), async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");
    const input = c.req.valid("json");

    // Verify existence & ownership
    const existing = await db.query.exercise.findFirst({
      where: (ex, { eq, and }) => and(eq(ex.id, id), eq(ex.trainerId, user.id)),
    });

    if (!existing) {
      return c.json({ error: "Unauthorized or Not Found" }, 404);
    }

    const [updated] = await db
      .update(exercise)
      .set({
        ...input,
        primaryMuscleGroup: input.primaryMuscleGroup
          ? (input.primaryMuscleGroup as (typeof muscleGroupEnum.enumValues)[number])
          : undefined,
        updatedAt: new Date(),
      })
      .where(eq(exercise.id, id))
      .returning();

    return c.json(updated);
  })

  .delete("/:id", async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");

    const [archived] = await db
      .update(exercise)
      .set({ isArchived: true })
      .where(and(eq(exercise.id, id), eq(exercise.trainerId, user.id)))
      .returning();

    if (!archived) return c.json({ error: "Unauthorized or Not Found" }, 404);

    return c.json({ success: true, id: archived.id });
  });
