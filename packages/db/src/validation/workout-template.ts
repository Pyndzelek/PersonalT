import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { workoutTemplate, workoutTemplateExercise } from "../schema/workout";
import { z } from "zod";

export const workoutTemplateSelectSchema = createSelectSchema(workoutTemplate);

export const workoutTemplateInsertSchema = createInsertSchema(workoutTemplate, {
  title: (schema) => schema.min(1, "Tytuł jest wymagany").max(255),
  description: (schema) => schema.optional(),
}).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
});

// --- TEMPLATE EXERCISES ---

export const workoutTemplateExerciseSelectSchema = createSelectSchema(
  workoutTemplateExercise,
);

// Schema for a single exercise row within a template
export const workoutTemplateExerciseInsertSchema = createInsertSchema(
  workoutTemplateExercise,
  {
    sets: (schema) => schema.min(1, "Serie są wymagane").default(3),
    reps: (schema) => schema.min(1, "Powtórzenia są wymagane"),
    weight: (schema) => schema.optional().nullable(),
    restSeconds: (schema) => schema.optional().nullable(),
    rir: (schema) => schema.optional().nullable(),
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

// API SCHEMAS

// POST /api/workouts
export const createWorkoutTemplateSchema = workoutTemplateInsertSchema.extend({
  exercises: z
    .array(
      workoutTemplateExerciseInsertSchema,
      "Musisz dodać co najmniej jedno ćwiczenie",
    )
    .min(1),
});

// PATCH /api/workouts/:id
export const updateWorkoutTemplateSchema =
  createWorkoutTemplateSchema.partial();

// TEMPLATE Workout types
export type WorkoutTemplate = z.infer<typeof workoutTemplateSelectSchema>;
export type ExerciseTemplate = z.infer<
  typeof workoutTemplateExerciseSelectSchema
>;

//Those are sent from fronted to backend
export type NewWorkoutTemplatePayload = z.infer<
  typeof createWorkoutTemplateSchema
>;
export type NewTemplateExercisePayload = z.infer<
  typeof workoutTemplateExerciseInsertSchema
>;
