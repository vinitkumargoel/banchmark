import type { ReactNode } from "react";
import { FileSearch } from "lucide-react";
import { Card } from "./Card";

type Props = { title: string; body: string; action?: ReactNode };

export function EmptyState({ title, body, action }: Props) {
  return (
    <Card className="flex flex-col items-center justify-center gap-2 py-10 text-center">
      <FileSearch size={28} className="text-[var(--text-tertiary)]" />
      <h3 className="font-semibold">{title}</h3>
      <p className="max-w-md text-sm text-[var(--text-secondary)]">{body}</p>
      {action}
    </Card>
  );
}
