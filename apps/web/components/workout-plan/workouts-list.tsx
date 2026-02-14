"use client";

import { FieldError, useFieldArray, useFormContext } from "react-hook-form";
import { Plus, GripVertical, FileDown, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { WorkoutPlanForm } from "@repo/db/validation";

interface WorkoutsListProps {
  selectedWorkoutIndex: number | null;
  onSelect: (index: number | null) => void;
}

export default function WorkoutsList({
  selectedWorkoutIndex,
  onSelect,
}: WorkoutsListProps) {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<WorkoutPlanForm>();
  const workoutsError = errors.workouts as unknown as FieldError;

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "workouts",
  });

  const handleCreateWorkout = () => {
    append({
      title: `Trening ${fields.length + 1}`,
      description: "",
      orderIndex: fields.length,
      exercises: [],
    });
    // Automatically select the new workout
    onSelect(fields.length);
  };

  const handleDeleteWorkout = (index: number) => {
    if (fields.length === 1) {
      onSelect(null);
      remove(index);
      return;
    }
    remove(index);
    // Adjust selection if deleted the active one
    if (selectedWorkoutIndex === index) {
      onSelect(Math.max(0, index - 1));
    } else if (selectedWorkoutIndex !== null && selectedWorkoutIndex > index) {
      onSelect(selectedWorkoutIndex - 1);
    }
  };

  const handleImportTemplate = () => {
    // Logic to open template modal  go here
    console.log("Open template modal");
  };

  return (
    <div
      className={cn(
        "flex flex-col min-h-full bg-muted/10 pt-6 px-4 pb-3 justify-between rounded-xl border py-6 shadow-sm",
        workoutsError && fields.length === 0 && "border-destructive/80",
      )}
    >
      {/* Header with Actions */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between border-b pb-2">
          <h3 className="font-semibold text-xl">Treningi</h3>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {fields.length}
          </span>
        </div>

        <div className="space-y-2 pb-2">
          {fields.map((field, index) => {
            const watchedTitle = watch(`workouts.${index}.title`);
            const exercisesCount =
              watch(`workouts.${index}.exercises`)?.length || 0;

            return (
              <div
                key={field.id}
                onClick={() => onSelect(index)}
                className={cn(
                  "group relative flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all shadow-sm select-none",
                  selectedWorkoutIndex === index
                    ? "bg-gray-100 border-primary ring-primary shadow-sm"
                    : "bg-card hover:bg-accent/50 hover:border-primary/50",
                )}
              >
                {/* Drag Handle (Visual only for now) */}
                <GripVertical
                  className={cn(
                    "h-4 w-4 transition-colors",
                    selectedWorkoutIndex === index
                      ? "text-primary/50"
                      : "text-muted-foreground/30",
                  )}
                />

                <div>
                  <p
                    className={cn(
                      "font-medium text-sm truncate transition-colors",
                      selectedWorkoutIndex === index
                        ? "text-primary"
                        : "text-foreground",
                    )}
                  >
                    {watchedTitle || `Trening ${index + 1}`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {exercisesCount}{" "}
                    {exercisesCount === 1
                      ? "ćwiczenie"
                      : exercisesCount > 1 && exercisesCount < 5
                        ? "ćwiczenia"
                        : "ćwiczeń"}
                  </p>
                </div>

                {/* Delete Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer absolute right-2 top-1/2 -translate-y-1/2",
                    selectedWorkoutIndex === index && "opacity-100",
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteWorkout(index);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive/80" />
                </Button>
              </div>
            );
          })}

          {fields.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p className={cn("text-sm", workoutsError && "text-destructive")}>
                Brak sesji
              </p>
              <p
                className={cn(
                  "text-xs opacity-70",
                  workoutsError && "text-destructive",
                )}
              >
                Dodaj nowy trening aby rozpocząć
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleImportTemplate}
                variant="outline"
                size="sm"
                className="w-full text-xs h-8 px-0 "
              >
                <FileDown className="mr-1.5 h-3 w-3" /> Szablon
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zaimportuj z szablonu</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Button
          onClick={handleCreateWorkout}
          size="sm"
          className="w-full text-xs h-8"
        >
          <Plus className="mr-1.5 h-3 w-3" /> Dodaj
        </Button>
      </div>
    </div>
  );
}
