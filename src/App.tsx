import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layouts/Layout";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import { GalleryProvider } from "./context/GalleryContext";
import { useEffect, useState } from "react";
import { supabase } from "./supabase/supabase";
import type { User } from "@supabase/supabase-js";
import Auth from "./components/Auth";

function Footer() {
  return (
    <footer className="bg-zinc-900 text-yellow-500 border-t border-zinc-800 p-4 text-center flex items-center justify-center gap-12">
      <p className="font-black text-lg">SnapNest</p>
      <p className="text-sm">© {new Date().getFullYear()} ArnaCode</p>
    </footer>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Step 1; Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Step 2: Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
        <p className="text-yellow-500 text-xl">Loading ...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-900 flex flex-col">
        <div className="flex-grow">
          <Auth />
        </div>
        <Footer />
      </div>
    );
  }

  const routes = [
    {
      path: "/",
      element: <Layout user={user} />,
      errorElement: <NotFoundPage />,
      children: [
        {
          index: true,
          element: <GalleryPage />,
        },
      ],
    },
  ];

  const router = createBrowserRouter(routes);

  return (
    <GalleryProvider>
      <RouterProvider router={router} />;
      <Footer />
    </GalleryProvider>
  );
}
