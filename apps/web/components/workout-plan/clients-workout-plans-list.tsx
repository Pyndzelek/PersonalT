"use client";

import { useClients } from "@/hooks/use-clients";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, User } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function ClientsWorkoutPlansList() {
  const { data: clients, isLoading } = useClients();

  if (isLoading) return <div>Ładowanie klientów...</div>;
  if (!clients || clients.length === 0)
    return <div>Brak przypisanych klientów.</div>;

  return (
    <div className="grid gap-2">
      {clients?.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between p-3 border rounded-lg"
        >
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={c.image || ""} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm">{c.name}</p>
                {!c.activePlan && (
                  <span className="text-xs text-destructive/80 bg-destructive/10 px-2 py-1 rounded-md">
                    Brak planu
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{c.email}</p>
            </div>
          </div>

          <div>
            {c.activePlan ? (
              <span className="inline-flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                <Check className="mr-1 h-3 w-3" />
                {c.activePlan.title}
              </span>
            ) : (
              <Link href={`/dashboard/clients/${c.id}`} className="text-sm">
                <Button variant={"secondary"}>Stwórz plan</Button>
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
