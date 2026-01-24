"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { WorkoutInfoForm } from "@/components/workout/workout-info-form";
import { ArrowLeft, Save, Loader2 } from "lucide-react"; // Added Loader2
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createWorkoutTemplateSchema } from "@repo/db/validation";
import type { NewWorkoutTemplatePayload } from "@repo/db/validation";
import { Form } from "@/components/ui/form";
import { useCreateWorkoutTemplate } from "@/hooks/use-template-workout";
import { ExercisePicker } from "@/components/workout/exercise-picker";
import { WorkoutExercisesList } from "@/components/workout/workout-exercises-list";
import { toast } from "sonner";

export default function CreateWorkoutTemplatePage() {
  const router = useRouter();

  // Custom hook handles the API call + Success/Error Toasts
  const { mutate: createTemplate, isPending } = useCreateWorkoutTemplate();

  const form = useForm<NewWorkoutTemplatePayload>({
    resolver: zodResolver(createWorkoutTemplateSchema),
    defaultValues: {
      title: "",
      description: "",
      exercises: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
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

  // 1. Valid Submission Handler
  const onSubmit = (data: NewWorkoutTemplatePayload) => {
    createTemplate(data, {
      onSuccess: () => {
        // Redirect only on success
        router.push("/dashboard/workouts");
      },
      // Note: onError is already handled globally in the custom hook
    });
  };

  // 2. Invalid Submission Handler (UX Best Practice)
  const onInvalid = (errors: any) => {
    toast.error("Formularz zawiera błędy. Sprawdź poprawność danych.");
  };

  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <Form {...form}>
        <form
          // Pass both the Success and Invalid handlers
          onSubmit={form.handleSubmit(onSubmit, onInvalid)}
          className="flex flex-col gap-8"
        >
          {/* SECTION 1: INFO */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                1. Informacje podstawowe
              </CardTitle>
              <CardDescription>
                Nazwij swój szablon i dodaj opcjonalny opis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <WorkoutInfoForm />
            </CardContent>
          </Card>

          {/* SECTION 2: EXERCISES */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">2. Trening</CardTitle>
              <CardDescription>
                Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność. Ustaw serie
                i powtórzenia.
              </CardDescription>
              <CardAction>
                {/* Prevents this button from submitting the form */}
                <ExercisePicker onAddExercise={handleAddExercise} />
              </CardAction>
            </CardHeader>
            <CardContent>
              <WorkoutExercisesList fields={fields} remove={remove} />
            </CardContent>
          </Card>

          {/* ACTIONS */}
          <div className="self-end flex gap-3">
            <Link href="/dashboard/workouts">
              <Button variant="secondary" type="button">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Anuluj
              </Button>
            </Link>

            <Button disabled={isPending} type="submit">
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              {isPending ? "Zapisywanie..." : "Zapisz szablon"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

function Header() {
  return (
    <div className="flex sm:flex-row sm:items-center justify-between border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Kreator treningu</h1>
        <p className="text-muted-foreground">
          Stwórz kompletny szablon treningu, dodając ćwiczenia i konfigurując
          szczegóły.
        </p>
      </div>
      <Link href="/dashboard/workouts">
        <Button variant="secondary">Anuluj</Button>
      </Link>
    </div>
  );
}
