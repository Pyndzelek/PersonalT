"use client";

import { useClients } from "@/hooks/use-clients";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, User } from "lucide-react";

export function ClientList() {
  const { data: clients, isLoading } = useClients();

  if (isLoading) return <div>Ładowanie klientów...</div>;
  if (!clients || clients.length === 0)
    return <div>Brak przypisanych klientów.</div>;

  return (
    <div className="grid gap-2">
      {clients?.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={c.image || ""} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">{c.name}</p>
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
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                Brak planu
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
