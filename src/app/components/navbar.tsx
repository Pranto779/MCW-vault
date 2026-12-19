"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { toast } from "sonner";
import { authClient, useSession } from "@/app/lib/auth-client";

import {
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  Send,
  LockKeyhole,
  Users,
  BriefcaseBusiness,
  Camera,
  Globe,
  ArrowUpRight,
  Layers3,
  Mail,
  MessageCircle,
  Sparkles,
  Megaphone,
  Zap,
  UserRound,
  LayoutDashboard,
  LogOut,
  Loader2,
} from "lucide-react";

const categories = [
  {
    name: "Email Accounts",
    href: "/category/email",
    icon: Mail,
    description: "Explore all email categories",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    name: "Business Manager",
    href: "/category/bm",
    icon: BriefcaseBusiness,
    description: "Explore all BM categories",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    name: "Facebook Accounts",
    href: "/category/facebook",
    icon: Users,
    description: "Explore all Facebook categories",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    name: "Instagram Accounts",
    href: "/category/instagram",
    icon: Camera,
    description: "Explore all Instagram categories",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

const announcements = [
  "Welcome to MCW Vault — Your Trusted Digital Marketplace!",
  "Explore our latest digital products and collections.",
  "Need help? Contact our support team anytime.",
  "Discover a smooth and convenient shopping experience.",
];

export default function Navbar() {
  const router = useRouter();

  // Better Auth Session
  const { data: session, isPending } = useSession();

  // Navbar States
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const [adminDropdownOpen, setAdminDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Refs
  const dropdownRef = useRef<HTMLDivElement>(null);
  const adminRef = useRef<HTMLDivElement>(null);

  // Support Links
  const telegramSupport = "https://t.me/mahde3k39";
  const whatsappSupport = "";

  // Admin Role Check
  const isAdmin = session?.user?.role === "admin";

  // Close Dropdown Outside Click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setCategoryOpen(false);
      }

      if (
        adminRef.current &&
        !adminRef.current.contains(target)
      ) {
        setAdminDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCategoryOpen(false);
        setAdminDropdownOpen(false);
        setMobileOpen(false);
        setMobileCategoryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close Mobile Menu
  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileCategoryOpen(false);
    setAdminDropdownOpen(false);
  };

  // Logout Handler
  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Logout failed");
      }

      setAdminDropdownOpen(false);
      setMobileOpen(false);

      toast.success("Logged out successfully!", {
        description: "You have been logged out of your account.",
        duration: 2500,
      });

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#090b13]/95 backdrop-blur-xl">

      {/* TOP ACCENT LINE */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      {/* ================= NAVBAR ================= */}

      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* LOGO */}

        <Link
          href="/"
          onClick={closeMobileMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-600 to-indigo-700 shadow-lg shadow-violet-600/20 transition-transform duration-300 group-hover:scale-105">
            <ShieldCheck
              size={25}
              strokeWidth={2}
              className="text-white"
            />

            <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
          </div>

          <div className="flex flex-col">
            <span className="text-[21px] font-black tracking-tight text-white">
              MCW<span className="ml-1 text-violet-400">Vault</span>
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Digital Marketplace
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-8 lg:flex">

          <Link
            href="/"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Home
          </Link>

          {/* CATEGORY DROPDOWN */}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCategoryOpen(!categoryOpen)}
              aria-expanded={categoryOpen}
              aria-haspopup="true"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                categoryOpen
                  ? "text-violet-400"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Layers3 size={17} />
              Categories

              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  categoryOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {categoryOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-6 w-[390px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#111320] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.6)]">

                <div className="border-b border-white/[0.07] px-3 pb-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Browse Categories
                    </span>

                    <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-2 py-1 text-[10px] font-semibold text-violet-400">
                      {categories.length} Categories
                    </span>
                  </div>
                </div>

                <div className="mt-2 grid gap-1">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={() => setCategoryOpen(false)}
                        className="group/item flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-white/[0.06]"
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${category.bg}`}
                        >
                          <Icon size={19} className={category.color} />
                        </div>

                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-100 transition-colors group-hover/item:text-violet-300">
                            {category.name}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            {category.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="text-slate-600 transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-violet-400"
                        />
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/categories"
                  onClick={() => setCategoryOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-violet-500/20 bg-violet-500/10 py-3 text-xs font-bold text-violet-300 transition-colors hover:bg-violet-500/20"
                >
                  <Globe size={15} />
                  Explore All Categories
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/allproducts"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            All Products
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            About Us
          </Link>
        </div>

        {/* DESKTOP RIGHT SECTION */}

        <div className="hidden items-center gap-3 lg:flex">

          {/* TELEGRAM */}

          <a
            href={telegramSupport}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/[0.07] px-3 py-2.5 transition-all duration-300 hover:border-sky-500/40 hover:bg-sky-500/10"
          >
            <Send size={18} className="text-sky-400" />

            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">
                Telegram
              </span>

              <span className="text-[10px] text-slate-400">
                Support
              </span>
            </div>

            <ArrowUpRight size={14} className="text-sky-400" />
          </a>

          {/* WHATSAPP */}

          <a
            href={
              whatsappSupport
                ? `https://wa.me/${whatsappSupport}`
                : undefined
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Support"
            className="group flex items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/[0.07] px-3 py-2.5 transition-all duration-300 hover:border-green-500/40 hover:bg-green-500/10"
          >
            <MessageCircle size={19} className="text-green-400" />

            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">
                WhatsApp
              </span>

              <span className="text-[10px] text-slate-400">
                Support
              </span>
            </div>

            <ArrowUpRight size={14} className="text-green-400" />
          </a>

          <div className="h-8 w-px bg-white/10" />

          {/* ADMIN ACCOUNT */}

          {isPending ? (
            <div className="h-11 w-28 animate-pulse rounded-xl bg-white/5" />
          ) : isAdmin ? (

            <div ref={adminRef} className="relative">

              <button
                type="button"
                onClick={() =>
                  setAdminDropdownOpen(!adminDropdownOpen)
                }
                aria-expanded={adminDropdownOpen}
                className="flex items-center gap-3 rounded-xl border border-violet-500/20 bg-violet-500/10 px-3 py-2 transition hover:bg-violet-500/15"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600">
                  <UserRound size={19} className="text-white" />
                </div>

                <div className="max-w-[110px] text-left">
                  <p className="truncate text-sm font-bold text-white">
                    {session?.user?.name}
                  </p>

                  <span className="text-[9px] font-black uppercase tracking-widest text-violet-400">
                    Admin
                  </span>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-violet-300 transition-transform ${
                    adminDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* ADMIN DROPDOWN */}

              {adminDropdownOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#111320] p-2 shadow-2xl">

                  <div className="border-b border-white/10 px-3 py-3">
                    <p className="truncate text-sm font-bold text-white">
                      {session?.user?.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Administrator Account
                    </p>
                  </div>

                  <Link
                    href="/admin/dashboard"
                    onClick={() => setAdminDropdownOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 transition hover:bg-violet-500/10 hover:text-violet-300"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loggingOut ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <LogOut size={18} />
                    )}

                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>

          ) : (
            <Link
              href="/admin/login"
              className="group flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all duration-300 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-600/30"
            >
              <LockKeyhole size={16} />
              Admin Login

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>

        {/* MOBILE RIGHT SECTION */}

        <div className="flex items-center gap-2 lg:hidden">

          <a
            href={telegramSupport}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram Support"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-400"
          >
            <Send size={19} />
          </a>

          <a
            href={
              whatsappSupport
                ? `https://wa.me/${whatsappSupport}`
                : undefined
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Support"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400"
          >
            <MessageCircle size={19} />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ================= ANNOUNCEMENT MARQUEE ================= */}

      <div className="relative flex h-10 w-full items-center overflow-hidden border-t border-white/[0.06] bg-gradient-to-r from-violet-950 via-[#17102e] to-indigo-950">

        {/* LEFT BADGE */}

        <div className="relative z-20 flex h-full shrink-0 items-center gap-2 border-r border-white/10 bg-gradient-to-r from-violet-600 to-indigo-600 px-3 sm:px-5">
          <Megaphone size={15} className="text-white" />

          <span className="text-[10px] font-black uppercase tracking-wider text-white sm:text-xs">
            Announcement
          </span>
        </div>

        {/* MARQUEE AREA */}

        <div className="marquee-wrapper flex flex-1 items-center overflow-hidden">
          <div className="marquee-track flex w-max items-center">

            {[...announcements, ...announcements].map(
              (message, index) => (
                <div
                  key={index}
                  className="flex shrink-0 items-center gap-3 px-6 sm:px-10"
                >
                  <Sparkles
                    size={13}
                    className="shrink-0 text-violet-400"
                  />

                  <span className="whitespace-nowrap text-[10px] font-medium text-slate-200 sm:text-xs">
                    {message}
                  </span>

                  <Zap
                    size={13}
                    className="shrink-0 text-yellow-400"
                  />
                </div>
              )
            )}

          </div>
        </div>

        {/* RIGHT GLOW */}

        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-indigo-950 to-transparent sm:w-16" />
      </div>

      {/* ================= MOBILE NAVIGATION ================= */}

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-118px)] overflow-y-auto border-t border-white/10 bg-[#0d0f19] px-4 pb-6 pt-4 lg:hidden">

          <div className="flex flex-col gap-1">

            <Link
              href="/"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Home
            </Link>

            {/* MOBILE CATEGORIES */}

            <div className="mt-2">
              <button
                type="button"
                onClick={() =>
                  setMobileCategoryOpen(!mobileCategoryOpen)
                }
                aria-expanded={mobileCategoryOpen}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5"
              >
                <span className="flex items-center gap-2">
                  <Layers3 size={18} className="text-violet-400" />
                  Categories
                </span>

                <ChevronDown
                  size={17}
                  className={`transition-transform duration-300 ${
                    mobileCategoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileCategoryOpen && (
                <div className="mt-2 grid grid-cols-2 gap-2 px-1">

                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={closeMobileMenu}
                        className="flex min-h-[90px] flex-col justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 transition-colors hover:border-violet-500/30 hover:bg-violet-500/10"
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${category.bg}`}
                        >
                          <Icon
                            size={17}
                            className={category.color}
                          />
                        </div>

                        <span className="text-xs font-semibold text-slate-200">
                          {category.name}
                        </span>
                      </Link>
                    );
                  })}

                  <Link
                    href="/categories"
                    onClick={closeMobileMenu}
                    className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-violet-500/20 bg-violet-500/10 py-3 text-xs font-bold text-violet-300"
                  >
                    <Globe size={15} />
                    Explore All Categories
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              )}
            </div>

            <div className="my-3 h-px bg-white/10" />

            <Link
              href="/allproducts"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              All Products
            </Link>

            <Link
              href="/about"
              onClick={closeMobileMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              About Us
            </Link>

            {/* MOBILE TELEGRAM */}

            <a
              href={telegramSupport}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-3 flex items-center justify-center gap-3 rounded-xl border border-sky-500/20 bg-sky-500/10 py-3.5 text-sm font-semibold text-sky-400"
            >
              <Send size={18} />
              Telegram Support
              <ArrowUpRight size={16} />
            </a>

            {/* MOBILE WHATSAPP */}

            <a
              href={
                whatsappSupport
                  ? `https://wa.me/${whatsappSupport}`
                  : undefined
              }
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-2 flex items-center justify-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 py-3.5 text-sm font-semibold text-green-400"
            >
              <MessageCircle size={18} />
              WhatsApp Support
              <ArrowUpRight size={16} />
            </a>

            {/* MOBILE ADMIN ACCOUNT */}

            {isPending ? (
              <div className="mt-3 h-20 animate-pulse rounded-xl bg-white/5" />
            ) : isAdmin ? (

              <div className="mt-3 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-3">

                <div className="flex items-center gap-3 px-2 py-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600">
                    <UserRound size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">
                      {session?.user?.name}
                    </p>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
                      Admin
                    </span>
                  </div>
                </div>

                <Link
                  href="/admin/dashboard"
                  onClick={closeMobileMenu}
                  className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-200 transition hover:bg-violet-500/10"
                >
                  <LayoutDashboard
                    size={18}
                    className="text-violet-400"
                  />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  {loggingOut ? (
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                  ) : (
                    <LogOut size={18} />
                  )}

                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>

            ) : (
              <Link
                href="/admin/login"
                onClick={closeMobileMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white"
              >
                <LockKeyhole size={17} />
                Admin Login
              </Link>
            )}

          </div>
        </div>
      )}

      {/* ================= MARQUEE ANIMATION ================= */}

      <style jsx>{`
        .marquee-track {
          animation: marquee 35s linear infinite;
        }

        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </header>
  );
}