import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { client } from "@/lib/client";
import type { NewExercise, Exercise } from "@repo/db/validation";
import { toast } from "sonner";

const exerciseKeys = {
  all: ["exercises"] as const,
  lists: () => [...exerciseKeys.all, "list"] as const,
  detail: (id: string) => [...exerciseKeys.all, "detail", id] as const,
};

export function useExercises() {
  return useQuery<Exercise[]>({
    queryKey: exerciseKeys.lists(),
    queryFn: async () => {
      const res = await client.api.exercises.$get();
      if (!res.ok) throw new Error("Failed to fetch exercises");

      const rawData = await res.json();

      //  strings to Date objects
      return rawData.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt),
      })) as Exercise[];
    },

    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
}

export function useExercise(id: string) {
  return useQuery<Exercise>({
    queryKey: exerciseKeys.detail(id),
    queryFn: async () => {
      const res = await client.api.exercises[":id"].$get({ param: { id } });
      if (!res.ok) throw new Error("Failed to fetch exercise");

      const rawData = await res.json();

      return {
        ...rawData,
        createdAt: new Date(rawData.createdAt),
        updatedAt: new Date(rawData.updatedAt),
      } as Exercise;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
}

export function useExercisesByIds(ids: string[]) {
  const queryClient = useQueryClient();
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: exerciseKeys.detail(id),

      //this will try to get data from the list query first instead of making a new request
      placeholderData: () => {
        const allExercises = queryClient.getQueryData<Exercise[]>(
          exerciseKeys.lists(),
        );
        return allExercises?.find((ex) => ex.id === id);
      },

      queryFn: async () => {
        const res = await client.api.exercises[":id"].$get({ param: { id } });
        if (!res.ok) throw new Error("Failed to fetch exercise");

        const rawData = await res.json();

        return {
          ...rawData,
          createdAt: new Date(rawData.createdAt),
          updatedAt: new Date(rawData.updatedAt),
        } as Exercise;
      },
      enabled: !!id,
      staleTime: 1000 * 60 * 30,
    })),
  });
}

export function useCreateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: NewExercise) => {
      const res = await client.api.exercises.$post({ json: data });
      if (!res.ok) {
        let msg = "Failed to create exercise";
        try {
          const errorData = await res.json();
          msg = (errorData as any).error || msg;
        } catch {}
        throw new Error(msg);
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exerciseKeys.lists() });
      toast.success("Ćwiczenie dodane pomyślnie");
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useUpdateExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<NewExercise>;
    }) => {
      const res = await client.api.exercises[":id"].$patch({
        param: { id },
        json: data,
      });
      if (!res.ok) throw new Error("Failed to update exercise");
      return res.json();
    },
    onSuccess: (updatedData, variables) => {
      queryClient.invalidateQueries({ queryKey: exerciseKeys.lists() });
      queryClient.setQueryData(exerciseKeys.detail(variables.id), updatedData);

      toast.success("Ćwiczenie zaktualizowane");
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useDeleteExercise() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await client.api.exercises[":id"].$delete({ param: { id } });
      if (!res.ok) throw new Error("Failed to delete exercise");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exerciseKeys.lists() });
      toast.success("Ćwiczenie usunięte");
    },
    onError: (error) => toast.error(error.message),
  });
}
