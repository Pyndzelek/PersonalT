import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "@/lib/client";
import type {
  NewWorkoutTemplatePayload,
  WorkoutInput,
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

export function useWorkoutTemplate(id?: string) {
  return useQuery<NewWorkoutTemplatePayload>({
    queryKey: workoutKeys.detail(id ?? ""),
    queryFn: async () => {
      if (!id) throw new Error("No ID provided");

      const res = await client.api["template-workouts"][":id"].$get({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to fetch workout template");

      const rawData = await res.json();

      const transformed: NewWorkoutTemplatePayload = {
        title: rawData.title,
        description: rawData.description,
        exercises: rawData.exercises.map((joinRow: any) => ({
          exerciseId: joinRow.exercise.id,
          sets: joinRow.sets,
          reps: joinRow.reps,
          weight: joinRow.weight,
          tempo: joinRow.tempo,
          restSeconds: joinRow.restSeconds,
          rir: joinRow.rir,
          notes: joinRow.notes,
        })),
      };

      return transformed;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });
}

// This is a specialized hook for importing a template workout as a WorkoutInput shape
// Used in wokrout plan creation when user wants to import a template workout directly into the plan
export function useImportWorkoutTemplate() {
  return useMutation<WorkoutInput, Error, string>({
    mutationFn: async (id: string) => {
      if (!id) throw new Error("No ID provided");

      const res = await client.api["template-workouts"][":id"].$get({
        param: { id },
      });

      if (!res.ok) throw new Error("Failed to fetch workout template");

      const rawData = await res.json();

      // Transform exactly into the WorkoutInput shape
      const transformed: WorkoutInput = {
        tempId: crypto.randomUUID(), // Generate for DND stability
        title: rawData.title,
        description: rawData.description || "",
        orderIndex: 0, // This will be safely overridden when appended
        exercises:
          rawData.exercises?.map((joinRow: any, index: number) => ({
            tempId: crypto.randomUUID(), // Generate for DND stability
            exerciseId: joinRow.exercise.id,
            orderIndex: index,
            sets: joinRow.sets || 3,
            reps: joinRow.reps || "10",
            weight: joinRow.weight ? Number(joinRow.weight) : null,
            tempo: joinRow.tempo || null,
            restSeconds: joinRow.restSeconds
              ? Number(joinRow.restSeconds)
              : null,
            rir: joinRow.rir ? Number(joinRow.rir) : null,
            notes: joinRow.notes || null,
            advancedConfig: joinRow.advancedConfig || null,
          })) || [],
      };

      return transformed;
    },
  });
}

export function useCreateWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: NewWorkoutTemplatePayload) => {
      const res = await client.api["template-workouts"].$post({ json: data });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          (errorData as any).error || "Failed to create workout template",
        );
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

export function useUpdateWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: NewWorkoutTemplatePayload;
    }) => {
      const res = await client.api["template-workouts"][":id"].$patch({
        param: { id },
        json: data,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          (errorData as any).error || "Failed to update workout template",
        );
      }
      return res.json();
    },
    onSuccess: (updatedData, variables) => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.lists() });

      queryClient.invalidateQueries({
        queryKey: workoutKeys.detail(variables.id),
      });

      toast.success("Szablon treningu zaktualizowany");
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useDeleteWorkoutTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await client.api["template-workouts"][":id"].$delete({
        param: { id },
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          (errorData as any).error || "Failed to delete workout template",
        );
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.lists() });
      toast.success("Szablon treningu usunięty");
    },
    onError: (error) => toast.error(error.message),
  });
}
