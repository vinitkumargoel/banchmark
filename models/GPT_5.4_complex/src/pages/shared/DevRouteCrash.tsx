import { useState } from "react";

export function DevRouteCrash() {
  const [throwError, setThrowError] = useState(false);
  if (throwError) {
    throw new Error("Dev test error");
  }
  return (
    <button
      type="button"
      className="sr-only"
      onClick={() => setThrowError(true)}
      aria-label="Trigger route error"
    >
      Trigger route error
    </button>
  );
}
