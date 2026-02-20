"use client";

import { useClients } from "@/hooks/use-clients";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowBigRightDash, ArrowRight, Check, User } from "lucide-react";
import Link from "next/link";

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
          className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 hover:shadow-lg transition"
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

          <Link
            href={`/dashboard/clients`}
            className="text-sm  hover:underline flex items-center gap-1 text-muted-foreground hover:text-green-400"
          >
            Szczegóły
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ))}
    </div>
  );
}
