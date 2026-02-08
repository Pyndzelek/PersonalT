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

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">
          Kreator Planu Treningowego
        </h1>
        <p className="text-muted-foreground">
          Utwórz spersonalizowany plan treningowy dla swojego klienta
        </p>
      </div>
    </div>
  );
}
