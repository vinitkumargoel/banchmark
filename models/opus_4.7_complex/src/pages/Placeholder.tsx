// file: src/pages/Placeholder.tsx
import { Hammer } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui";

/** Temporary stub used by routes whose real page lands in a later slice. */
export function Placeholder({ title, slice }: { title: string; slice: string }) {
  return (
    <div>
      <PageHeader title={title} description="This view is part of the HelixGRC workspace." />
      <div className="p-6">
        <EmptyState
          icon={Hammer}
          title={`${title} — arriving in slice ${slice}`}
          description="The navigation, theming and data layer are wired. This page's full implementation lands in a later build slice."
        />
      </div>
    </div>
  );
}
