import { useQuery } from "@tanstack/react-query";
import type { ClientExerciseDetails } from "@repo/db/validation"; // Source of truth!
import { apiClient } from "../client";

// export function useExercise(exerciseId: string) {
//   return useQuery({
//     queryKey: ["exercise", exerciseId],

//     queryFn: async () => {
//       const res = await apiClient.api.exercises[":id"].$get({
//         param: { id: exerciseId },
//       });
//       if (!res.ok) {
//         const errorData = await res.json();
//         if ("error" in errorData) {
//           throw new Error(errorData.error);
//         }

//         throw new Error("Failed to fetch exercise");
//       }

//       const data = await res.json();
//       console.log("Fetched exercise data:", data);
//       return data;

//       //   return {
//       //     ...data,
//       //     createdAt: new Date(data.createdAt),
//       //     updatedAt: new Date(data.updatedAt),
//       //   } as Exercise;
//     },
//     enabled: !!exerciseId,
//   });
// }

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
