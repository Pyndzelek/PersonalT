"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFormContext } from "react-hook-form";
import type { NewWorkoutTemplatePayload } from "@repo/db/validation";

export function WorkoutInfoForm() {
  // This controls the form from patent component
  const { control } = useFormContext<NewWorkoutTemplatePayload>();

  return (
    <div className="flex flex-col gap-6">
      <FormField
        control={control}
        name="title"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nazwa szablonu</FormLabel>
            <FormControl>
              <Input
                placeholder="np. Trening Siłowy A - Klatka/Triceps"
                className="bg-background "
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Opis (opcjonalnie)</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Krótki opis celu treningowego, wskazówki..."
                className="min-h-25 bg-background "
                {...field}
                value={field.value || ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
