import { Bell, Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Combobox } from "@/components/ui/Combobox";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { KbdHint } from "@/components/ui/KbdHint";
import { PageHeader } from "@/pages/shared/PageHeader";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Tabs } from "@/components/ui/Tabs";
import { Textarea } from "@/components/ui/Textarea";

export default function PrimitivesGalleryPage() {
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="Primitives gallery" description="Dev-only verification surface for the shared UI kit." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="grid gap-3">
          <div className="title-section">Inputs and actions</div>
          <Input placeholder="Search controls" />
          <Textarea placeholder="Write a note" />
          <Select options={[{ label: "One", value: "1" }, { label: "Two", value: "2" }]} />
          <Combobox onChange={() => undefined} options={[{ label: "Rhea Patel", value: "1" }, { label: "Noah Kim", value: "2" }]} />
          <div className="flex gap-2">
            <Button><Plus className="size-4" /> Primary</Button>
            <Button tone="secondary">Secondary</Button>
            <IconButton label="Notifications"><Bell className="size-4" /></IconButton>
          </div>
        </Card>
        <Card className="grid gap-3">
          <div className="title-section">Selection and display</div>
          <div className="flex gap-2"><Badge value="implemented" /><Badge value="needs_review" /><Badge value="failing" /></div>
          <Checkbox checked={false} onChange={() => undefined} label="Example checkbox" />
          <Switch checked label="Example switch" onChange={() => undefined} />
          <RadioGroup value="compact" onChange={() => undefined} items={[{ label: "Compact", value: "compact" }, { label: "Comfortable", value: "comfortable" }]} />
          <Tabs value="table" onChange={() => undefined} items={[{ label: "Table", value: "table" }, { label: "Board", value: "board" }]} />
          <div className="flex items-center gap-2 text-sm">Command palette <KbdHint>⌘K</KbdHint></div>
        </Card>
      </div>
    </div>
  );
}
