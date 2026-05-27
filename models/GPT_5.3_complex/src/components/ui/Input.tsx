import type { InputHTMLAttributes } from "react";
import { baseControl, cn } from "./helpers";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(baseControl, "h-9 w-full px-3 text-sm", className)} {...props} />;
}
