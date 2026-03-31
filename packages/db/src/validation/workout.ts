import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import {
  exercise,
  workoutPlan,
  workout,
  workoutExercise,
  clientWorkoutPlan,
  workoutCompletion,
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

// Workout Plan
export const selectWorkoutPlanSchema = createSelectSchema(workoutPlan);
export const insertWorkoutPlanSchema = createInsertSchema(workoutPlan, {
  title: z.string().min(1, "Tytuł jest wymagany").max(200),
  description: z.string().max(1000).optional(),
  durationWeeks: z.coerce
    .number()
    .int()
    .min(1, "min 1 tydzien")
    .max(20, "max 20 tygodni"),
}).omit({
  id: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
  isArchived: true,
});

// Workout
export const selectWorkoutSchema = createSelectSchema(workout);
export const insertWorkoutSchema = createInsertSchema(workout, {
  title: z.string().min(1, "Tytuł jest wymagany").max(200),
  description: z.string().max(1000).optional(),
  orderIndex: z.coerce.number().int().min(0),
}).omit({
  id: true,
  workoutPlanId: true,
  createdAt: true,
  updatedAt: true,
});

// Workout Exercise
const advancedConfigSchema = z
  .array(
    z.object({
      set: z.coerce.number(),
      reps: z.string().optional(),
      weight: z.coerce.number().optional(),
      rest: z.coerce.number().optional(),
      note: z.string().optional(),
    }),
  )
  .nullable()
  .optional();

export const selectWorkoutExerciseSchema = createSelectSchema(workoutExercise);
export const insertWorkoutExerciseSchema = createInsertSchema(workoutExercise, {
  sets: z.number().int().min(1).max(20),
  reps: z.string().min(1, "Powtórzenia są wymagane"),
  weight: z.string().optional(),
  tempo: z.string().max(20).optional(),
  restSeconds: z.coerce.number().int().min(0).max(600).optional(),
  rir: z.coerce.number().int().min(0).max(10).optional(),
  notes: z.string().max(500).optional(),
  orderIndex: z.coerce.number().int().min(0),
  advancedConfig: advancedConfigSchema,
}).omit({
  id: true,
  workoutId: true,
  createdAt: true,
});

// WORKOUT PLAN CREATOR SCHEMAS FRONTEND! steps - stages of creating a workout, I decided to seperate it into three parts

// Step 1: Basic plan information
export const workoutPlanBasicSchema = z.object({
  title: z.string().min(1, "Tytuł jest wymagany").max(200),
  description: z.string().max(1000).min(1, "Opis jest wymagany"),
  durationWeeks: z.coerce
    .number()
    .int()
    .min(1, "Jak plan moze trwać mniej niż 1 tydzień?")
    .max(20, "Stary, plan nie może trwać dłużej niż 20 tygodni!"),
});

// Step 2: Workout exercise (exercise with parameters)
export const workoutExerciseInputSchema = z.object({
  exerciseId: z.string().min(1, "Wybierz ćwiczenie"),
  tempId: z.string().optional(), // Temporary ID for frontend management
  orderIndex: z.coerce.number().int().min(0),
  sets: z.coerce.number("Podaj liczbę").int().min(1, "minimum 1").default(3),
  reps: z.string().min(1, "Wymagane").default("10"),
  weight: z.coerce.number().optional().nullable(), // Nullable for empty fields
  tempo: z.string().max(20).optional().nullable(),
  restSeconds: z.coerce.number().int().min(0).max(999).optional().nullable(),
  rir: z.coerce.number().int().min(0).max(10).optional().nullable(),
  notes: z
    .string()
    .max(500, "Maksymalna długość notatek to 500 znaków")
    .optional()
    .nullable(),
  advancedConfig: advancedConfigSchema,
});

// Step 2: Individual workout (title, description, array of exercises)
export const workoutInputSchema = z.object({
  tempId: z.string().optional(), // Temporary ID for frontend management
  title: z.string().min(1, "Tytuł treningu jest wymagany").max(200),
  description: z.string().max(1000).optional(),
  orderIndex: z.coerce.number().int().min(0),
  exercises: z
    .array(workoutExerciseInputSchema)
    .min(1, "Co najmniej jedno ćwiczenie jest wymagane"),
});

// Complete workout plan form (all 3 steps combined)
export const workoutPlanFormSchema = workoutPlanBasicSchema.extend({
  workouts: z
    .array(workoutInputSchema)
    .min(1, "Co najmniej jeden trening jest wymagany"),
});

// For creating with client assignment  API endpoint
export const createWorkoutPlanSchema = z.object({
  clientId: z.string().min(1, "Klient jest wymagany"),
  plan: workoutPlanFormSchema,

  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
});

// TYPES

export type Exercise = z.infer<typeof exerciseSelectSchema>;
export type NewExercise = z.infer<typeof exerciseInsertSchema>;

export type WorkoutPlan = z.infer<typeof selectWorkoutPlanSchema>;
export type WorkoutPlanBasic = z.infer<typeof workoutPlanBasicSchema>;

export type Workout = z.infer<typeof selectWorkoutSchema>;
export type WorkoutInput = z.infer<typeof workoutInputSchema>;

export type WorkoutExercise = z.infer<typeof selectWorkoutExerciseSchema>;
export type WorkoutExerciseInput = z.infer<typeof workoutExerciseInputSchema>;

export type WorkoutPlanForm = z.infer<typeof workoutPlanFormSchema>;
export type CreateWorkoutPlan = z.infer<typeof createWorkoutPlanSchema>;

// --- API RESPONSE TYPES ---
export type WorkoutPlanListItem = WorkoutPlan & {
  assignedClient: {
    startDate: Date;
    endDate: Date | null;
    client: {
      id: string;
      name: string;
      image: string | null;
    };
  }[];
};

export type WorkoutPlanDetail = WorkoutPlan & {
  assignedClient: {
    startDate: Date;
    endDate: Date | null;
    isActive: boolean;
    currentWeek: number;
    client: {
      id: string;
      name: string;
      email: string;
    };
  }[];
  workouts: (Workout & {
    exercises: (WorkoutExercise & {
      exercise: {
        id: string;
        title: string;
        primaryMuscleGroup: string;
      };
    })[];
  })[];
};

// --- DEDICATED TYPES FOR ACTIVE WORKOUT PLAN ON MOBILE ---

export type ClientExerciseDetails = Pick<
  Exercise,
  | "id"
  | "title"
  | "description"
  | "instructions"
  | "primaryMuscleGroup"
  | "videoUrl"
  | "isArchived"
>;

export type ClientWorkoutExercise = WorkoutExercise & {
  exerciseDetails: ClientExerciseDetails;
};

export type ClientWorkout = Workout & {
  workoutExercises: ClientWorkoutExercise[];
};

export type ClientActiveWorkoutPlan = WorkoutPlan & {
  workouts: ClientWorkout[];
  assignmentDetails: {
    startDate: Date;
    endDate: Date | null;
    currentWeek: number;
  };
};
