import { ExerciseDialog } from "@/components/exercise-dialog";
import ExercisesList from "@/components/ecercises-list";

export default function ExercisesPage() {
  return (
    <div className="flex flex-col gap-8 p-10">
      <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight">Baza ćwiczeń</h1>
          <p className="text-muted-foreground">
            Zarządzaj biblioteką ćwiczeń - twórz i edytuj.
          </p>
        </div>

        <ExerciseDialog />
      </div>

      <ExercisesList />
    </div>
  );
}
