"use client";

import { useClients } from "@/hooks/use-clients";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function ClientsWorkoutPlansList() {
  const { data: clients, isLoading } = useClients();

  if (isLoading) return <div>Ładowanie klientów...</div>;
  if (!clients || clients.length === 0)
    return <div>Brak przypisanych klientów.</div>;

  return (
    <div className="grid gap-2">
      {clients.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-accent/10 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={c.image || ""} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>

            <Link href={`/dashboard/workout-plans/client/${c.id}`}>
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm group-hover:text-amber-600">
                  {c.name}
                </p>
                {!c.activePlan && (
                  <span className="text-xs text-destructive/80 bg-destructive/10 px-2 py-1 rounded-md">
                    Brak planu
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{c.email}</p>
            </Link>
          </div>

          <div>
            {c.activePlan ? (
              <Link href={`/dashboard/workout-plans/${c.activePlan.id}`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-emerald-600 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-700"
                >
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                  {c.activePlan.title}
                </Button>
              </Link>
            ) : (
              <Link href={`/dashboard/workout-plans/create/${c.id}`}>
                <Button size="sm" variant="secondary" className="h-8">
                  Stwórz plan <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
