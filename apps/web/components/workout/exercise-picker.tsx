"use client";

import { useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Plus, Search, Dumbbell, Loader2, Check } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

import { useExercises } from "@/hooks/use-exercise";
import type { NewWorkoutTemplatePayload } from "@repo/db/validation";
import { getMuscleLabel } from "@/lib/muscle-polish-language";

interface ExercisePickerProps {
  onAddExercise: (exerciseId: string) => void;
}

export function ExercisePicker({ onAddExercise }: ExercisePickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data: exercises, isLoading } = useExercises();

  const { control } = useFormContext<NewWorkoutTemplatePayload>();

  const filteredExercises = exercises?.filter((ex) =>
    ex.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className="hover:cursor-pointer hover:scale-105 transition"
          size="sm"
        >
          <Plus className="mr-2 h-4 w-4" />
          Dodaj ćwiczenie
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 gap-0">
        <div className="p-6 border-b">
          <SheetHeader>
            <SheetTitle className="text-xl">Biblioteka ćwiczeń</SheetTitle>
            <SheetDescription>
              Wybierz ćwiczenie, aby dodać je do planu.
            </SheetDescription>
          </SheetHeader>
          <div className="relative ">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Szukaj..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6 space-y-4">
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            ) : filteredExercises?.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                Nie znaleziono ćwiczeń.
              </div>
            ) : (
              <div className="grid gap-2">
                {filteredExercises?.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="flex h-9 w-9  items-center justify-center rounded-md border bg-muted">
                        <Dumbbell className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="grid gap-0.5 truncate">
                        <span className="font-medium text-sm truncate">
                          {exercise.title}
                        </span>
                        <span className="text-xs text-muted-foreground ">
                          {getMuscleLabel(
                            Array.isArray(exercise.primaryMuscleGroup)
                              ? exercise.primaryMuscleGroup[0]
                              : exercise.primaryMuscleGroup,
                          )}
                        </span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="shrink-0 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                      onClick={() => onAddExercise(exercise.id)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
