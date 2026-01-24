import { Button } from "@/components/ui/button";

import WorkoutTemplateForm from "@/components/workout/workout-template-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreateWorkoutTemplatePage() {
  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <WorkoutTemplateForm />
    </div>
  );
}

function Header() {
  return (
    <div className="flex sm:flex-row sm:items-center justify-between border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Kreator treningu</h1>
        <p className="text-muted-foreground">
          Stwórz kompletny szablon treningu, dodając ćwiczenia i konfigurując
          szczegóły.
        </p>
      </div>
      <Link href="/dashboard/workouts">
        <Button variant="secondary">
          <ArrowLeft className="h-4 w-4" /> Powrót
        </Button>
      </Link>
    </div>
  );
}
