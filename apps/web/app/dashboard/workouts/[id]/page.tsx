import { Metadata } from "next";
import WorkoutTemplateForm from "@/components/workout/workout-template-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export const metadata: Metadata = {
  title: "Edytuj Szablon Treningu",
  description: "Edytuj istniejący plan treningowy i dostosuj ćwiczenia.",
};

export default async function EditWorkoutTemplatePage(props: PageProps) {
  const { id } = await props.params;

  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <WorkoutTemplateForm templateId={id} />
    </div>
  );
}

function Header() {
  return (
    <div className="flex sm:flex-row sm:items-center justify-between border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Kreator treningu</h1>
        <p className="text-muted-foreground">
          Edytuj swój szablon treningu, dodając ćwiczenia i konfigurując
          szczegóły.
        </p>
      </div>
      <Link href="/dashboard/workouts">
        <Button variant="secondary">
          <ArrowLeft className="h-4 w-4" /> Powrót
        </Button>
      </Link>
    </div>
  );
}
