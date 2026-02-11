import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { WorkoutPlanForm } from "@repo/db/validation";

interface WorkoutBasicInfoFormProps {
  selectedWorkoutIndex: number;
}

export default function WorkoutBasicInfoForm({
  selectedWorkoutIndex,
}: WorkoutBasicInfoFormProps) {
  const { control } = useFormContext<WorkoutPlanForm>();

  return (
    <div className="flex flex-col gap-4">
      <FormField
        control={control}
        name={`workouts.${selectedWorkoutIndex}.title`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nazwa treningu</FormLabel>
            <FormControl>
              <Input
                placeholder="np. Trening Siłowy A - Klatka/Triceps"
                className="bg-background "
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name={`workouts.${selectedWorkoutIndex}.description`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Opis</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Krótki opis celu treningowego, wskazówki..."
                className="min-h-25 bg-background "
                {...field}
                value={field.value || ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
