import WorkoutPlanDetails from "@/components/workout-plan/workout-plan-details";
import { WorkoutPlanWizard } from "@/components/workout-plan/workout-plan-wizard";

interface PlanPageProps {
  params: {
    planId: string;
    clientId: string;
  };
}

export default async function PlanPage({ params }: PlanPageProps) {
  const { planId, clientId } = await params;
  return <WorkoutPlanWizard clientId={clientId} />;
}
