"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ShieldCheck,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  ShieldAlert,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";
import { authClient, signIn } from "@/app/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      if (!data?.user) {
        toast.error("Authentication failed. Please try again.");
        return;
      }

      if (data.user.role !== "admin") {
        await authClient.signOut();
        toast.error("Access denied! Admin permission required.");
        return;
      }

      toast.success("Admin login successful!");

      router.replace("/admin/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Admin login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--admin-bg)] px-4 py-12 text-[var(--admin-text)]">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-block text-3xl font-black tracking-tight"
          >
            MCW <span className="text-violet-500">VAULT</span>
          </Link>

          <div className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-[var(--admin-accent)] shadow-lg shadow-violet-900/20">
            <ShieldCheck size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-black sm:text-3xl">
            Admin Login
          </h1>

          <p className="mt-2 text-sm text-[var(--admin-text-3)]">
            Sign in to access your administration panel.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

          <div className="mb-7">
            <h2 className="text-lg font-bold">
              Welcome Back!
            </h2>

            <p className="mt-1 text-sm text-[var(--admin-text-4)]">
              Enter your admin credentials below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--admin-text-2)]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--admin-text-4)]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@example.com"
                  required
                  autoComplete="username"
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] py-3.5 pl-12 pr-4 text-sm text-[var(--admin-text)] outline-none transition placeholder:text-[var(--admin-placeholder)] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--admin-text-2)]">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--admin-text-4)]"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] py-3.5 pl-12 pr-12 text-sm text-[var(--admin-text)] outline-none transition placeholder:text-[var(--admin-placeholder)] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--admin-text-4)] transition hover:text-[var(--admin-text)]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-900/20 transition hover:scale-[1.01] hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

          {/* Security Notice */}
          <div className="mt-7 flex gap-3 rounded-xl border border-amber-500/10 bg-amber-500/[0.05] p-4">
            <ShieldAlert
              size={20}
              className="shrink-0 text-amber-400"
            />

            <p className="text-xs leading-6 text-[var(--admin-text-3)]">
              <span className="font-semibold text-amber-400">
                Restricted Access:
              </span>{" "}
              This login portal is exclusively for authorized MCW Vault administrators.
            </p>
          </div>
        </div>

        {/* Back Home */}
        <div className="mt-7 text-center">
          <Link
            href="/"
            className="text-sm text-[var(--admin-text-4)] transition hover:text-[var(--admin-accent)]"
          >
            ← Back to Home
          </Link>

          <p className="mt-5 text-xs text-[var(--admin-placeholder)]">
            © 2026 MCW Vault. All rights reserved.
          </p>
        </div>

      </div>
    </main>
  );
}