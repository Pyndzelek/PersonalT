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
