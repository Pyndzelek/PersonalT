"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dumbbell, Loader2 } from "lucide-react";
import type { WorkoutInput } from "@repo/db/validation";
import { useWorkoutTemplates } from "@/hooks/use-template-workout";

interface ImportTemplateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onImport: () => void;
}

export function ImportTemplateDialog({
  isOpen,
  onOpenChange,
  onImport,
}: ImportTemplateDialogProps) {
  const { data: templates, isLoading } = useWorkoutTemplates();

  const handleSelectTemplate = (workoutID: string) => {
    const formattedWorkouts: WorkoutInput[] = templateWorkouts.map(
      (w, index) => ({
        title: w.title,
        description: w.description || "",
        orderIndex: 0, // This will be recalculated by the parent
        exercises: w.exercises || [],
        tempId: crypto.randomUUID(),
      }),
    );

    onImport(formattedWorkouts);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Zaimportuj z szablonu</DialogTitle>
          <DialogDescription>
            Wybierz gotowy szablon. Jego treningi zostaną dodane do obecnego
            planu.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[400px] mt-4">
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <div className="flex flex-col gap-2 pr-4">
              {templates?.map((template) => (
                <div
                  key={template.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:border-primary/50 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => handleSelectTemplate(template.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-md">
                      <Dumbbell className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{template.title}</p>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">
                    Wybierz
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
