import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import WorkoutBasicInfoForm from "./workout-basic-info-form";
import WorkoutExercises from "./workout-exercises";

interface WorkoutEditorProps {
  selectedWorkoutIndex: number | null;
}

export default function WorkoutEditor({
  selectedWorkoutIndex,
}: WorkoutEditorProps) {
  if (selectedWorkoutIndex === null) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl text-muted-foreground">
        Wybierz trening z listy po lewej stronie
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 h-full">
      <WorkoutInfo selectedWorkoutIndex={selectedWorkoutIndex} />

      <WorkoutExercises
        selectedWorkoutIndex={selectedWorkoutIndex}
        key={selectedWorkoutIndex}
      />
    </div>
  );
}

//Helper to clean up the main component
function WorkoutInfo({
  selectedWorkoutIndex,
}: {
  selectedWorkoutIndex: number;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Informacje podstawowe</CardTitle>
        <CardDescription className="-mt-1">
          Wprowadź nazwę treningu, krótki opis celu treningowego, wskazówki dla
          podopiecznego itp.
        </CardDescription>
      </CardHeader>
      <CardContent className="-mt-2">
        <WorkoutBasicInfoForm selectedWorkoutIndex={selectedWorkoutIndex} />
      </CardContent>
    </Card>
  );
}
