import { useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ClientActiveWorkoutPlan,
  ClientExerciseDetails,
} from "@repo/db/validation"; // Source of truth!
import { apiClient } from "../client";

export function useExerciseLibrary<TData = ClientExerciseDetails[]>(
  select?: (data: ClientExerciseDetails[]) => TData,
) {
  return useQuery({
    queryKey: ["exercise-library"],

    queryFn: async () => {
      const res = await apiClient.api.exercises.$get();

      if (!res.ok) {
        const errorData = await res
          .json()
          .catch(() => ({ error: "Unknown server error" }));
        throw new Error(
          (errorData as any).error || "Failed to fetch exercise library",
        );
      }

      const data = await res.json();

      console.log(JSON.stringify(data, null, 2));
      return data as ClientExerciseDetails[];
    },
    select,
    // Library data rarely changes, keep it fresh for 1 hour!
    staleTime: 1000 * 60 * 60,
  });
}
export type GroupedExercises = {
  muscleGroup: string;
  exercises: ClientExerciseDetails[];
};
export function useGroupedExercises() {
  return useExerciseLibrary((allExercises) => {
    const targetGroups = ["chest", "back", "full_body"];

    const groupedData: GroupedExercises[] = targetGroups.map((group) => {
      return {
        muscleGroup: group,
        exercises: allExercises.filter((ex) => ex.primaryMuscleGroup === group),
      };
    });

    return groupedData;
  });
}

export function useSearchExercises(searchQuery: string) {
  return useExerciseLibrary((allExercises) => {
    if (!searchQuery || searchQuery.trim() === "") {
      return [];
    }

    const lowerCaseQuery = searchQuery.toLowerCase().trim();

    return allExercises.filter((ex) => {
      const matchesTitle = ex.title.toLowerCase().includes(lowerCaseQuery);
      const matchesMuscle = String(ex.primaryMuscleGroup)
        .toLowerCase()
        .includes(lowerCaseQuery);

      return matchesTitle || matchesMuscle;
    });
  });
}

export function useExerciseDetails(id: string) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["exercise", id],
    enabled: !!id,

    queryFn: async () => {
      const res = await apiClient.api.exercises[":id"].$get({
        param: { id: id! },
      });

      if (!res.ok) throw new Error("Exercise not found");

      const rawData = await res.json();
      return rawData as ClientExerciseDetails;
    },

    // Search existing caches before EVER hitting the network
    initialData: () => {
      if (!id) return undefined;

      // Look through the Workout Plan cache
      const planQueries = queryClient.getQueriesData<ClientActiveWorkoutPlan>({
        queryKey: ["workout-plan", "active"],
      });

      for (const [_, plan] of planQueries) {
        if (plan) {
          const match = plan.workouts
            .flatMap((w) => w.workoutExercises)
            .find((we) => we.exerciseId === id)?.exerciseDetails;

          if (match) return match as ClientExerciseDetails; // Found it! Return instantly.
        }
      }

      // Look through the Library cache
      const libraryQueries = queryClient.getQueriesData<
        ClientExerciseDetails[]
      >({
        queryKey: ["exercise-library"],
      });

      for (const [_, exercises] of libraryQueries) {
        if (exercises) {
          const match = exercises.find((ex) => ex.id === id);
          if (match) return match; // Found it! Return instantly.
        }
      }

      return undefined;
    },

    staleTime: 1000 * 60 * 60 * 24,
  });
}
