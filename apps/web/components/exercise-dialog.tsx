"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Exercise } from "@repo/db/validation";
import { useState } from "react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import ExerciseForm from "./exercise-form";

interface ExerciseDialogProps {
  initialData?: Exercise | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
}

export function ExerciseDialog({
  initialData,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  onClose,
}: ExerciseDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? setControlledOpen : setInternalOpen;

  const isEditing = !!initialData;

  const handleSuccess = () => {
    setOpen?.(false);
    onClose?.();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {!isControlled && (
        <DialogTrigger asChild>
          <Button className="hover:scale-105 cursor-pointer">
            <Plus className="mr-2 h-4 w-4 " /> Dodaj ćwiczenie
          </Button>
        </DialogTrigger>
      )}

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-5">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edytuj ćwiczenie" : "Nowe ćwiczenie"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Wprowadź zmiany poniżej."
              : "Wypełnij formularz, aby dodać nowe ćwiczenie."}
          </DialogDescription>
        </DialogHeader>

        <ExerciseForm
          key={initialData?.id || "new"}
          initialData={initialData}
          onSuccess={handleSuccess}
        />
      </DialogContent>
    </Dialog>
  );
}
