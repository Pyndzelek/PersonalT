import { Button } from "@/components/ui/button";
import ClientsWorkoutPlansList from "@/components/workout-plan/clients-workout-plans-list";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function WorkoutPlansPage() {
  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />
      <ClientsWorkoutPlansList />
    </div>
  );
}

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Plany treningowe</h1>
        <p className="text-muted-foreground">
          Twórz plany treningowe dla swoich podopiecznych.
        </p>
      </div>
    </div>
  );
}
