import { z } from "zod";
import {
  workoutPlanInsertSchema,
  workoutInsertSchema,
  workoutExerciseInsertSchema,
} from "./workout";

//  Full Plan + Workouts + Exercises
export const createFullWorkoutPlanSchema = workoutPlanInsertSchema.extend({
  workouts: z.array(
    workoutInsertSchema.extend({
      exercises: z.array(workoutExerciseInsertSchema),
    }),
  ),
});

export type CreateFullPlanInput = z.infer<typeof createFullWorkoutPlanSchema>;
