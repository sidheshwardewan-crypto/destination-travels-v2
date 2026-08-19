"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMessage("Incorrect email or password.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071329] px-5 py-20">
      {/* Background */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-amber-400/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sky-400/10 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto inline-flex overflow-hidden rounded-2xl bg-white p-2 shadow-2xl">
            <img
              src="/images/destination-travels-logo.png"
              alt="Destination Travels"
              className="h-20 w-auto object-contain"
            />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
            Destination Travels
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Sign in to manage enquiries and website content.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8"
        >
          <div>
            <label
              htmlFor="admin-email"
              className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400"
            >
              Email address
            </label>

            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              placeholder="admin@example.com"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/60 focus:bg-white/[0.1] focus:ring-4 focus:ring-amber-400/10"
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="admin-password"
              className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400"
            >
              Password
            </label>

            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/60 focus:bg-white/[0.1] focus:ring-4 focus:ring-amber-400/10"
            />
          </div>

          {errorMessage && (
            <div className="mt-5 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-300">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-4 font-bold text-[#071329] shadow-[0_16px_40px_rgba(251,191,36,0.24)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(251,191,36,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>

          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            This area is restricted to authorised Destination Travels staff.
          </p>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600">
          destinationtravelshp.com
        </p>
      </div>
    </main>
  );
}