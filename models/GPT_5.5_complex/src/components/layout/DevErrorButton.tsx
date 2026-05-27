import { useState } from "react";

export function DevErrorButton() {
  const [throwNow, setThrowNow] = useState(false);
  if (throwNow) throw new Error("Dev-only route error boundary check");
  if (!import.meta.env.DEV) return null;
  return (
    <button type="button" className="sr-only" onClick={() => setThrowNow(true)}>
      Throw route test error
    </button>
  );
}
