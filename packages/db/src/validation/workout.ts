import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import {
  exercise,
  workoutPlan,
  workout,
  workoutExercise,
  clientWorkoutPlan,
  workoutCompletion,
  workoutTemplate,
  workoutTemplateExercise,
} from "../schema/workout";
import { z } from "zod";

// EXERCISES

export const exerciseSelectSchema = createSelectSchema(exercise);
export const exerciseInsertSchema = createInsertSchema(exercise, {
  title: (schema) =>
    schema.min(3, "Nazwa ćwiczenia musi mieć co najmniej 3 znaki").max(255),
  description: (schema) =>
    schema.min(10, "Opis musi mieć co najmniej 10 znaków").max(5000),
  instructions: (schema) =>
    schema.min(10, "Instrukcje muszą mieć co najmniej 10 znaków").max(5000),
  videoUrl: (schema) => schema.url().optional().nullable().or(z.literal("")),
}).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
});

export const exerciseUpdateSchema = exerciseInsertSchema.partial();

// WORKOUT PLANS
export const workoutPlanSelectSchema = createSelectSchema(workoutPlan);
export const workoutPlanInsertSchema = createInsertSchema(workoutPlan).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
});

// WORKOUTS (Days)

export const workoutSelectSchema = createSelectSchema(workout);
export const workoutInsertSchema = createInsertSchema(workout).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// WORKOUT EXERCISES

//  JSON
const advancedConfigSchema = z
  .array(
    z.object({
      set: z.number(),
      reps: z.string().optional(),
      weight: z.number().optional(),
      rest: z.number().optional(),
      note: z.string().optional(),
    }),
  )
  .nullable();

export const workoutExerciseSelectSchema = createSelectSchema(workoutExercise, {
  advancedConfig: advancedConfigSchema,
});

export const workoutExerciseInsertSchema = createInsertSchema(workoutExercise, {
  advancedConfig: advancedConfigSchema,
}).omit({
  id: true,
  createdAt: true,
  orderIndex: true,
  workoutId: true,
});

// WORKOUT TEMPLATES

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

// CLIENT ASSIGNMENTS

export const clientPlanSelectSchema = createSelectSchema(clientWorkoutPlan);
export const clientPlanAssignSchema = createInsertSchema(clientWorkoutPlan, {
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable(),
}).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  currentWeek: true,
  isActive: true,
});

// COMPLETION
export const workoutCompletionInsertSchema = createInsertSchema(
  workoutCompletion,
  {
    dateCompleted: z.coerce.date(),
  },
).omit({
  id: true,
  createdAt: true,
});

// TYPES
export type Exercise = z.infer<typeof exerciseSelectSchema>;
export type NewExercise = z.infer<typeof exerciseInsertSchema>;
export type WorkoutPlan = z.infer<typeof workoutPlanSelectSchema>;
export type WorkoutLog = z.infer<typeof workoutCompletionInsertSchema>;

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
