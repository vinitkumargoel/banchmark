import { useState } from "react";
import type { Comment, ID, Person } from "../../types/domain";
import { Button, Combobox, Textarea } from "../ui";

type Props = { people: Person[]; onSubmit: (comment: Comment) => void };

export function CommentBox({ people, onSubmit }: Props) {
  const [body, setBody] = useState("");
  const [mention, setMention] = useState<ID>("");
  const mentionOptions = people.map((person) => ({ value: person.id, label: person.name }));
  const submit = () => {
    if (!body.trim()) return;
    onSubmit({
      id: `COM-${Date.now()}`,
      authorId: "PER-001",
      body: mention ? `${body} @[${mention}]` : body,
      mentions: mention ? [mention] : [],
      createdAt: new Date().toISOString(),
      replies: [],
    });
    setBody("");
    setMention("");
  };
  return (
    <div className="grid gap-2">
      <Textarea value={body} onChange={(event) => setBody(event.target.value)} onKeyDown={(event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          submit();
        }
      }} placeholder="Add comment. Use the mention picker below for @mentions." />
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <Combobox label="Mention person" value={mention} options={mentionOptions} onChange={setMention} placeholder="@mention" />
        <Button onClick={submit}>Comment</Button>
      </div>
    </div>
  );
}

export function CommentList({ comments, people }: { comments: Comment[]; people: Person[] }) {
  const names = new Map(people.map((person) => [person.id, person.name]));
  return (
    <div className="grid gap-2">
      {comments.map((comment) => (
        <div key={comment.id} className="rounded-md border border-[var(--border-subtle)] p-3">
          <p className="text-sm">{renderBody(comment.body, names)}</p>
          <div className="mt-1 text-xs text-[var(--text-tertiary)]">{new Date(comment.createdAt).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}

function renderBody(body: string, names: Map<ID, string>) {
  const match = body.match(/@\[(.+)]/);
  if (!match) return body;
  const id = match[1] ?? "";
  return <>{body.replace(match[0], "")}<span className="rounded bg-[var(--info-bg)] px-1 text-[var(--info-fg)]">@{names.get(id) ?? id}</span></>;
}
