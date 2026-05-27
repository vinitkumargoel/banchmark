// file: src/pages/NotFound.tsx
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-surface-2 text-tertiary">
        <Compass className="size-6" aria-hidden />
      </span>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-primary">Page not found</h1>
        <p className="max-w-sm text-[13px] text-secondary">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
      </div>
      <Link to="/app" className={buttonStyles("primary", "md")}>
        Back to overview
      </Link>
    </div>
  );
}
