import EditWorkoutPlan from "@/components/workout-plan/edit-workout-plan";

interface PlanPageProps {
  params: {
    planId: string;
  };
}

export default async function PlanPage({ params }: PlanPageProps) {
  const { planId } = await params;
  return <EditWorkoutPlan planId={planId} />;
}
