"use client";

import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import {
  createWorkoutPlanSchema,
  workoutPlanFormSchema,
  type CreateWorkoutPlan,
  type WorkoutPlanForm,
} from "@repo/db/validation";

import { useCreateWorkoutPlan } from "@/hooks/use-workout-plan";
import Header from "@/components/workout-plan/progress-bar";

import StepBasicInfo from "@/components/workout-plan/step-basic-info";
import StepWorkouts from "@/components/workout-plan/step-workouts";
import StepReview from "@/components/workout-plan/step-review";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface WizardProps {
  clientId: string;
  existingPlan?: WorkoutPlanForm;
}

export function WorkoutPlanWizard({ clientId, existingPlan }: WizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const { mutate: createPlan, isPending } = useCreateWorkoutPlan();

  const methods = useForm<WorkoutPlanForm>({
    resolver: zodResolver(workoutPlanFormSchema) as any,
    mode: "onChange",
    defaultValues: existingPlan || {
      title: "",
      description: "",
      durationWeeks: 4,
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
  };

  const nextStep = async () => {
    let fieldsToValidate: Array<keyof WorkoutPlanForm> = [];

    // // Step 1: Validate basic info fields
    // if (currentStep === 1) {
    //   fieldsToValidate = ["title", "description", "durationWeeks"];
    // }
    // // Step 2: Validate workouts array
    // else if (currentStep === 2) {
    //   fieldsToValidate = ["workouts"];
    // }

    // // Trigger validation for current step
    // const isValid = await methods.trigger(fieldsToValidate);

    const isValid = true;
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="min-h-screen flex flex-col p-10 ">
      {/* Progress Bar na górze */}
      <Header currentStep={currentStep} />

      <FormProvider {...methods}>
        <form id="workout-plan-form" onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Form content */}
          <div>
            {currentStep === 1 && <StepBasicInfo />}
            {currentStep === 2 && <StepWorkouts />}
            {currentStep === 3 && <StepReview />}
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center p-5 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1 || isPending}
            >
              Wróć
            </Button>

            {currentStep !== 3 ? (
              <Button type="button" onClick={nextStep}>
                Dalej
              </Button>
            ) : (
              <Button type="submit" disabled={isPending}>
                {isPending ? "Zapisywanie..." : "Utwórz Plan"}
              </Button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

//         {process.env.NODE_ENV === "development" && (
//           <details className="mt-4 p-4 bg-muted rounded-lg">
//             <summary className="cursor-pointer font-mono text-sm">
//               Form Debug Info
//             </summary>
//             <pre className="mt-2 text-xs overflow-auto">
//               {JSON.stringify(
//                 {
//                   values: methods.watch(),
//                   errors: methods.formState.errors,
//                   isValid: methods.formState.isValid,
//                   isDirty: methods.formState.isDirty,
//                 },
//                 null,
//                 2,
//               )}
//             </pre>
//           </details>
//         )}
