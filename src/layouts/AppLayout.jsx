import { Outlet } from "react-router";
import AppFooter from "./AppFooter";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <AppHeader />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
