"use client";

import { useFormContext } from "react-hook-form";
import type { WorkoutPlanForm } from "@repo/db/validation";
import { WorkoutPlanSummary } from "./workout-plan-summary";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function StepReview() {
  const { watch } = useFormContext<WorkoutPlanForm>();

  const plan = watch();

  if (!plan.workouts || plan.workouts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
        <Info className="h-10 w-10 text-muted-foreground" />
        <h3 className="text-lg font-medium">Plan jest pusty</h3>
        <p className="text-muted-foreground">
          Wróć do poprzednich kroków, aby dodać treningi i ćwiczenia.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 ">
      <Alert className="bg-blue-50/50 border-blue-100 text-blue-900">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertTitle>Podsumowanie</AlertTitle>
        <AlertDescription className="text-blue-700/80">
          Sprawdź poniższe szczegóły przed utworzeniem planu. Możesz wrócić do
          poprzednich kroków, aby wprowadzić poprawki.
        </AlertDescription>
      </Alert>

      <WorkoutPlanSummary plan={plan} />
    </div>
  );
}
