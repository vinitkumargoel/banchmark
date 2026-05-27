import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, Input } from "../../components/ui";
import { useEntitiesStore, useUiStore } from "../../stores";

export function ControlNewModal() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [ownerId, setOwnerId] = useState("PER-001");
  const createControl = useEntitiesStore((state) => state.createControl);
  return (
    <Dialog open title="Create control" onClose={() => navigate("/app/controls")}>
      <div className="space-y-3">
        <label className="block text-sm">
          Name
          <Input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="block text-sm">
          Owner id
          <Input value={ownerId} onChange={(event) => setOwnerId(event.target.value)} />
        </label>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate("/app/controls")}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              createControl({ name, ownerId }, "PER-001");
              useUiStore.getState().addToast({
                title: "Control created",
                message: `${name} is now in the control library.`,
                variant: "success"
              });
              navigate("/app/controls");
            }}
          >
            Create
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
