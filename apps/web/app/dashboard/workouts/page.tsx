import { Button } from "@/components/ui/button";
import WorkoutsList from "@/components/workout/workouts-list";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function WorkoutsPage() {
  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <div>
        <WorkoutsList />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">
          Szablony treningów
        </h1>
        <p className="text-muted-foreground">
          Twórz gotowe treningi, które możesz wykorzystać podczas tworzenia
          planów treningowych.
        </p>
      </div>

      <Link href="/dashboard/workouts/create">
        <Button className="hover:scale-105 cursor-pointer">
          <Plus className="mr-2 h-4 w-4 " /> Dodaj szablon
        </Button>
      </Link>
    </div>
  );
}
