import { AppProviders } from "@/components/layout/AppProviders";
import { AppRouter } from "@/components/layout/AppRouter";

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
