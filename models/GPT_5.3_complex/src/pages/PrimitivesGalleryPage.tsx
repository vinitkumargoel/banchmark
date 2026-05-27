import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Combobox,
  Input,
  KbdHint,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Textarea
} from "../components/ui";

export function PrimitivesGalleryPage() {
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(false);
  const [tab, setTab] = useState("one");
  const [combo, setCombo] = useState("1");
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Primitives Gallery</h1>
      <Card className="space-y-2">
        <div className="flex items-center gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Badge tone="success">Badge</Badge>
          <Avatar name="Amina Diallo" />
          <KbdHint keys="⌘K" />
        </div>
        <Input placeholder="Input" />
        <Textarea placeholder="Textarea" />
        <Select><option>Option</option></Select>
        <Combobox value={combo} onSelect={setCombo} options={[{ id: "1", label: "One" }, { id: "2", label: "Two" }]} />
        <Checkbox checked={checked} onChange={setChecked} label="Checkbox" />
        <Switch checked={switchOn} onChange={setSwitchOn} label="Switch" />
        <RadioGroup value="a" onChange={() => undefined} options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} />
        <Tabs value={tab} onChange={setTab} tabs={[{ key: "one", label: "One" }, { key: "two", label: "Two" }]} />
        <Progress value={65} />
      </Card>
    </div>
  );
}
