import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import WorkoutBasicInfoForm from "./workout-basic-info-form";
import { ExercisePicker } from "@/components/workout/exercise-picker";

interface WorkoutEditorProps {
  selectedWorkoutIndex: number | null;
}

export default function WorkoutEditor({
  selectedWorkoutIndex,
}: WorkoutEditorProps) {
  if (selectedWorkoutIndex === null) {
    return (
      <div className="mx-auto">Wybierz trening z listy po lewej stronie</div>
    );
  }

  const handleAddExercise = (exerciseId: string) => {};

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Informacje podstawowe</CardTitle>
          <CardDescription className="-mt-1">
            Wprowadź nazwę treningu, krótki opis celu treningowego, wskazówki
            dla podopiecznego itp.
          </CardDescription>
        </CardHeader>
        <CardContent className="-mt-2">
          <WorkoutBasicInfoForm selectedWorkoutIndex={selectedWorkoutIndex} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Ćwiczenia</CardTitle>
          <CardDescription>
            Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność.
          </CardDescription>

          <CardAction>
            <ExercisePicker onAddExercise={handleAddExercise} />
          </CardAction>
        </CardHeader>
        <CardContent>
          {/* <WorkoutExercisesList fields={fields} remove={remove} move={move} /> */}
        </CardContent>
      </Card>
    </div>
  );
}
