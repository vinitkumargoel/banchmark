// file: src/components/grc/CommentsThread.tsx
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { AtSign } from "lucide-react";
import { Avatar } from "@/components/ui";
import type { Comment } from "@/types/core";
import type { Person } from "@/types/people";
import { relativeTime } from "@/lib/format";
import { cn } from "@/lib/cn";

const MENTION_RE = /@\[([^\]]+)\]\(([^)]+)\)/g;

function renderBody(body: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of body.matchAll(MENTION_RE)) {
    if (m.index! > last) out.push(<Fragment key={last}>{body.slice(last, m.index)}</Fragment>);
    out.push(
      <span key={m.index} className="rounded bg-info-soft px-1 font-medium text-info">@{m[1]}</span>,
    );
    last = m.index! + m[0].length;
  }
  if (last < body.length) out.push(<Fragment key={last}>{body.slice(last)}</Fragment>);
  return out;
}

interface CommentsThreadProps {
  comments: Comment[];
  people: Person[];
  peopleMap: Map<string, Person>;
  onSubmit: (body: string, mentions: string[]) => void;
}

export function CommentsThread({ comments, people, peopleMap, onSubmit }: CommentsThreadProps) {
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const matches = useMemo(() => {
    if (query === null) return [];
    const q = query.toLowerCase();
    return people.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [query, people]);

  const onChange = (v: string) => {
    setValue(v);
    const m = v.match(/@(\w*)$/);
    setQuery(m ? (m[1] ?? "") : null);
    setActive(0);
  };

  const choose = (p: Person) => {
    setValue((v) => v.replace(/@(\w*)$/, `@[${p.name}](${p.id}) `));
    setQuery(null);
  };

  const submit = () => {
    const body = value.trim();
    if (!body) return;
    const mentions = Array.from(body.matchAll(MENTION_RE)).map((m) => m[2]!);
    onSubmit(body, mentions);
    setValue("");
    setQuery(null);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {comments.length === 0 && <p className="text-[13px] text-tertiary">No comments yet. Start the thread below.</p>}
        {comments.map((c) => {
          const author = peopleMap.get(c.authorId);
          return (
            <div key={c.id} className="flex gap-2.5">
              <Avatar name={author?.name ?? "User"} size="sm" decorative />
              <div className="min-w-0 flex-1">
                <p className="text-[13px]">
                  <span className="font-medium text-primary">{author?.name ?? "User"}</span>{" "}
                  <span className="text-tertiary">{relativeTime(c.createdAt)}</span>
                </p>
                <p className="mt-0.5 whitespace-pre-wrap text-[13px] text-secondary">{renderBody(c.body)}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (query !== null && matches.length > 0) {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, matches.length - 1)); return; }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); return; }
              if (e.key === "Enter") { e.preventDefault(); const p = matches[active]; if (p) choose(p); return; }
              if (e.key === "Escape") { setQuery(null); return; }
            }
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
          }}
          rows={2}
          placeholder="Add a comment… use @ to mention someone"
          className="w-full resize-none rounded-control border border-default bg-surface px-2.5 py-2 text-[13px] text-primary placeholder:text-tertiary"
        />
        {query !== null && matches.length > 0 && (
          <ul role="listbox" aria-label="Mention a person" className="absolute bottom-full z-20 mb-1 w-56 overflow-hidden rounded-card border border-subtle bg-surface p-1 shadow-pop">
            {matches.map((p, i) => (
              <li
                key={p.id}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(p)}
                className={cn("flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.5 text-[13px]", i === active ? "bg-surface-2 text-primary" : "text-secondary")}
              >
                <Avatar name={p.name} size="xs" decorative />
                {p.name}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-1.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[11px] text-tertiary"><AtSign className="size-3" /> @ to mention · Enter to send</span>
          <button type="button" onClick={submit} disabled={!value.trim()} className="rounded-control bg-accent px-2.5 py-1 text-[12px] font-medium text-accent-fg disabled:opacity-50">Comment</button>
        </div>
      </div>
    </div>
  );
}
