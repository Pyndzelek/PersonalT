import { notFound } from "next/navigation";
import { WorkoutPlanWizard } from "@/components/workout-plan/workout-plan-wizard";

interface PageProps {
  params: {
    clientId: string;
  };
}

export default async function CreateWorkoutPlanPage({ params }: PageProps) {
  const { clientId } = await params;
  if (!clientId) return notFound();

  return <WorkoutPlanWizard clientId={clientId} />;
}
