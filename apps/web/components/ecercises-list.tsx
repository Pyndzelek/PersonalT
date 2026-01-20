"use client";

import { useState } from "react";
import { useDeleteExercise, useExercises } from "@/hooks/use-exercise";
import { Exercise } from "@repo/db/validation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Loader2,
  MoreHorizontal,
  Pencil,
  Trash2,
  Dumbbell,
  PlayCircle,
} from "lucide-react";
import { ExerciseDialog } from "./exercise-dialog";
import { getMuscleLabel } from "@/lib/muscle-polish-language";

export default function ExercisesList() {
  const { data: exercises, isLoading, isError } = useExercises();
  const { mutate: deleteExercise, isPending: isDeleting } = useDeleteExercise();

  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const promptDelete = (id: string) => {
    setDeletingId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteExercise(deletingId, {
        onSettled: () => {
          setIsDeleteDialogOpen(false);
          setDeletingId(null);
        },
      });
    }
  };

  const openEdit = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setIsEditDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !exercises) {
    return (
      <div className="p-8 text-center text-destructive">
        Wystąpił błąd podczas ładowania danych.
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border rounded-lg border-dashed bg-muted/20">
        <Dumbbell className="h-10 w-10 text-muted-foreground mb-4" />
        <p className="text-muted-foreground text-lg">Brak ćwiczeń w bazie.</p>
        <p className="text-sm text-muted-foreground/80">
          Dodaj pierwsze ćwiczenie używając przycisku powyżej.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {exercises.map((exercise) => (
          <Card
            key={exercise.id}
            className="group flex flex-col transition-all hover:shadow-md"
          >
            <CardHeader>
              <div className="flex justify-between items-start gap-2">
                <Badge variant="secondary" className="mb-2 capitalize">
                  {getMuscleLabel(
                    Array.isArray(exercise.primaryMuscleGroup)
                      ? exercise.primaryMuscleGroup[0]
                      : exercise.primaryMuscleGroup,
                  )}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 -mr-2"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Menu akcji</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEdit(exercise)}>
                      <Pencil className="mr-2 h-4 w-4" /> Edytuj
                    </DropdownMenuItem>
                    {exercise.videoUrl && (
                      <DropdownMenuItem asChild>
                        <a
                          href={exercise.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <PlayCircle className="mr-2 h-4 w-4" /> Zobacz wideo
                        </a>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => promptDelete(exercise.id)}
                      className="text-destructive focus:text-destructive focus:bg-destructive/10"
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Usuń
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <CardTitle className="text-xl leading-tight">
                {exercise.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <CardDescription className="line-clamp-3 ">
                {exercise.description || "Brak opisu dla tego ćwiczenia."}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* --- Singleton Dialogs --- */}

      {/* 1. Edit Dialog */}
      <ExerciseDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        initialData={editingExercise}
        onClose={() => setEditingExercise(null)} // Cleanup after close
      />

      {/* 2. Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Czy na pewno chcesz usunąć to ćwiczenie?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Tej operacji nie można cofnąć. Ćwiczenie zostanie trwale usunięte
              z bazy danych.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Anuluj</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.preventDefault(); // Prevent auto-close, let logic handle it
                confirmDelete();
              }}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              {isDeleting ? "Usuwanie..." : "Usuń"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
