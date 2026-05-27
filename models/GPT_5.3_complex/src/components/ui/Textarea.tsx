import type { TextareaHTMLAttributes } from "react";
import { baseControl, cn } from "./helpers";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(baseControl, "min-h-24 w-full px-3 py-2 text-sm", className)} {...props} />;
}
