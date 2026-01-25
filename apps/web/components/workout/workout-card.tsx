"use client";

import { useState } from "react";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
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
  Dumbbell,
  MoreVertical,
  Calendar,
  Edit,
  Trash,
  Eye,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export interface WorkoutListItem {
  id: string;
  title: string;
  description?: string | null;
  exerciseCount: number;
  updatedAt: Date;
}

interface WorkoutCardProps {
  data: WorkoutListItem;
  editUrl: string;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export function WorkoutCard({
  data,
  editUrl,
  onDelete,
  isDeleting = false,
}: WorkoutCardProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl leading-tight">{data.title}</CardTitle>
          <CardDescription className="line-clamp-2 h-10">
            {data.description || "Brak opisu"}
          </CardDescription>

          <CardAction>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground"
                  size="icon"
                >
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">Opcje</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <Link href={editUrl}>
                  <DropdownMenuItem className="cursor-pointer">
                    <Eye className="mr-2 h-4 w-4" />
                    Podgląd
                  </DropdownMenuItem>
                </Link>
                <Link href={editUrl}>
                  <DropdownMenuItem className="cursor-pointer">
                    <Edit className="mr-2 h-4 w-4" />
                    Edytuj
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer"
                  onSelect={(e) => {
                    e.preventDefault();
                    setIsDeleteDialogOpen(true);
                  }}
                  disabled={isDeleting}
                >
                  <Trash className="mr-2 h-4 w-4" />
                  Usuń
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardAction>
        </CardHeader>

        <CardFooter className="bg-muted/5 border-t text-xs text-muted-foreground">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2" title="Liczba ćwiczeń">
              <Dumbbell className="h-3.5 w-3.5" />
              <span>
                {data.exerciseCount} {polishExercisesCount(data.exerciseCount)}
              </span>
            </div>

            <div
              className="flex items-center gap-2"
              title="Ostatnia aktualizacja"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {data.updatedAt.toLocaleDateString("pl-PL", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </CardFooter>
      </Card>

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Czy na pewno chcesz usunąć ten trening?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Tej operacji nie można cofnąć. Trening{" "}
              <strong>{data.title}</strong> zostanie trwale usunięty z bazy
              danych.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Anuluj</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.preventDefault();
                onDelete(data.id);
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

const polishExercisesCount = (count: number) => {
  if (count === 1) return "ćwiczenie";
  if (count > 1 && count < 5) return "ćwiczenia";
  return "ćwiczeń";
};
