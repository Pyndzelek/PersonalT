"use client";

import { FileText, Dumbbell, ListTodo, Check } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { id: 1, label: "Informacje", icon: FileText },
  { id: 2, label: "Treningi", icon: Dumbbell },
  { id: 3, label: "Podsumowanie", icon: ListTodo },
];

interface MultiStepProgressBarProps {
  currentStep: number;
}

function ProgressBar({ currentStep }: MultiStepProgressBarProps) {
  return (
    <div className="max-w-md ">
      <div className="flex  justify-between ">
        {steps.map((step) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          return (
            <div key={step.id} className="flex flex-col items-center ">
              <motion.div
                className={`rounded-full p-3  border border-black z-10 shadow-md ${
                  (isCompleted || isCurrent) && "bg-black text-white"
                }`}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                  backgroundColor: isCompleted || isCurrent ? "#000" : "#fff",
                }}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <step.icon className="h-4 w-4 " />
                )}
              </motion.div>
              <span className="mt-2 block text-center text-sm font-medium text-gray-700">
                {step.label}
              </span>
              <span className="text-xs text-gray-500">{`${step.id} / 3`}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Header({ currentStep }: { currentStep: number }) {
  return (
    <div className="grid grid-cols-2 border-b items-center pb-3  mb-8">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">
          Kreator planu treningowego
        </h1>
        <p className="text-muted-foreground">
          Utwórz spersonalizowany plan treningowy dla swojego PODOPIECZNEGO
        </p>
      </div>

      <ProgressBar currentStep={currentStep} />
    </div>
  );
}
