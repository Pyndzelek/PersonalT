import WorkoutPlanDetails from "@/components/workout-plan/workout-plan-details";

interface PlanPageProps {
  params: {
    planId: string;
  };
}

export default async function PlanPage({ params }: PlanPageProps) {
  const { planId } = await params;
  return (
    <div className="p-10">
      <WorkoutPlanDetails planId={planId} />
    </div>
  );
}
