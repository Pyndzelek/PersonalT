import { useQuery } from "@tanstack/react-query";
import type { Exercise } from "@repo/db/validation"; // Source of truth!
import { apiClient } from "../client";

export function useExercise(exerciseId: string) {
  return useQuery({
    queryKey: ["exercise", exerciseId],

    queryFn: async () => {
      const res = await apiClient.api.exercises[":id"].$get({
        param: { id: exerciseId },
      });

      if (!res.ok) {
        const errorData = await res.json();
        if ("error" in errorData) {
          throw new Error(errorData.error);
        }

        throw new Error("Failed to fetch exercise");
      }

      const data = await res.json();
      console.log("Fetched exercise data:", data);
      return data;

      //   return {
      //     ...data,
      //     createdAt: new Date(data.createdAt),
      //     updatedAt: new Date(data.updatedAt),
      //   } as Exercise;
    },
    enabled: !!exerciseId,
  });
}
