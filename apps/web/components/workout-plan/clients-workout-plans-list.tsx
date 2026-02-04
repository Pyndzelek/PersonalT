"use client";

import { useWorkoutPlans } from "@/hooks/use-workout-plan";

export default function ClientsWorkoutPlansList() {
  const { data: workoutPlans, isLoading, error } = useWorkoutPlans();
  console.log("workoutPlans:", workoutPlans);
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading workout plans</div>;

  return (
    <div>
      {workoutPlans!.map((plan) => (
        <div key={plan.id}>
          {plan.assignedClient[0].client.name}, {plan.title}
        </div>
      ))}
    </div>
  );
}
