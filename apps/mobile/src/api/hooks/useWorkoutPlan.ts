import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../client";
import type { ClientActiveWorkoutPlan } from "@repo/db/validation";

export function useActiveWorkoutPlan<TData = ClientActiveWorkoutPlan | null>(
  select?: (data: ClientActiveWorkoutPlan | null) => TData,
) {
  const queryClient = useQueryClient();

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

      // store each exercise's details in the cache under its own query key
      parsedData.workouts.forEach((workout) => {
        workout.workoutExercises.forEach((we) => {
          queryClient.setQueryData(
            ["exercise", we.exerciseDetails.id],
            we.exerciseDetails,
          );
        });
      });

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
