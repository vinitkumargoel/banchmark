import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export function RouteSkeleton() {
  return (
    <div className="page-shell grid gap-4">
      <Skeleton className="h-8 w-44" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card><Skeleton className="h-32 w-full" /></Card>
        <Card><Skeleton className="h-32 w-full" /></Card>
        <Card><Skeleton className="h-32 w-full" /></Card>
      </div>
      <Card><Skeleton className="h-96 w-full" /></Card>
    </div>
  );
}
