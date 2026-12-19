"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { Theme, useTheme } from "@/app/components/theme-provider";

const options: {
  value: Theme;
  label: string;
  icon: typeof Sun;
}[] = [
  {
    value: "dark",
    label: "Dark Mode",
    icon: Moon,
  },
  {
    value: "light",
    label: "Light Mode",
    icon: Sun,
  },
  {
    value: "system",
    label: "System Default",
    icon: Monitor,
  },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = options.find((option) => option.value === theme) ?? options[2];
  const CurrentIcon = current.icon;

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      {/* Icon Only Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Change theme"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Change theme"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--site-border)] bg-[var(--site-hover)] text-[var(--site-text)] transition-all duration-200 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-[var(--site-accent)] active:scale-95"
      >
        <CurrentIcon size={19} />
      </button>

      {/* Theme Dropdown */}
      {open && (
        <div
          role="menu"
          aria-label="Theme options"
          className="absolute right-0 top-full z-[100] mt-3 w-48 overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface-2)] p-2 shadow-2xl shadow-black/30"
        >
          {options.map((option) => {
            const Icon = option.icon;
            const active = option.value === theme;

            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setTheme(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-violet-500/10 text-[var(--site-accent)]"
                    : "text-[var(--site-text-3)] hover:bg-[var(--site-hover)] hover:text-[var(--site-text)]"
                }`}
              >
                <Icon size={18} />

                <span>{option.label}</span>

                {active && (
                  <Check size={16} className="ml-auto text-violet-500" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
