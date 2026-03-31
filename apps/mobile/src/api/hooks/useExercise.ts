import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { ClientExerciseDetails } from "@repo/db/validation";
import { apiClient } from "../client";

export function useExerciseLibrary<TData = ClientExerciseDetails[]>(
  select?: (data: ClientExerciseDetails[]) => TData,
) {
  const queryClient = useQueryClient();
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

      data.forEach((exercise: ClientExerciseDetails) => {
        queryClient.setQueryData(["exercise", exercise.id], exercise);
      });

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
  return useQuery({
    queryKey: ["exercise", id],
    enabled: !!id,

    queryFn: async () => {
      const res = await apiClient.api.exercises[":id"].$get({
        param: { id },
      });

      if (!res.ok) throw new Error("Exercise not found");

      const rawData = await res.json();
      return rawData as ClientExerciseDetails;
    },
    staleTime: 1000 * 60 * 60 * 24,
  });
}
