// file: src/components/grc/ControlDrawer.tsx
import { format } from "date-fns";
import { Clock } from "lucide-react";
import { Drawer } from "../ui/Drawer";
import { Badge } from "../ui/Badge";
import { Avatar } from "../ui/Avatar";
import { ControlDrawerTabs } from "./ControlDrawerTabs";
import type { Control } from "../../types";
import { useEntitiesStore } from "../../stores/useEntitiesStore";

const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "neutral"> = {
  implemented: "success",
  in_progress: "info",
  needs_review: "warning",
  failing: "danger",
  not_started: "neutral",
};

interface ControlDrawerProps {
  control: Control;
  open: boolean;
  onClose: () => void;
}

export function ControlDrawer({ control, open, onClose }: ControlDrawerProps) {
  const people = useEntitiesStore((s) => s.people);
  const owner = people.find((p) => p.id === control.ownerId);

  return (
    <Drawer open={open} onClose={onClose} title={control.id} width={560}>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-[16px] font-semibold text-text-primary">{control.name}</h3>
        <Badge variant={statusColors[control.status] as "success" | "warning" | "danger" | "info"}>
          {control.status.replace(/_/g, " ")}
        </Badge>
      </div>

      <div className="flex items-center gap-2 mb-4 text-[13px] text-text-secondary">
        {owner && <Avatar name={owner.name} size="sm" />}
        <span>{owner?.name ?? "Unassigned"}</span>
        <span className="text-text-tertiary">·</span>
        <Clock className="h-3.5 w-3.5" />
        <span>Last reviewed: {format(new Date(control.lastReviewed), "MMM d, yyyy")}</span>
      </div>

      <ControlDrawerTabs control={control} />
    </Drawer>
  );
}
