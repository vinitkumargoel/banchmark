import type { ReactNode } from "react";
import { DevErrorButton } from "@/components/layout/PageShell";
import { Skeleton } from "@/components/ui";

export function PageFrame({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }): JSX.Element {
  return <div className="space-y-4"><DevErrorButton label={`Route error: ${title}`} /><div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold tracking-tight">{title}</h1><div className="flex items-center gap-2">{actions}</div></div>{children}</div>;
}

export function RouteSkeleton(): JSX.Element {
  return <div className="space-y-4 p-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-72 w-full" /><Skeleton className="h-72 w-full" /></div>;
}
