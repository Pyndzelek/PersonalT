import { useFormContext } from "react-hook-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function StepBasicInfo() {
  const { control } = useFormContext<WorkoutPlanForm>();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">1. Podstawowe informacje</CardTitle>
        <CardDescription>
          Wypełnij podstawowe informacje o planie treningowym: nazwa, opis i
          czas trwania.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-6">
          <FormField
            control={control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nazwa planu treningowego</FormLabel>
                <FormControl>
                  <Input
                    placeholder="np. Plan pod hipertrofię"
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
            name="description"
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

          <FormField
            control={control}
            name="durationWeeks"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Czas trwania</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value ? field.value.toString() : undefined}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Wybierz okres" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Array.from({ length: 20 }).map((_, index) => {
                      const week = index + 1;

                      const label =
                        week === 1
                          ? "tydzień"
                          : week >= 2 && week <= 4
                            ? "tygodnie"
                            : "tygodni";

                      return (
                        <SelectItem key={week} value={week.toString()}>
                          {week} {label}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                {/* This was missing in your original code */}
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
}
