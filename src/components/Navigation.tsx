import { LogOut, UserIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { LayoutProps } from "../types";
import { supabase } from "../supabase/supabase";
import { useGallery } from "../context/GalleryContext";

export default function Navigation({ user }: LayoutProps) {
  const { state, dispatch } = useGallery();

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error loggin out:", error);
    }
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch({ type: "SET_SEARCH_QUERY", payload: e.target.value });
  }

  return (
    <nav className="p-4 sm:p-6 bg-zinc-900 text-yellow-500 border-b flex gap-4 flex-col md:flex-row md:justify-between">
      <Link to="/" className="font-black text-xl">
        SnapNest
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <form className="flex gap-2">
          <input
            type="search"
            placeholder="Search"
            className="bg-yellow-500 px-4 py-1 rounded-sm outline-none text-zinc-900"
            onChange={handleSearch}
            value={state.searchQuery}
          />
        </form>

        <div className="flex gap-2 items-center flex-wrap">
          <div className="flex items-center gap-2 border px-3 py-1 rounded-sm">
            <UserIcon size={16} />
            <span>{user.email}</span>
          </div>

          <button
            onClick={handleLogout}
            title="Logout"
            className="border px-4 py-1 rounded-sm hover:bg-yellow-500 hover:text-zinc-900 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
