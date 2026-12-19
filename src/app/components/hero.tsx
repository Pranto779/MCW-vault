"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";

/* ================= SOCIAL ICONS ================= */

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-7 w-7"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.8"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M12.04 2C6.52 2 2.03 6.48 2.03 12c0 1.76.46 3.48 1.33 4.99L2 22l5.14-1.35A9.96 9.96 0 0 0 12.04 22C17.56 22 22.05 17.52 22.05 12S17.56 2 12.04 2Zm0 18.2c-1.55 0-3.07-.42-4.39-1.22l-.31-.19-3.05.8.81-2.97-.2-.32a8.18 8.18 0 0 1-1.26-4.3 8.4 8.4 0 1 1 8.4 8.2Zm4.61-6.15c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.39.11-.52.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.57-1.36-.78-1.86-.21-.49-.42-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.02 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.43.54.6.19 1.15.16 1.59.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M21.9 4.2 18.7 19c-.24 1.05-.86 1.31-1.75.82l-4.85-3.58-2.34 2.25c-.26.26-.48.48-.98.48l.35-4.94 8.99-8.12c.39-.35-.09-.54-.61-.19L6.4 12.9l-4.75-1.49c-1.03-.32-1.05-1.03.22-1.53L20.45 2.8c.85-.31 1.59.21 1.45 1.4Z" />
    </svg>
  );
}

/* ================= SOCIAL DATA ================= */

const socialIcons = [
  {
    name: "Facebook",
    icon: FacebookIcon,
    color: "text-[var(--site-info)]",
    bg: "bg-blue-500/15",
    position: "facebook",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    color: "text-[var(--site-pink)]",
    bg: "bg-pink-500/15",
    position: "instagram",
  },
  {
    name: "WhatsApp",
    icon: WhatsAppIcon,
    color: "text-[var(--site-success)]",
    bg: "bg-green-500/15",
    position: "whatsapp",
  },
  {
    name: "Telegram",
    icon: TelegramIcon,
    color: "text-sky-400",
    bg: "bg-sky-500/15",
    position: "telegram",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Platform",
    description: "A secure shopping experience",
  },
  {
    icon: Zap,
    title: "Fast Experience",
    description: "Simple and smooth browsing",
  },
  {
    icon: Globe,
    title: "Digital Marketplace",
    description: "Explore digital products",
  },
];

/* ================= HERO COMPONENT ================= */

export default function Hero() {
  return (
    <section className="hero-section relative isolate overflow-hidden bg-[var(--site-bg)]">

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[130px]" />

        <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-indigo-600/20 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(var(--site-grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--site-grid-line) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-32">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">

          {/* ================= ANIMATED SOCIAL VISUAL ================= */}

          <div className="order-1 relative mx-auto flex min-h-[340px] w-full max-w-[550px] items-center justify-center sm:min-h-[480px] lg:order-2">

            {/* Glow */}

            <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px] sm:h-[400px] sm:w-[400px]" />

            {/* Orbit */}

            <div className="orbit-one absolute h-[230px] w-[230px] rounded-full border border-dashed border-violet-500/20 sm:h-[400px] sm:w-[400px]" />

            <div className="orbit-two absolute h-[175px] w-[175px] rounded-full border border-[var(--site-border-soft)] sm:h-[310px] sm:w-[310px]" />

            {/* Center Card */}

            <div className="center-card relative z-10 flex h-[155px] w-[155px] flex-col items-center justify-center rounded-[30px] border border-violet-400/20 bg-gradient-to-br from-[var(--hero-card-from)] via-[var(--hero-card-via)] to-[var(--hero-card-to)] shadow-[0_0_80px_rgba(124,58,237,0.2)] sm:h-[240px] sm:w-[240px] sm:rounded-[35px]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/15 sm:h-20 sm:w-20">
                <ShoppingBag
                  size={30}
                  className="text-[var(--site-accent-soft)] sm:h-10 sm:w-10"
                />
              </div>

              <h2 className="mt-4 text-lg font-black tracking-wide text-[var(--site-text)] sm:mt-5 sm:text-2xl">
                MCW VAULT
              </h2>

              <p className="mt-2 text-[8px] font-medium tracking-[0.2em] text-[var(--site-accent-soft)] sm:text-xs">
                DIGITAL MARKETPLACE
              </p>

              <div className="mt-3 flex items-center gap-1.5 sm:mt-4">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />

                <span className="text-[9px] text-[var(--site-text-4)]">
                  Explore the possibilities
                </span>
              </div>

            </div>

            {/* Floating Social Icons */}

            {socialIcons.map((social) => {
              const Icon = social.icon;

              return (
                <div
                  key={social.name}
                  className={`social-float ${social.position} absolute z-20 flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-[var(--site-border)] ${social.bg} ${social.color} shadow-2xl backdrop-blur-xl sm:h-[75px] sm:w-[75px]`}
                >
                  <Icon />

                  <span className="absolute -bottom-5 whitespace-nowrap text-[8px] font-bold tracking-wider text-[var(--site-text-4)] sm:-bottom-6 sm:text-[9px]">
                    {social.name}
                  </span>
                </div>
              );
            })}

            {/* Sparkles */}

            <Sparkles className="sparkle-one absolute left-[15%] top-[18%] h-5 w-5 text-[var(--site-accent)]/70" />

            <Sparkles className="sparkle-two absolute bottom-[18%] right-[15%] h-5 w-5 text-[var(--site-accent-2)]/70" />

            <div className="absolute right-[10%] top-[35%] h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_20px_5px_rgba(236,72,153,0.4)]" />

            <div className="absolute bottom-[25%] left-[12%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_5px_rgba(59,130,246,0.4)]" />

          </div>

          {/* ================= HERO CONTENT ================= */}

          <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">

            {/* Badge */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-4 py-2">

              <Sparkles size={14} className="text-[var(--site-accent)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--site-accent-soft)] sm:text-[11px]">
                Welcome to MCW Vault
              </span>

              <span className="ml-1 h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />

            </div>

            {/* Heading */}

            <h1 className="mx-auto max-w-[700px] text-4xl font-black leading-[1.15] tracking-tight text-[var(--site-text)] sm:text-5xl md:text-6xl xl:text-[68px] lg:mx-0">

              Your Trusted

              <span className="mt-2 block bg-gradient-to-r from-[var(--site-accent)] via-[var(--site-accent)] to-[var(--site-accent-2)] bg-clip-text text-transparent">
                Digital Marketplace
              </span>

              <span className="mt-2 block text-[var(--site-text)]">
                Starts Here.
              </span>

            </h1>

            {/* Description */}

            <p className="mx-auto mt-6 max-w-[550px] text-sm leading-7 text-[var(--site-text-4)] sm:text-base sm:leading-8 lg:mx-0">
              Discover a wide range of digital products in one place.
              Experience a smooth, simple and convenient digital shopping
              experience with MCW Vault.
            </p>

            {/* CTA */}

            <div className="mt-8 flex justify-center lg:justify-start">

              <Link
                href="/allproducts"
                className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-600/30"
              >

                <ShoppingBag size={18} />

                Explore Products

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

            {/* Features */}

            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[var(--site-border-soft)] pt-7 text-left sm:grid-cols-3 sm:gap-4">

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-center gap-3"
                  >

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10">
                      <Icon size={19} className="text-[var(--site-accent)]" />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[var(--site-text)]">
                        {feature.title}
                      </p>

                      <p className="mt-1 text-[10px] text-[var(--site-text-5)]">
                        {feature.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BORDER */}

      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      {/* ================= ANIMATIONS ================= */}

      <style jsx>{`

        .orbit-one {
          animation: rotate 35s linear infinite;
        }

        .orbit-two {
          animation: rotate 25s linear infinite reverse;
        }

        .center-card {
          animation: centerFloat 5s ease-in-out infinite;
        }

        .social-float {
          animation: float 4s ease-in-out infinite;
          transition: box-shadow 0.3s ease;
        }

        .social-float:hover {
          box-shadow: 0 0 35px currentColor;
        }

        .facebook {
          top: 5%;
          left: 18%;
          animation-delay: 0s;
        }

        .instagram {
          top: 5%;
          right: 18%;
          animation-delay: 0.8s;
        }

        .whatsapp {
          bottom: 12%;
          left: 15%;
          animation-delay: 1.5s;
        }

        .telegram {
          bottom: 12%;
          right: 15%;
          animation-delay: 2.2s;
        }

        .sparkle-one {
          animation: sparkle 3s ease-in-out infinite;
        }

        .sparkle-two {
          animation: sparkle 4s ease-in-out infinite reverse;
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            translate: 0 0;
          }

          50% {
            translate: 0 -15px;
          }
        }

        @keyframes centerFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.8) rotate(0deg);
          }

          50% {
            opacity: 1;
            transform: scale(1.3) rotate(30deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orbit-one,
          .orbit-two,
          .center-card,
          .social-float,
          .sparkle-one,
          .sparkle-two {
            animation: none;
          }
        }

      `}</style>

    </section>
  );
}
