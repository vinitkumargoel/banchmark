// file: src/components/grc/StateStepper.tsx
import { Fragment } from "react";
import { Check } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

export interface StepperStep {
  label: string;
  at?: string | null;
}

/** Horizontal progression stepper for audit / incident state machines. */
export function StateStepper({ steps, current }: { steps: StepperStep[]; current: number }) {
  return (
    <div className="flex w-full items-center overflow-x-auto">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <Fragment key={step.label}>
            <div className="flex shrink-0 flex-col items-center gap-1.5 text-center">
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-full border text-[12px] font-semibold",
                  done ? "border-transparent bg-success text-white" : active ? "border-transparent bg-accent text-accent-fg" : "border-default bg-surface text-tertiary",
                )}
              >
                {done ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span className={cn("text-[12px]", active ? "font-medium text-primary" : "text-secondary")}>{step.label}</span>
              <span className="tnum h-3 text-[10px] text-tertiary">{step.at ? formatDate(step.at) : ""}</span>
            </div>
            {i < steps.length - 1 && <span className={cn("mx-2 mb-6 h-px flex-1 min-w-6", i < current ? "bg-success" : "bg-subtle")} />}
          </Fragment>
        );
      })}
    </div>
  );
}
