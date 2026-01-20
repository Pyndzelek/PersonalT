"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LinkIcon, Loader2 } from "lucide-react";

import {
  exerciseInsertSchema,
  type NewExercise,
  type Exercise,
} from "@repo/db/validation";
import { muscleGroupEnum } from "@repo/db/schemas";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateExercise, useUpdateExercise } from "@/hooks/use-exercise";
import { getMuscleLabel } from "@/lib/muscle-polish-language";

interface ExerciseFormProps {
  initialData?: Exercise | null;
  onSuccess?: () => void;
}

export default function ExerciseForm({
  initialData,
  onSuccess,
}: ExerciseFormProps) {
  const isEditing = !!initialData;

  const { mutateAsync: createExercise, isPending: isCreating } =
    useCreateExercise();
  const { mutateAsync: updateExercise, isPending: isUpdating } =
    useUpdateExercise();

  const isLoading = isCreating || isUpdating;

  const form = useForm<NewExercise>({
    resolver: zodResolver(exerciseInsertSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      primaryMuscleGroup: initialData?.primaryMuscleGroup ?? undefined,
      description: initialData?.description ?? "",
      instructions: initialData?.instructions ?? "",
      videoUrl: initialData?.videoUrl ?? "",
    },
  });

  async function onSubmit(values: NewExercise) {
    try {
      if (isEditing && initialData) {
        await updateExercise({ id: initialData.id, data: values });
      } else {
        await createExercise(values);
        form.reset();
      }

      onSuccess?.();
    } catch (error) {
      console.error("Form submission error", error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nazwa ćwiczenia</FormLabel>
              <FormControl>
                <Input
                  disabled={isLoading}
                  placeholder="np. Wyciskanie sztangi"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="primaryMuscleGroup"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel className={fieldState.error ? "text-destructive" : ""}>
                Partia mięśniowa
              </FormLabel>

              <Select
                onValueChange={field.onChange}
                defaultValue={field.value ? String(field.value) : ""}
                disabled={isLoading}
              >
                <FormControl>
                  <SelectTrigger
                    className={
                      fieldState.error
                        ? "border-destructive ring-destructive w-full"
                        : "w-full"
                    }
                  >
                    <SelectValue placeholder="Wybierz..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {muscleGroupEnum.enumValues.map((muscle) => (
                    <SelectItem key={muscle} value={muscle}>
                      {getMuscleLabel(muscle) || muscle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Krótki opis</FormLabel>
              <FormControl>
                <Textarea
                  disabled={isLoading}
                  placeholder="Ogólny opis ćwiczenia..."
                  className="resize-none h-20"
                  {...field}
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Divider */}
        <div className="border-t pt-4 mt-2">
          <FormField
            control={form.control}
            name="instructions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Instrukcja krok po kroku</FormLabel>
                <FormControl>
                  <Textarea
                    disabled={isLoading}
                    placeholder="1. Przyjmij pozycję...&#10;2. Wykonaj ruch..."
                    className="min-h-30"
                    {...field}
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="videoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Wideo instruktażowe</FormLabel>
              <FormControl>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    disabled={isLoading}
                    placeholder="https://youtube.com/..."
                    className="pl-9"
                    {...field}
                    value={field.value || ""}
                  />
                </div>
              </FormControl>
              <FormDescription className="text-xs">
                Link do YouTube lub Vimeo (opcjonalnie).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto min-w-35 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isEditing ? "Zapisywanie..." : "Dodawanie"}
              </>
            ) : isEditing ? (
              "Zapisz zmiany"
            ) : (
              "Utwórz ćwiczenie"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
