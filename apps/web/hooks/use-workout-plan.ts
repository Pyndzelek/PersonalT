import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "@/lib/client";
import type { CreateWorkoutPlan, WorkoutPlan } from "@repo/db/validation";
import { toast } from "sonner";

const workoutPlanKeys = {
  all: ["workout-plans"] as const,
  lists: () => [...workoutPlanKeys.all, "list"] as const,
  detail: (id: string) => [...workoutPlanKeys.all, "detail", id] as const,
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
      }));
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

      return {
        ...rawData,
        createdAt: new Date(rawData.createdAt),
        updatedAt: new Date(rawData.updatedAt),
        clientPlans: rawData.activeAssignments?.map((cp: any) => ({
          ...cp,
          startDate: new Date(cp.startDate),
          endDate: cp.endDate ? new Date(cp.endDate) : null,
        })),
      };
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
      queryClient.invalidateQueries({ queryKey: workoutPlanKeys.lists() });
      toast.success("Plan treningowy utworzony pomyślnie");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
