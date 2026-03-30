import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../client";
import type {
  ClientActiveWorkoutPlan,
  ClientExerciseDetails,
  WorkoutPlanDetail,
} from "@repo/db/validation";

export function useWorkoutPlanById(planId: string) {
  return useQuery({
    // A static key because the user only has one active plan
    queryKey: ["workout-plan", planId],

    queryFn: async () => {
      // Note: Make sure you create this specific endpoint on your Hono backend!
      // e.g., app.get('/api/workout-plans/my-active-plan', ...)
      const res = await apiClient.api["workout-plans"][":id"].$get({
        param: { id: planId },
      });

      if (!res.ok) {
        const errorData = await res.json();
        if ("error" in errorData) {
          throw new Error(errorData.error);
        }

        throw new Error("Failed to fetch workout plan");
      }

      // Automatically cast to your massive nested Drizzle/Zod type
      const rawData = await res.json();
      return {
        ...rawData,
        createdAt: new Date(rawData.createdAt),
        updatedAt: new Date(rawData.updatedAt),
        workouts: rawData.workouts?.map((workout: any) => ({
          ...workout,
          createdAt: new Date(workout.createdAt),
          updatedAt: new Date(workout.updatedAt),
          exercises: workout.exercises?.map((we: any) => ({
            ...we,
            createdAt: new Date(we.createdAt),
            updatedAt: new Date(we.updatedAt),
          })),
        })),
        assignedClient: rawData.activeAssignments?.map((cp: any) => ({
          ...cp,
          startDate: new Date(cp.startDate),
          endDate: cp.endDate ? new Date(cp.endDate) : null,
        })),
      } as WorkoutPlanDetail;
    },
    // Cache settings specific to a workout plan
    staleTime: 1000 * 60 * 15, // Consider data fresh for 15 minutes
  });
}

export function useActiveWorkoutPlan<TData = ClientActiveWorkoutPlan | null>(
  select?: (data: ClientActiveWorkoutPlan | null) => TData,
) {
  return useQuery({
    queryKey: ["workout-plan", "active"],

    queryFn: async () => {
      const res = await apiClient.api["workout-plans"]["my-active-plan"].$get();

      if (res.status === 404) {
        // UI empty state: User simply has no active plan, so return null
        console.warn("No active workout plan found for user.");
        return null;
      }

      if (!res.ok) {
        // If it's a 401, they got logged out or the token died.
        if ((res.status as number) === 401) {
          throw new Error("UNAUTHORIZED");
        }

        // Try to parse the backend error message, fallback to generic
        const errorData = await res
          .json()
          .catch(() => ({ error: "Unknown server error" }));
        throw new Error(
          (errorData as any).error || "Failed to fetch active workout plan.",
        );
      }

      const rawData = await res.json();

      const parsedData: ClientActiveWorkoutPlan = {
        ...(rawData as any),
        createdAt: new Date(rawData.createdAt),
        updatedAt: new Date(rawData.updatedAt),

        assignmentDetails: {
          ...rawData.assignmentDetails,
          startDate: new Date(rawData.assignmentDetails.startDate),
          endDate: rawData.assignmentDetails.endDate
            ? new Date(rawData.assignmentDetails.endDate)
            : null,
        },

        workouts: rawData.workouts.map((workout: any) => ({
          ...workout,
          createdAt: new Date(workout.createdAt),
          updatedAt: new Date(workout.updatedAt),

          workoutExercises: workout.workoutExercises.map((we: any) => ({
            ...we,
            createdAt: new Date(we.createdAt),
          })),
        })),
      };

      return parsedData;
    },
    select,

    // Consider the data "fresh" for 15 minutes.
    // If the user switches tabs and comes back within 15 mins, don't ping the server.
    staleTime: 1000 * 60 * 15,

    // Keep the data in memory for 24 hours even if the component unmounts.
    gcTime: 1000 * 60 * 60 * 24,

    retry: (failureCount, error) => {
      // Never retry on authentication errors (it will just fail again)
      if (error.message === "UNAUTHORIZED") return false;

      // Retry up to 5 times
      return failureCount < 5;
    },

    // Exponential backoff for retries (1s, 2s, 4s)
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
}
//  Helper hook to find a specific exercise from the active plan, used on the Exercise Detail screen
export function useExerciseFromPlan(exerciseId: string | undefined) {
  return useActiveWorkoutPlan((plan): ClientExerciseDetails | null => {
    if (!exerciseId) return null;
    if (!plan) return null;

    const match = plan.workouts
      .flatMap((workout) => workout.workoutExercises)
      .find((we) => we.exerciseId === exerciseId);

    return (match?.exerciseDetails as ClientExerciseDetails) || null;
  });
}
