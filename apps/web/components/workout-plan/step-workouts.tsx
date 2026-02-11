"use client";

import { useState } from "react";
import WorkoutEditor from "./workout-editor";
import WorkoutsList from "./workouts-list";

export default function StepWorkouts() {
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState<
    number | null
  >(null);

  return (
    <div className="grid grid-cols-5 flex-1 w-full gap-4 pb-4">
      <aside className="col-span-1 border-r">
        <WorkoutsList
          selectedWorkoutIndex={selectedWorkoutIndex}
          onSelect={setSelectedWorkoutIndex}
        />
      </aside>
      <div className="col-span-4">
        <WorkoutEditor selectedWorkoutIndex={selectedWorkoutIndex} />
      </div>
    </div>
  );
}
