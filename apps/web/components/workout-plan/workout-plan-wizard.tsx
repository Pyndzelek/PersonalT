"use client";

import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import {
  workoutPlanFormSchema,
  type CreateWorkoutPlan,
  type WorkoutPlanForm,
} from "@repo/db/validation";

import {
  useCreateWorkoutPlan,
  useUpdateWorkoutPlan,
} from "@/hooks/use-workout-plan";
import Header from "@/components/workout-plan/progress-bar";

import StepBasicInfo from "@/components/workout-plan/step-basic-info";
import StepWorkouts from "@/components/workout-plan/step-workouts";
import StepReview from "@/components/workout-plan/step-review";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

interface WizardProps {
  clientId: string;
  existingPlan?: WorkoutPlanForm;
  existingPlanId?: string;
}

export function WorkoutPlanWizard({
  clientId,
  existingPlan,
  existingPlanId,
}: WizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const { mutate: createPlan, isPending } = useCreateWorkoutPlan();
  const { mutate: updatePlan } = useUpdateWorkoutPlan();
  const editMode = !!existingPlan;

  const methods = useForm<WorkoutPlanForm>({
    resolver: zodResolver(workoutPlanFormSchema) as any,
    mode: "onChange",
    defaultValues: existingPlan || {
      title: "",
      description: "",
      workouts: [],
    },
  });

  // Reset form if existingPlan changes (for edit mode)
  useEffect(() => {
    if (existingPlan) {
      methods.reset(existingPlan);
    }
  }, [existingPlan, methods]);

  const onSubmit = (data: WorkoutPlanForm) => {
    const payload: CreateWorkoutPlan = {
      clientId,
      plan: data,
      startDate: new Date(),
    };

    console.log("Submitting workout plan with payload:", payload);

    if (editMode) {
      if (!existingPlanId) {
        toast.error(
          "Brak ID istniejącego planu treningowego. Nie można zapisać zmian.",
        );
        return;
      }
      updatePlan(
        { id: existingPlanId, data: payload },
        {
          onSuccess: () => {
            router.push(`/dashboard/workout-plans/${existingPlanId}`);
          },
        },
      );
    } else {
      createPlan(payload, {
        onSuccess: () => {
          router.push("/dashboard/workout-plans");
        },
        onError: (error) => {
          console.error("Failed to create workout plan:", error);
          toast.error(
            "Nie udało się utworzyć planu treningowego. Spróbuj ponownie.",
          );
        },
      });
    }
  };

  const nextStep = async () => {
    let fieldsToValidate: Array<keyof WorkoutPlanForm> = [];

    if (currentStep === 1) {
      fieldsToValidate = ["title", "description", "durationWeeks"];
    }
    // Step 2: Validate workouts array
    else if (currentStep === 2) {
      fieldsToValidate = ["workouts"];
    }

    const isValid = await methods.trigger(fieldsToValidate);
    console.log("Validation result for step", currentStep, ":", isValid);

    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="h-full flex flex-col pt-5 px-5 ">
      {/* Progress Bar na górze */}
      <Header currentStep={currentStep} />

      <FormProvider {...methods}>
        <form
          id="workout-plan-form"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex-1 flex flex-col  "
        >
          <div className="flex-1 overflow-y-auto -mx-1 px-1 my-5">
            {currentStep === 1 && <StepBasicInfo />}
            {currentStep === 2 && <StepWorkouts />}
            {currentStep === 3 && <StepReview />}
          </div>
          <details className="mt-4 p-4 bg-muted rounded-lg">
            <summary className="cursor-pointer font-mono text-sm">
              Form Debug Info
            </summary>
            <pre className="mt-2 text-xs overflow-auto">
              {JSON.stringify(
                {
                  values: methods.watch(),
                  errors: methods.formState.errors,
                  isValid: methods.formState.isValid,
                  isDirty: methods.formState.isDirty,
                },
                null,
                2,
              )}
            </pre>
          </details>

          {/* Navigation buttons */}
          <div className=" bg-background flex justify-between items-center p-5 border-t  ">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1 || isPending}
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              Wróć
            </Button>

            {currentStep !== 3 ? (
              <Button key="next" type="button" onClick={nextStep}>
                Dalej <ArrowRightIcon className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button
                key="submit"
                type="submit"
                className="cursor-pointer"
                disabled={isPending}
              >
                {isPending
                  ? "Zapisywanie..."
                  : editMode
                    ? "Zapisz zmiany"
                    : "Utwórz plan"}
              </Button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

{
  /* <details className="mt-4 p-4 bg-muted rounded-lg">
              <summary className="cursor-pointer font-mono text-sm">
                Form Debug Info
              </summary>
              <pre className="mt-2 text-xs overflow-auto">
                {JSON.stringify(
                  {
                    // values: methods.watch(),
                    errors: methods.formState.errors,
                    isValid: methods.formState.isValid,
                    isDirty: methods.formState.isDirty,
                  },
                  null,
                  2,
                )}
              </pre>
            </details> */
}
