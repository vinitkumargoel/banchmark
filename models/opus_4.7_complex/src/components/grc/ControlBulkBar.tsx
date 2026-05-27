// file: src/components/grc/ControlBulkBar.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserCog, AlertCircle, Archive, X } from "lucide-react";
import { Dialog, Button, Combobox, Avatar, type ComboboxOption } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useToast } from "@/stores/toastStore";

type ActiveDialog = "reassign" | "review" | "archive" | null;

export function ControlBulkBar({ selectedIds, onDone }: { selectedIds: string[]; onDone: () => void }) {
  const people = useEntitiesStore((s) => s.people);
  const bulkPatch = useEntitiesStore((s) => s.bulkPatchControls);
  const toast = useToast();
  const [dialog, setDialog] = useState<ActiveDialog>(null);
  const [owner, setOwner] = useState(people[0]?.id ?? "");
  const count = selectedIds.length;
  const ownerOptions: ComboboxOption[] = people.map((p) => ({ value: p.id, label: p.name, description: p.title, icon: <Avatar name={p.name} size="xs" decorative /> }));

  const finish = (msg: string) => { toast.success(msg); setDialog(null); onDone(); };

  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-card border border-subtle bg-surface px-3 py-2 shadow-pop"
          >
            <span className="tnum px-1 text-[13px] font-medium text-primary">{count} selected</span>
            <span className="h-5 w-px bg-subtle" />
            <Button size="sm" variant="ghost" leftIcon={<UserCog className="size-3.5" />} onClick={() => setDialog("reassign")}>Reassign</Button>
            <Button size="sm" variant="ghost" leftIcon={<AlertCircle className="size-3.5" />} onClick={() => setDialog("review")}>Mark needs review</Button>
            <Button size="sm" variant="ghost" leftIcon={<Archive className="size-3.5" />} onClick={() => setDialog("archive")}>Archive</Button>
            <button type="button" aria-label="Clear selection" onClick={onDone} className="ml-1 grid size-6 place-items-center rounded text-tertiary hover:text-primary"><X className="size-4" /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog
        open={dialog === "reassign"}
        onClose={() => setDialog(null)}
        title={`Reassign ${count} control${count === 1 ? "" : "s"}`}
        description="Choose a new owner for the selected controls."
        footer={<><Button variant="ghost" onClick={() => setDialog(null)}>Cancel</Button><Button variant="primary" onClick={() => { bulkPatch(selectedIds, { ownerId: owner }, "reassigned"); finish(`Reassigned ${count} controls`); }}>Reassign</Button></>}
      >
        <Combobox ariaLabel="New owner" value={owner} options={ownerOptions} onChange={setOwner} />
      </Dialog>

      <Dialog
        open={dialog === "review"}
        onClose={() => setDialog(null)}
        title={`Mark ${count} control${count === 1 ? "" : "s"} as needs review`}
        description="The selected controls will be flagged for review and an activity event recorded."
        footer={<><Button variant="ghost" onClick={() => setDialog(null)}>Cancel</Button><Button variant="primary" onClick={() => { bulkPatch(selectedIds, { status: "needs_review" }, "marked needs review"); finish(`${count} controls marked for review`); }}>Mark needs review</Button></>}
      />

      <Dialog
        open={dialog === "archive"}
        onClose={() => setDialog(null)}
        title={`Archive ${count} control${count === 1 ? "" : "s"}?`}
        description="Archived controls are removed from active views. This is reversible from the audit log."
        footer={<><Button variant="ghost" onClick={() => setDialog(null)}>Cancel</Button><Button variant="danger" onClick={() => finish(`Archived ${count} controls`)}>Archive</Button></>}
      />
    </>
  );
}
