"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Save, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateWorkoutTemplatePage() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl ">1. Informacje podstawowe</CardTitle>
            <CardDescription>
              Nazwij swój szablon i dodaj opcjonalny opis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* WorkoutInfoForm */}
          </CardContent>
        </Card>
      </section>

      <section>
        <Card className="min-h-100">
          <CardHeader>
            <CardTitle className="text-xl ">2. Trening</CardTitle>
            <CardDescription>
              Dodaj ćwiczenia, przeciągnij, aby zmienić kolejność. Ustaw serie i
              powtórzenia.
            </CardDescription>
            <CardAction>
              <Button
                variant="outline"
                className="hover:cursor-pointer hover:scale-105 transition"
                size="sm"
              >
                <Plus className="mr-2 h-4 w-4" />
                Dodaj ćwiczenie
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>{/*  WorkoutExercisesForm */}</CardContent>
        </Card>
      </section>
      <div className="self-end flex gap-3">
        <Link href="/dashboard/workouts">
          <Button variant="secondary">
            <ArrowLeft className=" h-4 w-4" />
            Anuluj
          </Button>
        </Link>
        <Button>
          <Save className=" h-4 w-4" />
          Zapisz szablon
        </Button>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Kreator treningu</h1>
        <p className="text-muted-foreground">
          Stwórz kompletny szablon treningu, dodając ćwiczenia i konfigurując
          szczegóły.
        </p>
      </div>

      <Link href="/dashboard/workouts">
        <Button variant="secondary">anuluj</Button>
      </Link>
    </div>
  );
}
