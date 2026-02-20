"use client";

import { useEffect, useState } from "react";
import { FieldError, useFieldArray, useFormContext } from "react-hook-form";
import { Plus, GripVertical, FileDown, Trash2 } from "lucide-react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { WorkoutInput, WorkoutPlanForm } from "@repo/db/validation";
import { ImportTemplateDialog } from "./import-template-workout-dialog";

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
    setValue,
    formState: { errors },
  } = useFormContext<WorkoutPlanForm>();
  const workoutsError = errors.workouts as unknown as FieldError;
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "workouts",
  });
  // Hydration fix for drag and drop
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true));
    return () => {
      cancelAnimationFrame(animation);
      setEnabled(false);
    };
  }, []);

  // Sync orderIndex property after drag-and-drop, add, or remove
  useEffect(() => {
    fields.forEach((field, index) => {
      if (field.orderIndex !== index) {
        setValue(`workouts.${index}.orderIndex`, index, {
          shouldDirty: true,
        });
      }
    });
  }, [fields, setValue]);

  const handleCreateWorkout = () => {
    append({
      title: `Trening ${fields.length + 1}`,
      description: "",
      orderIndex: fields.length,
      exercises: [],
    });
    onSelect(fields.length);
  };

  const handleDeleteWorkout = (index: number) => {
    if (fields.length === 1) {
      onSelect(null);
      remove(index);
      return;
    }
    remove(index);
    if (selectedWorkoutIndex === index) {
      onSelect(Math.max(0, index - 1));
    } else if (selectedWorkoutIndex !== null && selectedWorkoutIndex > index) {
      onSelect(selectedWorkoutIndex - 1);
    }
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const src = result.source.index;
    const dest = result.destination.index;

    move(src, dest);

    // Smart shift: Keep the currently selected workout active even if it moves
    if (selectedWorkoutIndex === src) {
      onSelect(dest);
    } else if (selectedWorkoutIndex !== null) {
      if (src < selectedWorkoutIndex && dest >= selectedWorkoutIndex) {
        onSelect(selectedWorkoutIndex - 1);
      } else if (src > selectedWorkoutIndex && dest <= selectedWorkoutIndex) {
        onSelect(selectedWorkoutIndex + 1);
      }
    }
  };

  const handleImportTemplate = (templateWorkout: WorkoutInput) => {
    const newIndex = fields.length;

    append({
      ...templateWorkout,
      orderIndex: newIndex,
    });

    onSelect(newIndex);
  };

  if (!enabled) return null;

  return (
    <>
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

          <div className="pb-2">
            {fields.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p
                  className={cn("text-sm", workoutsError && "text-destructive")}
                >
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
            ) : (
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="workouts-list">
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="flex flex-col gap-2"
                    >
                      {fields.map((field, index) => {
                        const watchedTitle = watch(`workouts.${index}.title`);
                        const exercisesCount =
                          watch(`workouts.${index}.exercises`)?.length || 0;

                        return (
                          <Draggable
                            key={field.id}
                            draggableId={field.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                style={provided.draggableProps.style}
                                className="outline-none"
                              >
                                <div
                                  onClick={() => onSelect(index)}
                                  className={cn(
                                    "group relative flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all shadow-sm select-none",
                                    selectedWorkoutIndex === index
                                      ? "bg-gray-100 border-primary ring-primary shadow-sm"
                                      : "bg-card hover:bg-accent/50 hover:border-primary/50",
                                    snapshot.isDragging &&
                                      "bg-muted shadow-xl border-primary/50 z-50 ring-1 ring-primary/20",
                                  )}
                                >
                                  {/* Drag Handle */}
                                  <div
                                    {...provided.dragHandleProps}
                                    className="p-1 -ml-2 rounded hover:bg-muted/80 cursor-grab active:cursor-grabbing"
                                  >
                                    <GripVertical
                                      className={cn(
                                        "h-4 w-4 transition-colors",
                                        selectedWorkoutIndex === index
                                          ? "text-primary/50"
                                          : "text-muted-foreground/30",
                                      )}
                                    />
                                  </div>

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
                                        : exercisesCount > 1 &&
                                            exercisesCount < 5
                                          ? "ćwiczenia"
                                          : "ćwiczeń"}
                                    </p>
                                  </div>

                                  {/* Delete Button */}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    type="button"
                                    className={cn(
                                      "h-6 w-6 opacity-0 group-hover:opacity-100 hover:bg-destructive/20 transition-opacity cursor-pointer absolute right-2 top-1/2 -translate-y-1/2",
                                      selectedWorkoutIndex === index &&
                                        "opacity-100",
                                    )}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteWorkout(index);
                                    }}
                                  >
                                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive/80" />
                                  </Button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={() => setIsTemplateModalOpen(true)}
                  variant="outline"
                  type="button"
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
            type="button"
            className="w-full text-xs h-8"
          >
            <Plus className="mr-1.5 h-3 w-3" /> Dodaj
          </Button>
        </div>
      </div>
      <ImportTemplateDialog
        isOpen={isTemplateModalOpen}
        onOpenChange={setIsTemplateModalOpen}
        onImport={handleImportTemplate}
      />
    </>
  );
}
