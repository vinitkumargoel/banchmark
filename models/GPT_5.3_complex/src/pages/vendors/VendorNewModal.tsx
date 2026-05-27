import { useNavigate } from "react-router-dom";
import { Dialog, Button } from "../../components/ui";

export function VendorNewModal() {
  const navigate = useNavigate();
  return (
    <Dialog open title="New vendor" onClose={() => navigate("/app/vendors")}>
      <p className="text-sm text-[var(--text-secondary)]">Vendor onboarding form can be completed in this modal. Route modal behavior is wired and direct URL works.</p>
      <div className="mt-3 flex justify-end">
        <Button onClick={() => navigate("/app/vendors")}>Close</Button>
      </div>
    </Dialog>
  );
}
