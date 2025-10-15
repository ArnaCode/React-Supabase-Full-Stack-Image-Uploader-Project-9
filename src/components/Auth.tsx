import { useState } from "react";
import { supabase } from "../supabase/supabase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    if (isLogin) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      console.log("Logged in:", data.user);
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      console.log("Signed up:", data.user);
      alert("Check your email for verification!");
    }

    setLoading(false);
  }

  function handleToggle() {
    setIsLogin(!isLogin);
    setEmail("");
    setPassword("");
  }

  return (
    <div className="bg-zinc-900 flex items-center justify-center p-4">
      <div className="bg-zinc-800 p-8 rounded-lg w-full max-w-md mt-12">
        <h2 className="text-2xl font-bold text-yellow-500 mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="bg-yellow-500 px-4 py-2 rounded-sm outline-none text-zinc-900 placeholder-zinc-700"
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            minLength={6}
            className="bg-yellow-500 px-4 py-2 rounded-sm outline-none text-zinc-900 placeholder-zinc-700"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-500 text-zinc-900 font-bold py-2 rounded-sm hover:bg-yellow-600 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Loading..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <p className="text-yellow-500 text-center mt-4">
          {isLogin ? "Don't have an account yet?" : "Already have an account?"}{" "}
          <button
            onClick={handleToggle}
            className="underline hover:text-yellow-400 cursor-pointer"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
