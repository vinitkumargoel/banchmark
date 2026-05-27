import { Badge } from "../ui";

interface FrameworkChipsProps {
  values: string[];
}

export function FrameworkChips({ values }: FrameworkChipsProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {values.map((value) => (
        <Badge key={value} tone="default">
          {value.toUpperCase()}
        </Badge>
      ))}
    </div>
  );
}
