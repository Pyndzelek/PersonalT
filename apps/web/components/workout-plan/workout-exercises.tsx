"use client";

import { useEffect, useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { GripVertical, Trash2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { WorkoutPlanForm } from "@repo/db/validation";
import { useExercisesByIds } from "@/hooks/use-exercise";

import { cn } from "@/lib/utils";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ExercisePicker } from "../workout/exercise-picker";

interface WorkoutExercisesListProps {
  selectedWorkoutIndex: number;
}

export default function WorkoutExercises({
  selectedWorkoutIndex,
}: WorkoutExercisesListProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext<WorkoutPlanForm>();
  const exercisesError = errors.workouts?.[selectedWorkoutIndex]?.exercises;

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: `workouts.${selectedWorkoutIndex}.exercises`,
  });

  // 2. Complete the handleAddExercise function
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
      tempId: crypto.randomUUID(),
      orderIndex: fields.length,
    });
  };

  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true));
    return () => {
      cancelAnimationFrame(animation);
      setEnabled(false);
    };
  }, []);

  const exerciseIds = fields.map((field) => field.exerciseId);
  const exerciseQueries = useExercisesByIds(exerciseIds);
  const droppableId = `workout-exercises-list-${selectedWorkoutIndex}`;

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    move(result.source.index, result.destination.index);
  };

  if (fields.length === 0) {
    return (
      <CardContainer handleAddExercise={handleAddExercise}>
        {exercisesError ? (
          <div className="flex flex-col items-center justify-center space-y-4 rounded-md border border-dashed border-destructive/50 bg-destructive/10 text-destructive py-12 text-sm ">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-sm shadow-destructive/70 border">
              <Trash2 className="h-6 w-6 " />
            </div>
            <div className="text-center space-y-1">
              <p className="font-medium text-destructive">
                Brak dodanych ćwiczeń
              </p>
              <p className="text-destructive">
                Musisz dodać co najmniej jedno ćwiczenie
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4 rounded-md border border-dashed bg-muted/10 py-12 text-sm text-muted-foreground">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-sm border">
              <Trash2 className="h-6 w-6 text-muted-foreground/50" />
            </div>
            <div className="text-center space-y-1">
              <p className="font-medium text-foreground">
                Brak dodanych ćwiczeń
              </p>
              <p className="text-muted-foreground">
                Wybierz ćwiczenia z biblioteki aby rozpocząć
              </p>
            </div>
          </div>
        )}
      </CardContainer>
    );
  }

  if (!enabled) return null;

  return (
    <CardContainer handleAddExercise={handleAddExercise}>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId={droppableId}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="flex flex-col"
            >
              {fields.map((field, index) => {
                const {
                  data: exerciseDetails,
                  isLoading,
                  isError,
                } = exerciseQueries[index] || {};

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
                        className="mb-4 outline-none"
                      >
                        <div
                          className={cn(
                            "items-center grid grid-cols-6 rounded-lg border p-4 shadow-sm select-none bg-card",
                            "transition-shadow duration-200",
                            snapshot.isDragging
                              ? "bg-muted shadow-xl border-primary/50 z-50 ring-1 ring-primary/20"
                              : "hover:shadow-md",
                          )}
                        >
                          <div className="flex items-center col-span-2">
                            <div
                              {...provided.dragHandleProps}
                              className="cursor-grab active:cursor-grabbing mr-4 p-1 rounded hover:bg-muted"
                            >
                              <GripVertical className="h-5 w-5 text-muted-foreground/50 hover:text-foreground" />
                            </div>

                            <h4 className="justify-self-start font-semibold  tracking-tight flex  gap-2 items-center">
                              <span>{index + 1}.</span>
                              {isLoading ? (
                                <span className="flex items-center text-muted-foreground text-sm">
                                  <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                                  ...
                                </span>
                              ) : isError || !exerciseDetails ? (
                                <span className="flex items-center text-destructive text-sm">
                                  <AlertCircle className="mr-2 h-3 w-3" />
                                  Błąd
                                </span>
                              ) : (
                                <span className="truncate">
                                  {exerciseDetails.title}
                                </span>
                              )}
                            </h4>
                          </div>

                          <div className=" grid grid-cols-6 col-span-3 gap-4">
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.sets`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    Serie*
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      className="h-8 bg-muted/20"
                                      {...field}
                                      value={field.value ?? ""}
                                      onChange={(event) => {
                                        const value = event.target.value;
                                        field.onChange(
                                          value === "" ? null : Number(value),
                                        );
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.reps`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    Powt.*
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      className="h-8 bg-muted/20"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.weight`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    Ciężar(kg)
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      className="h-8 bg-muted/20"
                                      {...field}
                                      value={field.value ?? ""}
                                      onChange={(event) => {
                                        const value = event.target.value;
                                        field.onChange(
                                          value === "" ? null : Number(value),
                                        );
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.tempo`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    Tempo
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      className="h-8 bg-muted/20"
                                      {...field}
                                      value={field.value ?? ""}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.rir`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    RIR
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      className="h-8 bg-muted/20"
                                      {...field}
                                      value={field.value ?? ""}
                                      onChange={(event) => {
                                        const value = event.target.value;
                                        field.onChange(
                                          value === "" ? null : Number(value),
                                        );
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`workouts.${selectedWorkoutIndex}.exercises.${index}.restSeconds`}
                              render={({ field }) => (
                                <FormItem className="-space-y-1">
                                  <FormLabel className="text-xs text-muted-foreground">
                                    Przerwa(s)
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      className="h-8 bg-muted/20"
                                      {...field}
                                      value={field.value ?? ""}
                                      onChange={(event) => {
                                        const value = event.target.value;
                                        field.onChange(
                                          value === "" ? null : Number(value),
                                        );
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="col-span-1 justify-self-end h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => remove(index)}
                          >
                            <Trash2 className="h-4 w-4" />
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
    </CardContainer>
  );
}

//helper components for Card

function CardContainer({
  children,
  handleAddExercise,
}: {
  children: React.ReactNode;
  handleAddExercise: (exerciseId: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Ćwiczenia</CardTitle>
        <CardDescription>
          Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność. Puste pola
          zostaną zignorowane.
        </CardDescription>

        <CardAction>
          <ExercisePicker onAddExercise={handleAddExercise} />
        </CardAction>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
