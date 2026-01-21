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
import { ArrowLeft, Save, Plus } from "lucide-react";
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

  // 2. Define the add handler here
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

  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <Form {...form}>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl ">1. Informacje podstawowe</CardTitle>
            <CardDescription>
              Nazwij swój szablon i dodaj opcjonalny opis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <WorkoutInfoForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl ">2. Trening</CardTitle>
            <CardDescription>
              Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność. Ustaw serie i
              powtórzenia.
            </CardDescription>
            <CardAction>
              <ExercisePicker onAddExercise={handleAddExercise} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <WorkoutExercisesList fields={fields} remove={remove} />
          </CardContent>
        </Card>

        <div className="self-end flex gap-3">
          <Link href="/dashboard/workouts">
            <Button variant="secondary">
              <ArrowLeft className=" h-4 w-4" />
              Anuluj
            </Button>
          </Link>
          <Button>
            <Save className=" h-4 w-4" />
            Zapisz szablon
          </Button>
        </div>
      </Form>
    </div>
  );
}

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Kreator treningu</h1>
        <p className="text-muted-foreground">
          Stwórz kompletny szablon treningu, dodając ćwiczenia i konfigurując
          szczegóły.
        </p>
      </div>

      <Link href="/dashboard/workouts">
        <Button variant="secondary">anuluj</Button>
      </Link>
    </div>
  );
}
