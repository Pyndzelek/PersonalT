"use client";

import { Plus, Loader2, Dumbbell } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  useWorkoutTemplates,
  useDeleteWorkoutTemplate,
} from "@/hooks/use-template-workout";
import { WorkoutCard } from "@/components/workout/workout-card";

export default function WorkoutsList() {
  // 1. Fetch Data (Cached by React Query)
  const { data: templates, isLoading, isError } = useWorkoutTemplates();

  // 2. Delete Mutation
  const { mutate: deleteTemplate, isPending: isDeleting } =
    useDeleteWorkoutTemplate();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center gap-2 text-destructive">
        <p>Nie udało się załadować szablonów.</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Spróbuj ponownie
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Grid List */}
      {templates && templates.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {templates.map((template) => (
            <WorkoutCard
              key={template.id}
              data={template} // Passes { title, exerciseCount, ... }
              editUrl={`/dashboard/workouts/${template.id}/edit`}
              onDelete={deleteTemplate}
              isDeleting={isDeleting}
            />
          ))}
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center animate-in fade-in-50">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <Dumbbell className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">Brak szablonów</h3>
          <p className="mb-4 text-sm text-muted-foreground max-w-sm">
            Nie masz jeszcze żadnych szablonów. Stwórz pierwszy trening, aby
            przyspieszyć pracę z klientami.
          </p>
          <Link href="/dashboard/workouts/new">
            <Button variant="outline">Stwórz pierwszy szablon</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
