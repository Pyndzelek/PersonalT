import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { WorkoutPlanForm } from "@repo/db/validation";
import { cn } from "@/lib/utils";
import ListOfWorkouts from "./list-of-workouts";
import { CalendarDays } from "lucide-react";
import { getWeeksLabel } from "@/lib/polish-language";

interface WorkoutPlanSummaryProps {
  plan: WorkoutPlanForm;
  className?: string;
}

export function WorkoutPlanSummary({
  plan,
  className,
}: WorkoutPlanSummaryProps) {
  return (
    <div className={cn("space-y-8", className)}>
      <PlanHeader
        title={plan.title}
        description={plan.description}
        durationWeeks={plan.durationWeeks}
      />

      <ListOfWorkouts workouts={plan.workouts} />
    </div>
  );
}

//Helper header
function PlanHeader({
  title,
  description,
  durationWeeks,
}: {
  title: string;
  description?: string;
  durationWeeks: number;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">
          {description || "Brak opisu"}
        </CardDescription>
        <CardAction>
          <Badge variant="outline" className="px-3 py-1 text-sm flex gap-2">
            <CalendarDays className="h-4 w-4" />
            {durationWeeks} {getWeeksLabel(durationWeeks)}
          </Badge>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
