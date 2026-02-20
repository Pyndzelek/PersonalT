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
import {
  useImportWorkoutTemplate,
  useWorkoutTemplates,
} from "@/hooks/use-template-workout";

interface ImportTemplateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onImport: (templateWorkout: WorkoutInput) => void;
}

export function ImportTemplateDialog({
  isOpen,
  onOpenChange,
  onImport,
}: ImportTemplateDialogProps) {
  const { data: templates, isLoading } = useWorkoutTemplates();
  const { mutateAsync: fetchTemplate, isPending } = useImportWorkoutTemplate();

  const handleSelectTemplate = async (templateId: string) => {
    try {
      const templateData = await fetchTemplate(templateId);
      onImport(templateData);
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to import template:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Zaimportuj z szablonu</DialogTitle>
          <DialogDescription>
            Wybierz gotowy Trening. Zostanie on dodany do planu treningowego i
            będziesz mógł go dowolnie edytować.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-100 mt-4">
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : isPending ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              <p className="ml-2 text-sm text-muted-foreground">
                Importowanie...
              </p>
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
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
