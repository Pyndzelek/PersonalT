"use client";

import { useWorkoutPlan } from "@/hooks/use-workout-plan";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  getExercisesLabel,
  getMuscleLabel,
  getWeeksLabel,
  getWorkoutsLabel,
} from "@/lib/polish-language";
import {
  ArrowLeft,
  CalendarDays,
  Delete,
  Dumbbell,
  ListChecks,
  Loader2,
  Pencil,
  Repeat,
  StickyNote,
  TableProperties,
  Trash,
  User,
} from "lucide-react";
import { WorkoutPlanDetail } from "@repo/db/validation";
import { Separator } from "../ui/separator";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDeleteWorkoutPlan } from "@/hooks/use-workout-plan";
import { useState } from "react";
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

// This component displays the details of a workout plan
// including its workouts and exercises and assigned client

export default function WorkoutPlanDetails({ planId }: { planId: string }) {
  const router = useRouter();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { data: workoutPlan, isLoading, error } = useWorkoutPlan(planId);
  const { mutate: deletePlan, isPending: isDeleting } = useDeleteWorkoutPlan();

  console.log("WorkoutPlanDetails - fetched workout plan data:", workoutPlan);

  if (isLoading) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Ładowanie szczegółów planu...
      </div>
    );
  }

  if (error || !workoutPlan) {
    return (
      <div className="p-8 text-center text-red-500">
        Nie można załadować szczegółów planu. Spróbuj ponownie później.
      </div>
    );
  }

  const confirmDelete = () => {
    deletePlan(planId, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
        router.back();
      },
    });
  };

  const { workouts } = workoutPlan;

  return (
    <div className="space-y-6">
      <Header
        planId={planId}
        handleDelete={() => setIsDeleteDialogOpen(true)}
      />

      <PlanHeader plan={workoutPlan} />

      <Separator />

      <WorkoutPlanWorkoutsList workouts={workouts} />

      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        workoutPlanTitle={workoutPlan.title}
        confirmDelete={confirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}

function Header({
  planId,
  handleDelete,
}: {
  planId: string;
  handleDelete: () => void;
}) {
  const Router = useRouter();

  return (
    <div className="flex  items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">
          Szczegóły planu treningowego
        </h1>
        <p className="text-muted-foreground">
          Przeglądnij szczegóły planu treningowego.
        </p>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" size="sm" onClick={() => Router.back()}>
          <ArrowLeft className="h-3 w-3" />
          Powrót
        </Button>
        <Link href={`/dashboard/workout-plans/${planId}/edit`}>
          <Button size="sm" className="cursor-pointer">
            <Pencil className="h-3 w-3" />
            Edytuj plan
          </Button>
        </Link>
        <Button
          size="sm"
          className="cursor-pointer"
          variant="outline"
          onClick={handleDelete}
        >
          <Trash className="h-3 w-3 text-destructive" />
        </Button>
      </div>
    </div>
  );
}

interface WorkoutPlanWorkoutsProps {
  workouts: WorkoutPlanDetail["workouts"];
}

function WorkoutPlanWorkoutsList({ workouts }: WorkoutPlanWorkoutsProps) {
  return (
    <div className="space-y-6">
      {workouts.map((workout, index) => (
        <Card key={index} className="pb-3">
          <CardHeader className="bg-muted/10 ">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded">
                    {index + 1}
                  </span>
                  {workout.title}
                </CardTitle>
                {workout.description && (
                  <CardDescription>{workout.description}</CardDescription>
                )}
              </div>
              <Badge variant="secondary">
                {getExercisesLabel(workout.exercises.length)}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%] pl-6">Ćwiczenie</TableHead>
                  <TableHead className="text-center w-[10%]">Serie</TableHead>
                  <TableHead className="text-center w-[10%]">Powt.</TableHead>
                  <TableHead className="text-center w-[10%]">Ciężar</TableHead>
                  <TableHead className="text-center w-[10%]">Tempo</TableHead>

                  <TableHead className="text-center w-[10%]">RIR</TableHead>
                  <TableHead className="text-center w-[10%]">Przerwa</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workout.exercises.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-24 text-center text-muted-foreground"
                    >
                      Brak ćwiczeń w tym treningu.
                    </TableCell>
                  </TableRow>
                ) : (
                  workout.exercises.map((workoutExercise, exIndex) => {
                    const { title, primaryMuscleGroup } =
                      workoutExercise.exercise;

                    return (
                      <TableRow key={exIndex}>
                        <TableCell className="pl-6 align-top py-3">
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">
                              {title || "Nieznane ćwiczenie"}
                            </span>
                            {primaryMuscleGroup && (
                              <span className="text-xs text-muted-foreground">
                                {getMuscleLabel(primaryMuscleGroup)}
                              </span>
                            )}
                            {workoutExercise.notes && (
                              <div className="flex items-start gap-2 rounded-md bg-amber-50/50 px-2 py-1.5 text-xs text-amber-700 ">
                                <StickyNote className="mt-0.5 h-3 w-3 shrink-0 opacity-70" />
                                <span className="whitespace-pre-wrap ">
                                  {workoutExercise.notes}
                                </span>
                              </div>
                            )}
                          </div>
                        </TableCell>

                        <TableCell className="text-center align-center py-4 font-medium">
                          {workoutExercise.sets}
                        </TableCell>
                        <TableCell className="text-center align-center py-4">
                          <div className="flex items-center justify-center gap-1">
                            <Repeat className="h-3 w-3 text-muted-foreground" />
                            {workoutExercise.reps}
                          </div>
                        </TableCell>
                        <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                          {workoutExercise.weight
                            ? `${workoutExercise.weight} kg`
                            : "-"}
                        </TableCell>
                        <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                          {workoutExercise.tempo || "-"}
                        </TableCell>
                        <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                          {workoutExercise.rir ?? "-"}
                        </TableCell>
                        <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                          {workoutExercise.restSeconds
                            ? `${workoutExercise.restSeconds}s`
                            : "-"}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

interface PlanHeaderProps {
  plan: WorkoutPlanDetail;
}

export function PlanHeader({ plan }: PlanHeaderProps) {
  // Calculations for high-level overview
  const totalWorkouts = plan.workouts.length;
  const totalExercises = plan.workouts.reduce(
    (acc, w) => acc + w.exercises.length,
    0,
  );
  const assignment = plan.assignedClient[0];
  const { startDate, client } = assignment || { startDate: null, client: null };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between ">
          <div className="flex gap-2 cursor-default">
            <Badge
              variant="outline"
              className="text-[10px] uppercase tracking-wider font-bold "
            >
              Plan Treningowy
            </Badge>
            {assignment?.isActive ? (
              <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-200 border ">
                Aktywny
              </Badge>
            ) : (
              <Badge className="bg-destructive/10 text-destructive/60  border-destructive/20 border">
                Nieaktywny
              </Badge>
            )}
          </div>
          <div className="flex gap-2">
            <HeaderStat
              icon={<CalendarDays />}
              label={getWeeksLabel(plan.durationWeeks)}
            />
            <HeaderStat
              icon={<TableProperties />}
              label={getWorkoutsLabel(totalWorkouts)}
            />
            <HeaderStat
              icon={<Dumbbell />}
              label={getExercisesLabel(totalExercises)}
            />
          </div>
        </div>

        <CardTitle className="text-3xl font-bold">{plan.title}</CardTitle>
        <CardDescription className="text-base ">
          {plan.description || "Brak opisu planu."}
        </CardDescription>
      </CardHeader>

      <Separator className=" opacity-50" />

      <CardContent className="py-2 grid grid-cols-3">
        {/* Client Info */}
        <div className="flex flex-col gap-1">
          <Label text="Przypisanie" icon={<User className="h-3 w-3" />} />
          <span className="text-md font-medium">
            {client ? client.name : "Brak przypisania"}
          </span>
        </div>

        {/* Progress Info */}
        <div className="flex flex-col gap-1">
          <Label
            text="Aktualny Postęp"
            icon={<ListChecks className="h-3 w-3" />}
          />
          <span className="text-md font-medium">
            {assignment
              ? assignment.endDate
                ? "Plan zakończony"
                : `Tydzień ${assignment.currentWeek} z ${plan.durationWeeks}`
              : "Brak postępu"}
          </span>
        </div>

        {/* Totals */}
        <div className="flex flex-col gap-1">
          {assignment.endDate ? (
            <>
              <Label
                text="Data zakończenia"
                icon={<CalendarDays className="h-3 w-3" />}
              />
              <span className="text-md font-medium">
                {formatDate(assignment.endDate)}
              </span>
            </>
          ) : (
            <>
              <Label
                text="Data rozpoczęcia"
                icon={<CalendarDays className="h-3 w-3" />}
              />
              {startDate ? (
                <span className="text-md font-medium">
                  {formatDate(startDate)}
                </span>
              ) : (
                <span className="text-md font-medium">Nie rozpoczęto</span>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function HeaderStat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 bg-muted/50 border px-3 py-1 rounded-md text-sm font-semibold">
      <span className="text-muted-foreground w-4 h-4 items-center flex">
        {icon}
      </span>
      {label}
    </div>
  );
}

function Label({ text, icon }: { text: string; icon: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase text-muted-foreground flex items-center gap-1.5">
      {icon} {text}
    </span>
  );
}

interface ConfirmationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  workoutPlanTitle?: string;
  confirmDelete: () => void;
  isDeleting: boolean;
}

function ConfirmationDialog({
  isOpen,
  onOpenChange,
  workoutPlanTitle,
  confirmDelete,
  isDeleting,
}: ConfirmationDialogProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Czy na pewno chcesz usunąć ten plan treningowy?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Tej operacji nie można cofnąć. Plan{" "}
            <strong>{workoutPlanTitle}</strong> zostanie trwale usunięty z bazy
            danych. Jeśli jacyś klienci mają aktualnie przypisany ten plan,
            zostanie on odpięty.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Anuluj</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              confirmDelete();
            }}
            disabled={isDeleting}
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          >
            {isDeleting ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : null}
            {isDeleting ? "Usuwanie..." : "Usuń plan"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
