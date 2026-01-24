import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "@/lib/client";
import type {
  NewWorkoutTemplatePayload,
  WorkoutTemplate,
} from "@repo/db/validation";
import { toast } from "sonner";

const workoutKeys = {
  all: ["workout-templates"] as const,
  lists: () => [...workoutKeys.all, "list"] as const,
  detail: (id: string) => [...workoutKeys.all, "detail", id] as const,
};

export type WorkoutListCell = Pick<
  WorkoutTemplate,
  "id" | "title" | "description" | "createdAt" | "updatedAt"
> & {
  exerciseCount: number;
};

// 1. FETCH ALL TEMPLATES
export function useWorkoutTemplates() {
  return useQuery<WorkoutListCell[]>({
    queryKey: workoutKeys.lists(),
    queryFn: async () => {
      const res = await client.api["template-workouts"].$get();
      if (!res.ok) throw new Error("Failed to fetch workout templates");

      const rawData = await res.json();

      return rawData.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt),
      }));
    },
    staleTime: 1000 * 60 * 5,
  });
}

// 2. FETCH SINGLE TEMPLATE (With Exercises)
export function useWorkoutTemplate(id: string) {
  return useQuery({
    queryKey: workoutKeys.detail(id),
    queryFn: async () => {
      const res = await client.api["template-workouts"][":id"].$get({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to fetch workout template");

      const rawData = await res.json();

      return {
        ...rawData,
        createdAt: new Date(rawData.createdAt),
        updatedAt: new Date(rawData.updatedAt),
        // Ensure exercises are included in the return type if needed by the UI
      };
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

// 3. CREATE TEMPLATE
export function useCreateWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: NewWorkoutTemplatePayload) => {
      const res = await client.api["template-workouts"].$post({ json: data });

      if (!res.ok) {
        let msg = "Failed to create workout template";
        try {
          const errorData = await res.json();
          msg = (errorData as any).error || msg;
        } catch {}
        throw new Error(msg);
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.lists() });
      toast.success("Szablon treningu utworzony pomyślnie");
    },
    onError: (error) => toast.error(error.message),
  });
}

// 4. UPDATE TEMPLATE
export function useUpdateWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<NewWorkoutTemplatePayload>;
    }) => {
      const res = await client.api["template-workouts"][":id"].$patch({
        param: { id },
        json: data,
      });

      if (!res.ok) throw new Error("Failed to update workout template");
      return res.json();
    },
    onSuccess: (updatedData, variables) => {
      // Refresh list
      queryClient.invalidateQueries({ queryKey: workoutKeys.lists() });
      // Update specific detail view immediately
      queryClient.setQueryData(workoutKeys.detail(variables.id), updatedData);

      toast.success("Szablon treningu zaktualizowany");
    },
    onError: (error) => toast.error(error.message),
  });
}

// 5. DELETE TEMPLATE
export function useDeleteWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await client.api["template-workouts"][":id"].$delete({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to delete workout template");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.lists() });
      toast.success("Szablon treningu usunięty");
    },
    onError: (error) => toast.error(error.message),
  });
}
