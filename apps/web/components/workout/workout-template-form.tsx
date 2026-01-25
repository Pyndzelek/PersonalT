"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { WorkoutInfoForm } from "@/components/workout/workout-info-form";
import { ExercisePicker } from "@/components/workout/exercise-picker";
import { WorkoutExercisesList } from "@/components/workout/workout-exercises-list";

import { createWorkoutTemplateSchema } from "@repo/db/validation";
import type { NewWorkoutTemplatePayload } from "@repo/db/validation";
import {
  useCreateWorkoutTemplate,
  useUpdateWorkoutTemplate,
  useWorkoutTemplate,
} from "@/hooks/use-template-workout";

interface WorkoutTemplateFormProps {
  templateId?: string;
}

export default function WorkoutTemplateForm({
  templateId,
}: WorkoutTemplateFormProps) {
  const router = useRouter();
  const isEditMode = !!templateId;

  const {
    data: initialData,
    isLoading: isLoadingData,
    isError,
  } = useWorkoutTemplate(templateId);

  const { mutate: createTemplate, isPending: isCreating } =
    useCreateWorkoutTemplate();
  const { mutate: updateTemplate, isPending: isUpdating } =
    useUpdateWorkoutTemplate();

  const isSaving = isCreating || isUpdating;

  const form = useForm<NewWorkoutTemplatePayload>({
    resolver: zodResolver(createWorkoutTemplateSchema),
    defaultValues: {
      title: "",
      description: "",
      exercises: [],
    },

    values: initialData,
  });

  const { fields, append, remove, move } = useFieldArray({
    control: form.control,
    name: "exercises",
  });

  const handleAddExercise = (exerciseId: string) => {
    append({
      exerciseId,
      sets: 3,
      reps: "10",
      weight: null,
      tempo: null,
      restSeconds: null,
      rir: null,
      notes: null,
    });
    toast.success("Ćwiczenie dodane do treningu.");
  };

  const onSubmit = (data: NewWorkoutTemplatePayload) => {
    if (isEditMode && templateId) {
      updateTemplate(
        { id: templateId, data },
        {
          onSuccess: () => router.push("/dashboard/workouts"),
        },
      );
    } else {
      createTemplate(data, {
        onSuccess: () => router.push("/dashboard/workouts"),
      });
    }
  };

  const onInvalid = (errors: any) => {
    toast.error("Formularz zawiera błędy. Sprawdź poprawność danych.");
  };

  if (isEditMode && isLoadingData) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center flex-col gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground text-sm">Ładowanie szablonu...</p>
      </div>
    );
  }

  if (isEditMode && isError) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center flex-col gap-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Błąd</AlertTitle>
          <AlertDescription>
            Nie udało się załadować szablonu. Może został usunięty lub nie masz
            do niego dostępu.
          </AlertDescription>
        </Alert>
        <Link href="/dashboard/workouts">
          <Button variant="outline">Wróć do listy</Button>
        </Link>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col gap-8 pb-20"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              1. {isEditMode ? "Edytuj szablon" : "Nowy szablon"}
            </CardTitle>
            <CardDescription>
              {isEditMode
                ? "Wprowadź zmiany w istniejącym planie."
                : "Nazwij swój szablon i dodaj opcjonalny opis."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <WorkoutInfoForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-xl">2. Trening</CardTitle>
                <CardDescription>
                  Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność.
                </CardDescription>
              </div>
              <CardAction>
                <ExercisePicker onAddExercise={handleAddExercise} />
              </CardAction>
            </div>
          </CardHeader>
          <CardContent>
            <WorkoutExercisesList fields={fields} remove={remove} move={move} />
          </CardContent>
        </Card>

        <div className="self-end flex gap-3">
          <Link href="/dashboard/workouts">
            <Button variant="outline" type="button" disabled={isSaving}>
              Anuluj
            </Button>
          </Link>

          <Button disabled={isSaving} type="submit" className="cursor-pointer">
            {isSaving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {isSaving
              ? "Zapisywanie..."
              : isEditMode
                ? "Zapisz zmiany"
                : "Utwórz szablon"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
