import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { useEntitiesStore } from "../../stores/entities";
import { ControlStatusBadge, EvidenceStatusBadge } from "./StatusPills";
import { CommentBox, CommentList } from "./CommentBox";
import { FrameworkChips } from "./FrameworkChips";
import { PersonName } from "./PersonName";
import { Button, Combobox, Drawer, Input, Tabs } from "../ui";

export function ControlDrawer({ controlId }: { controlId: string | null }) {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState("overview");
  const control = useEntitiesStore((state) => controlId ? state.controls[controlId] : undefined);
  const people = useEntitiesStore(useShallow((state) => Object.values(state.people)));
  const evidence = useEntitiesStore(useShallow((state) => Object.values(state.evidence).filter((item) => control?.evidenceIds.includes(item.id))));
  const updateOwner = useEntitiesStore((state) => state.updateControlOwner);
  const updateReview = useEntitiesStore((state) => state.updateControlNextReview);
  const addComment = useEntitiesStore((state) => state.addControlComment);
  const close = () => {
    params.delete("drawer");
    setParams(params, { replace: true });
  };
  if (!control) return null;
  return (
    <Drawer open title={`${control.id} · ${control.name}`} onClose={close}>
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2"><code>{control.id}</code><ControlStatusBadge status={control.status} /><PersonName id={control.ownerId} /></div>
        <Tabs value={tab} onChange={setTab} tabs={["overview", "evidence", "mappings", "activity", "comments"].map((value) => ({ value, label: value[0]?.toUpperCase() + value.slice(1) }))} />
        {tab === "overview" ? <div className="grid gap-3 text-sm"><p>{control.description}</p><p>{control.guidance}</p><p>{control.testProcedure}</p><Combobox label="Owner" value={control.ownerId} options={people.map((person) => ({ value: person.id, label: person.name }))} onChange={(id) => updateOwner(control.id, id)} /><Input type="date" value={control.nextReview.slice(0, 10)} onChange={(event) => updateReview(control.id, new Date(event.target.value).toISOString())} /></div> : null}
        {tab === "evidence" ? <div className="grid gap-2">{evidence.map((item) => <div key={item.id} className="flex items-center justify-between rounded border border-[var(--border-subtle)] p-2"><span>{item.name}</span><EvidenceStatusBadge status={item.status} /></div>)}<Button>Add evidence</Button></div> : null}
        {tab === "mappings" ? <div className="grid gap-2"><FrameworkChips mappings={control.frameworkMappings} limit={10} />{control.frameworkMappings.map((mapping) => <div key={`${mapping.frameworkKey}-${mapping.requirementId}`} className="text-sm">{mapping.requirementId} in {mapping.sectionId}</div>)}</div> : null}
        {tab === "activity" ? <div className="grid gap-2">{control.activity.map((event) => <div key={event.id} className="border-l-2 border-[var(--border)] pl-3 text-sm"><strong>{event.action}</strong><p className="text-[var(--text-secondary)]">{event.detail}</p></div>)}</div> : null}
        {tab === "comments" ? <div className="grid gap-3"><CommentList comments={control.comments} people={people} /><CommentBox people={people} onSubmit={(comment) => addComment(control.id, comment)} /></div> : null}
      </div>
    </Drawer>
  );
}
