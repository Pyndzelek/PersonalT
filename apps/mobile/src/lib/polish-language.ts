const MUSCLE_LABELS: Record<string, string> = {
  chest: "Klatka piersiowa",
  back: "Plecy",
  shoulders: "Barki",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Przedramiona",
  abs: "Brzuch",
  obliques: "Skośne brzucha",
  quads: "Czworogłowe uda",
  hamstrings: "Dwugłowe uda",
  glutes: "Pośladki",
  calves: "Łydki",
  full_body: "Całe ciało",
  cardio: "Cardio",
  other: "Inne",
};

export function getMuscleLabel(muscleKey: string): string {
  return MUSCLE_LABELS[muscleKey] || "Nieznany";
}

export function getWeeksLabel(count: number) {
  if (count === 1) return "1 tydzień";
  if (count >= 2 && count <= 4) return count + " tygodnie";
  return count + " tygodni";
}

export function getExercisesLabel(count: number) {
  if (count === 1) return "1 ćwiczenie";
  if (count >= 2 && count <= 4) return count + " ćwiczenia";
  return count + " ćwiczeń";
}

export function getSetsLabel(count: number) {
  if (count === 1) return "1 seria";
  if (count >= 2 && count <= 4) return count + " serie";
  return count + " serii";
}

export function getWorkoutsLabel(count: number) {
  if (count === 1) return "1 trening";
  if (count >= 2 && count <= 4) return count + " treningi";
  return count + " treningów";
}
