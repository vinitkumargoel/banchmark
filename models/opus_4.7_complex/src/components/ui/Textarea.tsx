// file: src/components/ui/Textarea.tsx
import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, className, rows = 3, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(
        "w-full resize-y rounded-control border bg-surface px-2.5 py-2 text-[13px] text-primary placeholder:text-tertiary transition-colors",
        invalid ? "border-danger" : "border-default focus:border-strong",
        className,
      )}
      {...rest}
    />
  );
});
