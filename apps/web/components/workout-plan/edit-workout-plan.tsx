"use client";

import { useWorkoutPlanForEdit } from "@/hooks/use-workout-plan";
import { WorkoutPlanWizard } from "./workout-plan-wizard";

interface EditWorkoutPlanProps {
  planId: string;
}

export default function EditWorkoutPlan({ planId }: EditWorkoutPlanProps) {
  if (!planId) {
    return <div>Wystąpił bład - brak ID planu</div>;
  }

  const {
    data: workoutPlan,
    isLoading,
    isError,
  } = useWorkoutPlanForEdit(planId);

  if (isLoading) {
    return <div>Ładowanie planu treningowego...</div>;
  }

  if (isError) {
    return <div>Wystąpił bład podczas ładowania planu treningowego</div>;
  }

  if (!workoutPlan) {
    return <div>Nie znaleziono planu treningowego</div>;
  }

  return (
    <WorkoutPlanWizard
      clientId={workoutPlan.clientId}
      existingPlan={workoutPlan.workoutPlan}
      existingPlanId={planId}
    />
  );
}
