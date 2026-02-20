import WorkoutPlanDetails from "@/components/workout-plan/workout-plan-details";

interface PlanPageProps {
  params: {
    clientId: string;
    planId: string;
  };
}

export default async function PlanPage({ params }: PlanPageProps) {
  const { clientId, planId } = await params;
  return (
    <div className="p-5">
      <WorkoutPlanDetails planId={planId} />
    </div>
  );
}
