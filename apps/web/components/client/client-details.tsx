"use client";

import { useClient } from "@/hooks/use-clients";

import {
  User,
  Mail,
  CalendarDays,
  Dumbbell,
  History,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

// Shadcn UI Imports
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import ClientHeader from "./client-header";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { useDeleteWorkoutPlan } from "@/hooks/use-workout-plan";

interface ClientDetailsProps {
  clientId: string;
}

export const ClientDetails = ({ clientId }: ClientDetailsProps) => {
  const { data: client, isLoading, isError } = useClient(clientId);
  const { mutate: deleteWorkoutPlan } = useDeleteWorkoutPlan();

  if (isLoading) {
    return <ClientDetailsSkeleton />;
  }

  if (isError || !client) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Wystąpił błąd podczas ładowania szczegółów klienta. Spróbuj ponownie
          później.
        </AlertDescription>
      </Alert>
    );
  }

  const activePlan = client.plans.find((p) => p.isActive);
  const planHistory = client.plans.filter((p) => !p.isActive);

  return (
    <div className="space-y-6 mx-auto">
      <ClientHeader
        name={client.name}
        email={client.email}
        image={client.image}
      />

      <Separator className="my-6" />

      {activePlan ? (
        <Card className="border-primary/20 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
            <Dumbbell className="w-48 h-48 transform rotate-12" />
          </div>

          <CardHeader>
            <div className="flex gap-2 items-center">
              <CardTitle className="text-2xl">{activePlan.title}</CardTitle>
              <Badge className="text-white bg-linear-to-r  from-green-400 via-green-500 to-green-600 font-light rounded-full text-sm text-center">
                Aktywny
              </Badge>
            </div>
            <CardAction>
              <Badge className="bg-muted text-muted-foreground text-xs font-mono">
                {formatDate(activePlan.createdAt)}
              </Badge>
            </CardAction>
            <CardDescription>
              {activePlan.description || "Brak opisu planu treningowego."}
            </CardDescription>
          </CardHeader>

          <CardFooter className="self-end">
            <Link
              href={`/dashboard/workout-plans/${clientId}/${activePlan.planId}`}
            >
              <Button className="w-full sm:w-auto gap-2 self-end">
                Zobacz plan <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full sm:w-auto gap-2 self-end"
              onClick={() => deleteWorkoutPlan(activePlan.planId)}
            >
              Usuń plan
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card className="border-dashed shadow-none bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center py-10 text-center">
            <div className="bg-muted rounded-full p-3 mb-4">
              <Dumbbell className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">Brak aktywnego planu</h3>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              Ten podopieczny aktualnie nie ma aktywnego planu treningowego.
              Możliwe, że jeszcze nie rozpoczął przypisanego planu lub wszystkie
              jego plany zostały zakończone.
            </p>
            <Link href={`/dashboard/workout-plans/create/${clientId}`}>
              <Button variant="outline">Stwórz nowy plan</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
        <History className="h-5 w-5 text-muted-foreground" />
        Przypisane plany
      </h2>

      <Card>
        <CardContent>
          {planHistory.length > 0 ? (
            <div className="divide-y">
              {planHistory.map((plan) => (
                <div
                  key={plan.planId}
                  className="p-4 hover:bg-muted/50 transition-colors flex flex-col gap-1"
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-medium text-sm leading-none">
                      {plan.title}
                    </span>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap bg-secondary px-1.5 py-0.5 rounded">
                      {formatDate(plan.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {plan.description || "Brak opisu"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              Brak historii planów treningowych dla tego podopiecznego.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

// --- Sub-component: Skeleton Loader ---
const ClientDetailsSkeleton = () => {
  return (
    <div className="space-y-6  mx-auto">
      <div className="flex items-center gap-6">
        <Skeleton className="h-24 w-24 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <div className="flex gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      </div>

      <Skeleton className="h-px w-full" />

      <div className="lg:col-span-2 space-y-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-62.5 w-full rounded-xl" />
      </div>
      <div className="space-y-6">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-62.5 w-full rounded-xl" />
      </div>
    </div>
  );
};
