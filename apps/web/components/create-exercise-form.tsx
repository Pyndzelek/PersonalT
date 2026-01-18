"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Imports from your monorepo/libs
import { exerciseInsertSchema, type NewExercise } from "@repo/db/validation";
import { muscleGroupEnum } from "@repo/db/schemas";
import { client } from "@/lib/client"; // Your Hono Client

// Shadcn Components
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

// UI Mapping: English Keys (DB) -> Polish Labels (Display)
const MUSCLE_LABELS: Record<string, string> = {
  chest: "Klatka piersiowa",
  back: "Plecy",
  shoulders: "Barki",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Przedramiona",
  abs: "Brzuch",
  obliques: "Skośne brzucha",
  quads: "Czworogłowe uda",
  hamstrings: "Dwugłowe uda",
  glutes: "Pośladki",
  calves: "Łydki",
  full_body: "Całe ciało",
  cardio: "Cardio",
  other: "Inne",
};

export function CreateExerciseForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<NewExercise>({
    resolver: zodResolver(exerciseInsertSchema),
    defaultValues: {
      title: "",
      description: "",
      instructions: "",
      videoUrl: "",
    },
  });

  async function onSubmit(values: NewExercise) {
    setIsSubmitting(true);
    try {
      const res = await client.api.exercises.$post({
        json: values,
      });

      if (!res.ok) {
        throw new Error("Failed to create exercise");
      }

      toast.success("Ćwiczenie dodane pomyślnie!");

      form.reset();
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Coś poszło nie tak",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-2xl"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nazwa ćwiczenia</FormLabel>
              <FormControl>
                <Input
                  placeholder="np. Wyciskanie sztangi na ławce"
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
          render={({ field }) => (
            <FormItem>
              <FormLabel>Główna partia mięśniowa</FormLabel>
              <Select onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Wybierz partię mięśniową" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {muscleGroupEnum.enumValues.map((muscle) => (
                    <SelectItem key={muscle} value={muscle}>
                      {MUSCLE_LABELS[muscle] || muscle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Opis (opcjonalnie)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Krótki opis ćwiczenia..."
                  className="resize-none"
                  {...field}
                  value={field.value || ""} // Handle nulls safely
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="instructions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instrukcja wykonania</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="1. Połóż się na ławce..."
                  className="min-h-25"
                  {...field}
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="videoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Link do wideo (YouTube/Vimeo)</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://..."
                  {...field}
                  value={field.value || ""}
                />
              </FormControl>
              <FormDescription>
                Wklej bezpośredni link do materiału wideo.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "Zapisywanie..." : "Dodaj ćwiczenie"}
        </Button>
      </form>
    </Form>
  );
}
