import { Outlet } from "react-router-dom";
import Navigation from "../components/Navigation";
import type { LayoutProps } from "../types";

export default function Layout({ user }: LayoutProps) {
  return (
    <>
      <Navigation user={user} />
      <main className="p-4 sm:p-6 bg-zinc-900 text-yellow-500">
        <Outlet />
      </main>
    </>
  );
}
