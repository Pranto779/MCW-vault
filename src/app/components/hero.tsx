"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Globe,
  Layers3,
  Mail,
  Facebook,
  Instagram,
  BriefcaseBusiness,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Platform",
    description: "A secure shopping experience",
  },
  {
    icon: Zap,
    title: "Quick Support",
    description: "Get assistance when needed",
  },
  {
    icon: Globe,
    title: "Digital Marketplace",
    description: "Explore digital products",
  },
];

const categories = [
  {
    name: "Email",
    icon: Mail,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    name: "Facebook",
    icon: Facebook,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    name: "Business Manager",
    icon: BriefcaseBusiness,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    name: "Instagram",
    icon: Instagram,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#090b13]">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[130px]" />

        <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-indigo-600/15 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-10 lg:pb-28 lg:pt-32">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-10">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* BADGE */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-4 py-2">
              <Sparkles size={14} className="text-violet-400" />

              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-violet-300">
                Welcome to MCW Vault
              </span>

              <span className="ml-1 h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
            </div>

            {/* HEADING */}
            <h1 className="max-w-[700px] text-4xl font-black leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[68px]">

              Your Trusted

              <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Digital Marketplace
              </span>

              <span className="mt-2 block text-white">
                Starts Here.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-[550px] text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              Discover a wide range of digital products in one place.
              Explore our collections, browse different categories
              and enjoy a smooth shopping experience with MCW Vault.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/products"
                className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-600/30"
              >
                Explore Products

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/categories"
                className="group flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10"
              >
                <Layers3 size={18} className="text-violet-400" />

                Browse Categories

                <ArrowUpRight
                  size={17}
                  className="text-slate-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

            </div>

            {/* TRUST FEATURES */}
            <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-4">

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10">
                      <Icon size={19} className="text-violet-400" />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-white">
                        {feature.title}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-500">
                        {feature.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative mx-auto w-full max-w-[550px] lg:ml-auto">

            {/* MAIN GLOW */}
            <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

            {/* MAIN CARD */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111421]/90 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-7">

              {/* CARD TOP */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">

                <div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-violet-400" />

                    <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-300">
                      MCW Vault
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    Explore Collections
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                  <ShieldCheck size={23} className="text-violet-400" />
                </div>

              </div>

              {/* CATEGORY CARDS */}
              <div className="mt-6 grid grid-cols-2 gap-3">

                {categories.map((category, index) => {
                  const Icon = category.icon;

                  return (
                    <Link
                      key={category.name}
                      href={[
                        "/category/email",
                        "/category/facebook",
                        "/category/bm",
                        "/category/instagram",
                      ][index]}
                      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.05]"
                    >

                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${category.bg}`}>
                        <Icon size={22} className={category.color} />
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-slate-200 sm:text-sm">
                          {category.name}
                        </span>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                        />
                      </div>

                    </Link>
                  );
                })}

              </div>

              {/* BOTTOM CARD */}
              <Link
                href="/categories"
                className="mt-5 flex items-center justify-between rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-600/15 to-indigo-600/10 p-4 transition-colors hover:border-violet-500/40"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15">
                    <Globe size={20} className="text-violet-400" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      Discover More
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                      Explore our digital collections
                    </p>
                  </div>

                </div>

                <ArrowUpRight size={20} className="text-violet-400" />

              </Link>

              {/* DECORATIVE FOOTER */}
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-5">

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-green-400" />

                  <span className="text-[10px] font-medium text-slate-400">
                    Browse with confidence
                  </span>
                </div>

                <span className="text-[10px] font-bold tracking-widest text-violet-400">
                  MCW VAULT
                </span>

              </div>

            </div>

            {/* FLOATING TOP BADGE */}
            <div className="absolute -right-3 -top-5 hidden animate-bounce rounded-2xl border border-violet-400/20 bg-[#171526] p-3 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-violet-400" />

                <span className="text-xs font-bold text-white">
                  Digital Excellence
                </span>
              </div>
            </div>

            {/* FLOATING BOTTOM BADGE */}
            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/10 bg-[#151827] p-4 shadow-2xl sm:block">
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                  <ShieldCheck size={21} className="text-green-400" />
                </div>

                <div>
                  <p className="text-xs font-bold text-white">
                    MCW Vault
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Digital Marketplace
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BORDER */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

    </section>
  );
}