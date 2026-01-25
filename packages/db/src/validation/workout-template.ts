import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { workoutTemplate, workoutTemplateExercise } from "../schema/workout";
import { z } from "zod";

export const workoutTemplateSelectSchema = createSelectSchema(workoutTemplate);

export const workoutTemplateInsertSchema = createInsertSchema(workoutTemplate, {
  title: (schema) => schema.min(1, "Tytuł jest wymagany").max(255),
  description: (schema) => schema.optional().nullable(),
}).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
});

export const workoutTemplateExerciseSchema = createInsertSchema(
  workoutTemplateExercise,
  {
    sets: (schema) =>
      z.coerce.number().int().min(1, "Serie są wymagane").default(3),
    reps: (schema) => schema.min(1, "Powtórzenia są wymagane"),

    weight: (schema) => z.coerce.number().nonnegative().optional().nullable(),

    restSeconds: (schema) =>
      z.coerce.number().int().nonnegative().optional().nullable(),
    rir: (schema) =>
      z.coerce.number().int().nonnegative().optional().nullable(),
    tempo: (schema) => schema.optional().nullable(),
    notes: (schema) => schema.optional().nullable(),
  },
)
  .omit({
    id: true,
    templateId: true,
    orderIndex: true,
  })
  .extend({
    exerciseId: z.string().uuid(),
  });

// POST /api/workouts
export const createWorkoutTemplateSchema = workoutTemplateInsertSchema.extend({
  exercises: z
    .array(workoutTemplateExerciseSchema)
    .min(1, "Musisz dodać co najmniej jedno ćwiczenie"),
});

// PATCH /api/workouts/:id
export const updateWorkoutTemplateSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().optional().nullable(),
  exercises: z.array(workoutTemplateExerciseSchema).optional(),
});

//  TYPES
export type WorkoutTemplate = z.infer<typeof workoutTemplateSelectSchema>;
export type NewWorkoutTemplatePayload = z.infer<
  typeof createWorkoutTemplateSchema
>;
export type UpdateWorkoutTemplatePayload = z.infer<
  typeof updateWorkoutTemplateSchema
>;
export type ExerciseRowPayload = z.infer<typeof workoutTemplateExerciseSchema>;
