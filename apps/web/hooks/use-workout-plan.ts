import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "@/lib/client";
import type {
  CreateWorkoutPlan,
  WorkoutPlanForm,
  WorkoutPlanDetail,
  WorkoutPlanListItem,
} from "@repo/db/validation";
import { toast } from "sonner";

const workoutPlanKeys = {
  all: ["workout-plans"] as const,
  lists: () => [...workoutPlanKeys.all, "list"] as const,
  detail: (id: string) => [...workoutPlanKeys.all, "detail", id] as const,
  edit: (id: string) => [...workoutPlanKeys.all, "edit", id] as const,
};

export function useWorkoutPlans() {
  return useQuery({
    queryKey: workoutPlanKeys.lists(),
    queryFn: async () => {
      const res = await client.api["workout-plans"].$get();
      if (!res.ok) throw new Error("Failed to fetch workout plans");

      const rawData = await res.json();

      return rawData.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt),

        clientPlans: item.clientPlans?.map((cp: any) => ({
          ...cp,
          startDate: new Date(cp.startDate),
          endDate: cp.endDate ? new Date(cp.endDate) : null,
        })),
      })) as WorkoutPlanListItem[];
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useWorkoutPlan(id: string) {
  return useQuery({
    queryKey: workoutPlanKeys.detail(id),
    queryFn: async () => {
      const res = await client.api["workout-plans"][":id"].$get({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to fetch workout plan");

      const rawData = await res.json();

      console.log(
        "Fetched plan details web:",
        JSON.stringify(rawData, null, 2),
      );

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
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
}

export function useCreateWorkoutPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateWorkoutPlan) => {
      const res = await client.api["workout-plans"].$post({ json: data });

      if (!res.ok) {
        let msg = "Failed to create workout plan";
        try {
          const errorData = await res.json();
          msg = (errorData as any).error || msg;
        } catch {}
        throw new Error(msg);
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutPlanKeys.all });
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Plan treningowy utworzony pomyślnie");
    },
    onError: (error) => {
      toast.error(
        error.cause?.toString() || "Błąd podczas tworzenia planu treningowego",
      );
    },
  });
}

export function useDeleteWorkoutPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await client.api["workout-plans"][":id"].$delete({
        param: { id },
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error("Failed to delete workout plan");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutPlanKeys.all });
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Plan treningowy został usunięty");
    },
    onError: (error) => {
      console.error(error);
      toast.error("Nie udało się usunąć planu. Spróbuj ponownie.");
    },
  });
}

// ---  DATA FOR EDITING ---
export function useWorkoutPlanForEdit(id: string) {
  return useQuery({
    queryKey: workoutPlanKeys.edit(id),
    queryFn: async () => {
      const res = await client.api["workout-plans"][":id"].$get({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to fetch plan for editing");

      const rawData = await res.json();

      // Map deeply nested DB details into the strict Form Schema
      const formValues: WorkoutPlanForm = {
        title: rawData.title,
        description: rawData.description || "",
        durationWeeks: rawData.durationWeeks,
        workouts:
          rawData.workouts?.map((w: any) => ({
            tempId: w.id, // db ID as tempId
            title: w.title,
            description: w.description || "",
            orderIndex: w.orderIndex,
            exercises:
              w.exercises?.map((we: any) => ({
                tempId: we.id,
                exerciseId: we.exerciseId || we.exercise?.id,
                orderIndex: we.orderIndex,
                sets: we.sets,
                reps: we.reps,
                weight: we.weight ? Number(we.weight) : null,
                tempo: we.tempo,
                restSeconds: we.restSeconds,
                rir: we.rir,
                notes: we.notes,
              })) || [],
          })) || [],
      };

      const activeAssignment = rawData.activeAssignments?.[0];

      return {
        workoutPlan: formValues,
        clientId: activeAssignment?.client?.id || "",
      };
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}

export function useUpdateWorkoutPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: CreateWorkoutPlan;
    }) => {
      const res = await client.api["workout-plans"][":id"].$put({
        param: { id },
        json: data,
      });

      if (!res.ok) {
        let msg = "Failed to update workout plan";
        try {
          const errorData = await res.json();
          msg = (errorData as any).error || msg;
        } catch {}
        throw new Error(msg);
      }
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: workoutPlanKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({
        queryKey: workoutPlanKeys.edit(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Plan treningowy zaktualizowany pomyślnie");
    },
    onError: (error) => {
      toast.error(
        error.message || "Błąd podczas aktualizacji planu treningowego",
      );
    },
  });
}
