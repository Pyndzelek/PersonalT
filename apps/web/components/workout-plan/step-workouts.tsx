"use client";

import { useState } from "react";
import WorkoutEditor from "./workout-editor";
import WorkoutsList from "./workouts-list";
import { useFormContext } from "react-hook-form";

export default function StepWorkouts() {
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState<
    number | null
  >(0);
  const { watch } = useFormContext();

  const workouts = watch("workouts");
  const hasWorkouts = workouts && workouts.length > 0;
  return (
    <div className="grid grid-cols-5 flex-1 w-full gap-4 pb-4">
      <aside className="col-span-1 border-r">
        <WorkoutsList
          selectedIndex={selectedWorkoutIndex}
          onSelect={setSelectedWorkoutIndex}
        />
      </aside>
      <div className="col-span-4">
        <WorkoutEditor selectedIndex={selectedWorkoutIndex} />
      </div>
    </div>
  );
}
