// file: src/components/grc/EvidenceCalendar.tsx
import { useMemo, useState } from "react";
import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameMonth, parseISO, startOfMonth, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton, StatusDot } from "@/components/ui";
import { evidenceStatusMeta } from "@/lib/status";
import type { Evidence } from "@/types/evidence";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function EvidenceCalendar({ items, onSelect }: { items: Evidence[]; onSelect: (e: Evidence) => void }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));

  const byDay = useMemo(() => {
    const map = new Map<string, Evidence[]>();
    for (const e of items) {
      if (!e.nextDue) continue;
      const key = format(parseISO(e.nextDue), "yyyy-MM-dd");
      (map.get(key) ?? map.set(key, []).get(key)!).push(e);
    }
    return map;
  }, [items]);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  });

  return (
    <div className="rounded-card border border-subtle bg-surface">
      <div className="flex items-center justify-between border-b border-subtle px-3 py-2">
        <p className="text-sm font-semibold text-primary">{format(month, "MMMM yyyy")}</p>
        <div className="flex items-center gap-1">
          <IconButton aria-label="Previous month" size="sm" icon={<ChevronLeft className="size-4" />} onClick={() => setMonth((m) => addMonths(m, -1))} />
          <button type="button" onClick={() => setMonth(startOfMonth(new Date()))} className="rounded-control px-2 py-1 text-[12px] font-medium text-secondary hover:bg-surface-2">Today</button>
          <IconButton aria-label="Next month" size="sm" icon={<ChevronRight className="size-4" />} onClick={() => setMonth((m) => addMonths(m, 1))} />
        </div>
      </div>
      <div className="grid grid-cols-7 border-b border-subtle">
        {WEEKDAYS.map((d) => <div key={d} className="overline px-2 py-1.5 text-center text-tertiary">{d}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const dayItems = byDay.get(key) ?? [];
          const muted = !isSameMonth(day, month);
          return (
            <div key={key} className="min-h-24 border-b border-r border-subtle p-1 last:border-r-0 [&:nth-child(7n)]:border-r-0">
              <p className={`tnum px-1 text-[11px] ${muted ? "text-tertiary/50" : "text-tertiary"}`}>{format(day, "d")}</p>
              <div className="mt-0.5 space-y-0.5">
                {dayItems.slice(0, 3).map((e) => (
                  <button key={e.id} type="button" onClick={() => onSelect(e)} className="flex w-full items-center gap-1 rounded bg-surface-2 px-1 py-0.5 text-left text-[10px] hover:bg-strong/20">
                    <StatusDot tone={evidenceStatusMeta(e.status).dot} />
                    <span className="truncate text-secondary">{e.code}</span>
                  </button>
                ))}
                {dayItems.length > 3 && <p className="px-1 text-[10px] text-tertiary">+{dayItems.length - 3} more</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
