"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Plus,
  LogOut,
  Menu,
  X,
  Bell,
  UserRound,
  ChevronRight,
  Eye,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/app/lib/auth-client";
import ThemeSwitcher from "@/app/components/ThemeSwitcher";

const navItems = [
  {
    title: "Overview",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "All Products",
    href: "/admin/dashboard/products",
    icon: Package,
  },
  {
    title: "Add Product",
    href: "/admin/dashboard/products/add",
    icon: Plus,
  },
];

export default function AdminShell({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isActive = (href: string) => pathname === href;

  // Close the mobile sidebar whenever the route changes.
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setSidebarOpen(false);
  }

  // Close the mobile sidebar if the viewport grows into the desktop layout.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setSidebarOpen(false);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Close on Escape and prevent the page behind the overlay from scrolling.
  useEffect(() => {
    if (!sidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sidebarOpen]);

  // Logout Handler
  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Logout failed");
      }

      toast.success("Successfully logged out!", {
        description: "See you again soon.",
        duration: 2500,
      });

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--admin-bg)] text-[var(--admin-text)]">
      {/* Mobile Overlay */}
      <div
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        aria-label="Dashboard navigation"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col overflow-y-auto overscroll-contain border-r border-[var(--admin-border)] bg-[var(--admin-surface)] shadow-2xl shadow-black/40 transition-transform duration-300 lg:translate-x-0 lg:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-[var(--admin-border)] px-6">
          <Link href="/" className="text-2xl font-black tracking-tight">
            MCW <span className="text-violet-500">VAULT</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-[var(--admin-text-3)] hover:text-[var(--admin-text)] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={23} />
          </button>
        </div>

        {/* Admin Profile */}
        <div className="mx-4 mt-6 flex shrink-0 items-center gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-hover)] p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
            <UserRound size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold">Administrator</h3>
            <p className="mt-1 truncate text-xs text-[var(--admin-accent)]">
              Super Admin
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-8">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[var(--admin-text-4)]">
            Dashboard Menu
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-900/20"
                      : "text-[var(--admin-text-3)] hover:bg-[var(--admin-hover)] hover:text-[var(--admin-text)]"
                  }`}
                >
                  <Icon size={19} />

                  {item.title}

                  {active && (
                    <ChevronRight className="ml-auto" size={16} />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="shrink-0 border-t border-[var(--admin-border)] p-4">
          <Link
            href="/"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[var(--admin-text-3)] transition hover:bg-[var(--admin-hover)] hover:text-[var(--admin-text)]"
          >
            <Eye size={18} />
            View Website
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[var(--admin-danger)] transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <LogOut size={18} />
            )}

            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen min-w-0 lg:ml-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-[var(--admin-border)] bg-[var(--admin-topbar)] px-4 backdrop-blur-xl sm:px-7">
          <div className="flex min-w-0 items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 rounded-lg border border-[var(--admin-border)] p-2 text-[var(--admin-text-2)] transition hover:bg-[var(--admin-hover)] lg:hidden"
              aria-label="Open sidebar"
              aria-expanded={sidebarOpen}
            >
              <Menu size={21} />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[var(--admin-text-4)]">
                Dashboard
                <ChevronRight size={13} className="shrink-0" />
                <span className="truncate text-[var(--admin-accent)]">
                  {title}
                </span>
              </div>

              <h1 className="mt-1 truncate text-lg font-bold text-[var(--admin-text)]">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <ThemeSwitcher />

            <button
              className="relative rounded-xl border border-[var(--admin-border)] p-2.5 text-[var(--admin-text-3)] transition hover:bg-[var(--admin-hover)] hover:text-[var(--admin-text)]"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500" />
            </button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
              <UserRound size={20} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-7">
          {children}

          <footer className="mt-12 border-t border-[var(--admin-border)] pt-6 text-center text-xs text-[var(--admin-text-4)]">
            © 2026 MCW Vault. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}