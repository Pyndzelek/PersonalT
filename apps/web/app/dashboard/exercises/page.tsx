import { ExerciseDialog } from "@/components/exercise-dialog";
import ExercisesList from "@/components/ecercises-list";

export default function ExercisesPage() {
  return (
    <div className="flex flex-col gap-8 p-8 max-w-400 mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Baza ćwiczeń</h1>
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
