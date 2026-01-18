import { CreateExerciseForm } from "@/components/create-exercise-form";
import { Card } from "@/components/ui/card";

function ExercisesPage() {
  return (
    <div className="flex items-center justify-center min-h-screen min-w-screen">
      <Card className="w-lg p-10">
        <CreateExerciseForm />
      </Card>
    </div>
  );
}

export default ExercisesPage;
