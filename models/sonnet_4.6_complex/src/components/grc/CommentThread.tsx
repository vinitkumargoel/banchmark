import type { Comment } from "../../types";
import { useState } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { PEOPLE, CURRENT_USER } from "../../data/people";
import { clsx } from "clsx";

interface CommentThreadProps {
  comments: Comment[];
  onAddComment?: (content: string, mentions: string[]) => void;
  className?: string;
}

export function CommentThread({ comments, onAddComment, className }: CommentThreadProps) {
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit() {
    const trimmed = draft.trim();
    if (!trimmed || !onAddComment) return;
    setSubmitting(true);
    const mentions = PEOPLE
      .filter((p) => trimmed.includes(`@${p.name}`))
      .map((p) => p.id);
    onAddComment(trimmed, mentions);
    setDraft("");
    setSubmitting(false);
  }

  const sorted = [...comments].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div className={clsx("flex flex-col gap-4", className)}>
      {sorted.length === 0 && (
        <p className="text-sm text-[var(--text-tertiary)] py-4">No comments yet.</p>
      )}

      {sorted.map((comment) => {
        const person = PEOPLE.find((p) => p.id === comment.authorId);
        return (
          <div key={comment.id} className="flex gap-3">
            <Avatar
              name={comment.authorName}
              initials={person?.avatarInitials}
              size="sm"
              className="shrink-0 mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-medium text-[var(--text-primary)]">{comment.authorName}</span>
                <time
                  dateTime={comment.createdAt}
                  title={format(new Date(comment.createdAt), "MMM d, yyyy h:mm a")}
                  className="text-[10px] text-[var(--text-tertiary)]"
                >
                  {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                </time>
              </div>
              <p className="mt-1 text-sm text-[var(--text-secondary)] whitespace-pre-wrap">{comment.content}</p>
            </div>
          </div>
        );
      })}

      {onAddComment && (
        <div className="flex gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <Avatar name={CURRENT_USER.name} initials={CURRENT_USER.avatarInitials} size="sm" className="shrink-0 mt-1" />
          <div className="flex-1 flex flex-col gap-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add a comment... Use @name to mention someone"
              rows={3}
              className={clsx(
                "w-full text-sm bg-[var(--bg-surface)] border border-[var(--border)] rounded-[6px]",
                "px-3 py-2 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
                "resize-none focus:outline-2 focus:outline-[var(--focus-ring)] focus:outline-offset-0 focus:border-transparent"
              )}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.metaKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
            <div className="flex justify-end">
              <Button
                size="sm"
                onClick={handleSubmit}
                loading={submitting}
                disabled={!draft.trim()}
              >
                Post comment
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
