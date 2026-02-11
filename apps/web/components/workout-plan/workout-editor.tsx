import { useFieldArray, useFormContext } from "react-hook-form";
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

interface WorkoutsListProps {
  selectedIndex: number | null;
}

export default function WorkoutEditor({ selectedIndex }: WorkoutsListProps) {
  const { control, getValues } = useFormContext<WorkoutPlanForm>();

  if (selectedIndex === null) return <div>Wybierz trening z listy</div>;
  //what to do to get the specyfic workout from the array here?
  const workout =
    selectedIndex !== null ? getValues(`workouts.${selectedIndex}`) : null;

  if (!workout) return <div>Wybierz trening z listy</div>;

  return (
    <div className="flex flex-col gap-6">
      <FormField
        control={control}
        name={`workouts.${selectedIndex}.title`}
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
        name={`workouts.${selectedIndex}.description`}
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
