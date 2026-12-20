"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  Menu,
  X,
  ChevronDown,
  Home,
  ShoppingBag,
  Info,
  Send,
  LayoutDashboard,
  LogOut,
  User,
  Mail,
  BriefcaseBusiness,
  Users,
  Camera,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { authClient, useSession } from "@/app/lib/auth-client";
import { toast } from "sonner";
import ThemeSwitcher from "@/app/components/ThemeSwitcher";

const categories = [
  {
    name: "Email Accounts",
    value: "Email",
    icon: Mail,
    color: "text-sky-400",
  },
  {
    name: "Business Manager",
    value: "Business Manager",
    icon: BriefcaseBusiness,
    color: "text-violet-400",
  },
  {
    name: "Facebook Accounts",
    value: "Facebook",
    icon: Users,
    color: "text-blue-400",
  },
  {
    name: "Instagram Accounts",
    value: "Instagram",
    icon: Camera,
    color: "text-pink-400",
  },
];

const whatsappUrl = "https://wa.me/8801349679254";

export default function Navbar() {
  const pathname = usePathname();

  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const categoryRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const isAdmin = session?.user?.role === "admin";

  const getCategoryUrl = (category: string) => {
    return "/allproducts?category=" + encodeURIComponent(category);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (categoryRef.current && !categoryRef.current.contains(target)) {
        setCategoryOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCategoryOpen(false);
        setMobileCategoryOpen(false);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await authClient.signOut();

      toast.success("Logged out successfully!");

      setProfileOpen(false);
      setMobileOpen(false);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Logout failed!");
    }
  };

  const navClass = (path: string) => {
    const active = pathname === path;

    return `flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
      active
        ? "bg-violet-500/10 text-[var(--site-accent)]"
        : "text-[var(--site-text-3)] hover:bg-[var(--site-hover)] hover:text-[var(--site-text)]"
    }`;
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileCategoryOpen(false);
  };

  // Compact Mobile Navigation
  const mobileNavClass = (path: string) => {
    const active = pathname === path;

    return `relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0 rounded-lg px-1 py-0.5 text-[8px] font-bold leading-tight transition-all duration-200 ${
      active
        ? "bg-violet-500/10 text-[var(--site-accent)]"
        : "text-[var(--site-text-3)] hover:bg-[var(--site-hover)] hover:text-[var(--site-text)]"
    }`;
  };

  return (
    <>
      {/* Main Navbar */}
      <header className="sticky top-0 z-50 border-b border-[var(--site-border)] bg-[var(--site-topbar)]/95 shadow-lg shadow-black/[0.03] backdrop-blur-2xl">
        <nav className="mx-auto max-w-7xl px-3 sm:px-5 xl:px-6">
          <div className="flex h-[54px] items-center justify-between gap-2 sm:h-[76px] sm:gap-3">
            {/* Logo */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2 sm:gap-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-lg font-black text-white shadow-lg shadow-violet-500/25 transition duration-300 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-2xl sm:text-xl">
                M
              </div>

              <div className="shrink-0">
                <h1 className="whitespace-nowrap text-base font-black tracking-tight text-[var(--site-text)] sm:text-xl">
                  MCW <span className="text-[var(--site-accent)]">Vault</span>
                </h1>

                <p className="whitespace-nowrap text-[7px] font-semibold tracking-[2px] text-[var(--site-text-4)] sm:text-[9px] sm:tracking-[2.5px]">
                  DIGITAL MARKETPLACE
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden shrink-0 items-center gap-1 xl:flex">
              <Link href="/" className={navClass("/")}>
                <Home size={16} />
                Home
              </Link>

              {/* Desktop Categories */}
              <div className="relative shrink-0" ref={categoryRef}>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryOpen((prev) => !prev);
                    setProfileOpen(false);
                  }}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-sm font-semibold transition-all ${
                    categoryOpen || pathname === "/allproducts"
                      ? "bg-violet-500/10 text-[var(--site-accent)]"
                      : "text-[var(--site-text-3)] hover:bg-[var(--site-hover)] hover:text-[var(--site-text)]"
                  }`}
                >
                  <ShoppingBag size={16} />
                  Categories

                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {categoryOpen && (
                  <div className="absolute left-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface-2)] p-2 shadow-2xl shadow-black/20">
                    <p className="px-3 py-3 text-[10px] font-bold uppercase tracking-[2px] text-[var(--site-text-5)]">
                      Browse Categories
                    </p>

                    {categories.map((category) => {
                      const Icon = category.icon;

                      return (
                        <Link
                          key={category.value}
                          href={getCategoryUrl(category.value)}
                          onClick={() => setCategoryOpen(false)}
                          className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[var(--site-text-3)] transition hover:bg-violet-500/10 hover:text-[var(--site-text)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--site-hover)]">
                            <Icon size={18} className={category.color} />
                          </div>

                          <span className="whitespace-nowrap">
                            {category.name}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className="ml-auto opacity-0 transition group-hover:opacity-100"
                          />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link href="/allproducts" className={navClass("/allproducts")}>
                <ShoppingBag size={16} />
                All Products
              </Link>

              <Link href="/about" className={navClass("/about")}>
                <Info size={16} />
                About Us
              </Link>
            </div>

            {/* Desktop Right Side */}
            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              {/* Theme */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--site-border)] bg-[var(--site-hover)] transition hover:border-violet-500/50">
                <ThemeSwitcher />
              </div>

              {/* Telegram */}
              <a
                href="https://t.me/mahde3k39"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => toast.success("Opening Telegram...")}
                className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-2.5 py-2 text-xs font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-violet-600/30"
              >
                <Send size={14} />
                Telegram
                <ArrowUpRight size={12} />
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => toast.success("Opening WhatsApp...")}
                className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-2.5 py-2 text-xs font-bold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-0.5 hover:shadow-green-600/30"
              >
                <MessageCircle size={14} />
                WhatsApp
                <ArrowUpRight size={12} />
              </a>

              {/* Admin Profile */}
              {!isPending &&
                (isAdmin ? (
                  <div className="relative shrink-0" ref={profileRef}>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen((prev) => !prev);
                        setCategoryOpen(false);
                      }}
                      className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--site-border)] bg-[var(--site-hover)] px-2 py-2 text-[var(--site-text)] transition hover:border-violet-500/50"
                    >
                      <User size={15} />

                      <span className="max-w-16 truncate text-xs font-semibold">
                        {session?.user?.name || "Admin"}
                      </span>

                      <span className="rounded-md bg-green-500/15 px-1.5 py-1 text-[8px] font-bold text-green-500">
                        ADMIN
                      </span>

                      <ChevronDown
                        size={12}
                        className={`transition ${
                          profileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {profileOpen && (
                      <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface-2)] p-2 shadow-2xl">
                        <div className="border-b border-[var(--site-border)] px-3 py-3">
                          <p className="text-xs font-bold text-[var(--site-text)]">
                            {session?.user?.name || "Admin"}
                          </p>

                          <p className="mt-1 text-[10px] text-green-500">
                            Administrator
                          </p>
                        </div>

                        <Link
                          href="/admin/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[var(--site-text-3)] transition hover:bg-violet-500/10 hover:text-[var(--site-text)]"
                        >
                          <LayoutDashboard size={17} />
                          Dashboard
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-500/10"
                        >
                          <LogOut size={17} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/admin/login"
                    className="shrink-0 whitespace-nowrap rounded-xl border border-[var(--site-border)] px-2.5 py-2 text-xs font-bold text-[var(--site-text-3)] transition hover:border-violet-500 hover:text-[var(--site-text)]"
                  >
                    Admin Login
                  </Link>
                ))}
            </div>

            {/* Mobile / Tablet Right Side */}
            <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--site-border)] bg-[var(--site-hover)] sm:h-10 sm:w-10">
                <ThemeSwitcher />
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--site-border)] bg-[var(--site-hover)] text-[var(--site-text)] transition hover:border-violet-500/50 sm:h-10 sm:w-10"
                aria-label="Toggle navigation"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="border-t border-[var(--site-border)] py-4 xl:hidden">
              <a
                href="https://t.me/mahde3k39"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  closeMobileMenu();
                  toast.success("Opening Telegram...");
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20"
              >
                <Send size={17} />
                Telegram Support
                <ArrowUpRight size={15} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  closeMobileMenu();
                  toast.success("Opening WhatsApp...");
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/20"
              >
                <MessageCircle size={17} />
                WhatsApp Support
                <ArrowUpRight size={15} />
              </a>

              {!isPending &&
                (isAdmin ? (
                  <>
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/5 px-4 py-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
                        <User size={18} />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-[var(--site-text)]">
                          {session?.user?.name || "Admin"}
                        </p>

                        <p className="text-[10px] font-semibold text-green-500">
                          ADMINISTRATOR
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/admin/dashboard"
                      onClick={closeMobileMenu}
                      className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[var(--site-text-3)] transition hover:bg-[var(--site-hover)]"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/admin/login"
                    onClick={closeMobileMenu}
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[var(--site-border)] px-4 py-3 text-sm font-bold text-[var(--site-text)] transition hover:border-violet-500"
                  >
                    <User size={17} />
                    Admin Login
                  </Link>
                ))}
            </div>
          )}
        </nav>
      </header>

      {/* Sticky Compact Mobile Navigation */}
      <div className="sticky top-[54px] z-40 border-b border-[var(--site-border)] bg-[var(--site-topbar)]/95 shadow-sm backdrop-blur-xl sm:top-[76px] xl:hidden">
        <div className="mx-auto flex h-[32px] max-w-7xl items-center justify-around gap-1 px-2">
          <Link href="/" className={mobileNavClass("/")}>
            <Home size={14} />
            <span>Home</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileCategoryOpen((prev) => !prev)}
            aria-expanded={mobileCategoryOpen}
            className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0 rounded-lg px-1 py-0.5 text-[8px] font-bold leading-tight transition-all duration-200 ${
              mobileCategoryOpen || pathname === "/allproducts"
                ? "bg-violet-500/10 text-[var(--site-accent)]"
                : "text-[var(--site-text-3)] hover:bg-[var(--site-hover)] hover:text-[var(--site-text)]"
            }`}
          >
            <div className="flex items-center gap-0.5">
              <ShoppingBag size={14} />
              <ChevronDown
                size={9}
                className={`transition-transform ${
                  mobileCategoryOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            <span>Categories</span>
          </button>

          <Link
            href="/allproducts"
            className={mobileNavClass("/allproducts")}
          >
            <ShoppingBag size={14} />
            <span>Products</span>
          </Link>

          <Link href="/about" className={mobileNavClass("/about")}>
            <Info size={14} />
            <span>About</span>
          </Link>
        </div>

        {/* Mobile Category Dropdown */}
        {mobileCategoryOpen && (
          <div className="border-t border-[var(--site-border)] px-3 py-3">
            <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[2px] text-[var(--site-text-5)]">
              Browse Categories
            </p>

            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <Link
                    key={category.value}
                    href={getCategoryUrl(category.value)}
                    onClick={() => setMobileCategoryOpen(false)}
                    className="group flex items-center gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--site-hover)] px-3 py-3 text-xs font-semibold text-[var(--site-text-3)] transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-[var(--site-text)]"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                      <Icon size={16} className={category.color} />
                    </div>

                    <span className="min-w-0 leading-tight">
                      {category.name}
                    </span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto shrink-0 opacity-50 transition group-hover:opacity-100"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Slim Marquee */}
      <div className="sticky top-[86px] z-30 overflow-hidden border-b border-violet-500/20 bg-gradient-to-r from-violet-950 via-[#111629] to-violet-950 py-0 sm:top-[108px] xl:top-[76px]">
        <div className="animate-marquee whitespace-nowrap py-1 text-[10px] font-semibold tracking-wide text-violet-300 sm:text-xs">
          ✨ Welcome to MCW Vault — Premium Digital Products at the Best Price!
          &nbsp;&nbsp;&nbsp; 🚀 Fast Delivery
          &nbsp;&nbsp;&nbsp; 💎 Premium Quality
          &nbsp;&nbsp;&nbsp; 📩 Contact us on Telegram for Support
          &nbsp;&nbsp;&nbsp; Welcome to MCW Vault!
        </div>
      </div>

      {/* Marquee Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }

          100% {
            transform: translateX(-100%);
          }
        }

        .animate-marquee {
          display: inline-block;
          animation: marquee 25s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}