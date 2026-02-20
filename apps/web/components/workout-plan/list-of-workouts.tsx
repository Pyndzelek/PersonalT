import {
  Card,
  CardAction,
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
import { WorkoutPlanForm } from "@repo/db/validation";
import { useExercisesByIds } from "@/hooks/use-exercise";
import { useMemo } from "react";
import { getExercisesLabel, getMuscleLabel } from "@/lib/polish-language";
import { Repeat, StickyNote } from "lucide-react";

interface ListOfWorkoutsProps {
  workouts: WorkoutPlanForm["workouts"];
}

export default function ListOfWorkouts({ workouts }: ListOfWorkoutsProps) {
  const allExerciseIds = useMemo(() => {
    const ids = new Set<string>();
    workouts.forEach((workout) => {
      workout.exercises.forEach((ex) => {
        if (ex.exerciseId) ids.add(ex.exerciseId);
      });
    });
    return Array.from(ids);
  }, [workouts]);

  const exerciseQueries = useExercisesByIds(allExerciseIds);

  // a lookup map for easy access
  const exerciseMap = useMemo(() => {
    const map = new Map();
    exerciseQueries.forEach((query) => {
      if (query.data) {
        map.set(query.data.id, query.data);
      }
    });
    return map;
  }, [exerciseQueries]);

  const isLoading = exerciseQueries.some((q) => q.isLoading);

  if (isLoading) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Ładowanie szczegółów planu...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {workouts.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed rounded-xl text-muted-foreground">
          Brak zdefiniowanych treningów.
        </div>
      ) : (
        workouts.map((workout, index) => (
          <Card key={workout.tempId || index} className="pb-3">
            <CardHeader className="bg-muted/10 ">
              <div className="flex items-center justify-between">
                <div className="space-y-0">
                  <CardTitle className="text-lg flex items-center gap-2">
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
                    <TableHead className="text-center w-[10%]">
                      Ciężar
                    </TableHead>
                    <TableHead className="text-center w-[10%]">Tempo</TableHead>

                    <TableHead className="text-center w-[10%]">RIR</TableHead>
                    <TableHead className="text-center w-[10%]">
                      Przerwa
                    </TableHead>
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
                    workout.exercises.map((ex, exIndex) => {
                      const exerciseDetails = exerciseMap.get(ex.exerciseId);

                      return (
                        <TableRow key={ex.tempId || exIndex}>
                          <TableCell className="pl-6 align-top py-3">
                            <div className="flex flex-col gap-1">
                              <span className="font-medium">
                                {exerciseDetails?.title || "Nieznane ćwiczenie"}
                              </span>
                              {exerciseDetails?.primaryMuscleGroup && (
                                <span className="text-xs text-muted-foreground">
                                  {getMuscleLabel(
                                    exerciseDetails.primaryMuscleGroup,
                                  )}
                                </span>
                              )}
                              {ex.notes && (
                                <div className="flex items-start gap-2 rounded-md bg-amber-50/50 px-2 py-1.5 text-xs text-amber-700 ">
                                  <StickyNote className="mt-0.5 h-3 w-3 shrink-0 opacity-70" />
                                  <span className="whitespace-pre-wrap ">
                                    {ex.notes}
                                  </span>
                                </div>
                              )}
                            </div>
                          </TableCell>

                          <TableCell className="text-center align-center py-4 font-medium">
                            {ex.sets}
                          </TableCell>
                          <TableCell className="text-center align-center py-4">
                            <div className="flex items-center justify-center gap-1">
                              <Repeat className="h-3 w-3 text-muted-foreground" />
                              {ex.reps}
                            </div>
                          </TableCell>
                          <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                            {ex.weight ? `${ex.weight} kg` : "-"}
                          </TableCell>
                          <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                            {ex.tempo || "-"}
                          </TableCell>
                          <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                            {ex.rir ?? "-"}
                          </TableCell>
                          <TableCell className="text-center align-center py-4 text-muted-foreground text-sm">
                            {ex.restSeconds ? `${ex.restSeconds}s` : "-"}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
