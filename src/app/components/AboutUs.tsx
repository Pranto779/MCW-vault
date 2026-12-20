"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  ShieldCheck,
  ShoppingBag,
  Headset,
  Award,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
  PackageCheck,
  MessageCircle,
} from "lucide-react";

const TELEGRAM_URL = "https://t.me/mahde3k39";
const WHATSAPP_NUMBER = "8801349679254";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Service",
    description:
      "We focus on providing a reliable shopping experience with clear product information.",
  },
  {
    icon: ShoppingBag,
    title: "Multiple Categories",
    description:
      "Explore different product categories in one convenient place.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Our support team is available through Telegram and WhatsApp.",
  },
  {
    icon: Award,
    title: "Customer Satisfaction",
    description:
      "We aim to make every customer's experience simple and convenient.",
  },
];

export default function AboutUs() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello MCW Vault, I want to know more about your services."
  )}`;

  return (
    <section className="relative overflow-hidden bg-[var(--site-bg)] px-4 py-20 text-[var(--site-text)] sm:px-6 lg:px-8">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* About Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-[var(--site-accent)]">
            <Sparkles size={15} />
            About MCW Vault
          </div>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Your Trusted Place for
            <span className="block bg-gradient-to-r from-[var(--site-accent)] to-[var(--site-accent-2)] bg-clip-text text-transparent">
              Digital Products
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-[var(--site-text-4)] sm:text-base">
            MCW Vault is an online platform where you can explore different
            digital product categories in one place. Our goal is to make
            product discovery simple and provide a convenient way to connect
            with our support team.
          </p>
        </div>

        {/* Main About Card */}
        <div className="grid items-center gap-10 rounded-3xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 shadow-2xl shadow-violet-950/10 md:grid-cols-2 md:p-10 lg:gap-16">
          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--site-accent)]">
              <span className="h-1.5 w-8 rounded-full bg-violet-500" />
              WHO WE ARE
            </div>

            <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
              Making Digital Shopping
              <span className="text-[var(--site-accent)]">
                {" "}Simple & Easy.
              </span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-[var(--site-text-4)]">
              We believe finding the right digital product should be easy.
              That&apos;s why MCW Vault brings multiple categories together in
              one platform, helping customers explore products and contact
              us directly for purchase information.
            </p>

            <div className="mt-6 space-y-4">
              {[
                "Easy product discovery",
                "Multiple product categories",
                "Direct customer communication",
                "Dedicated support channels",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-[var(--site-accent)]"
                  />
                  <span className="text-sm text-[var(--site-text-3)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Purchase Terms Highlight */}
            <div className="mt-8">
              <div className="mb-5">
                <span className="text-xs font-bold tracking-[3px] text-[var(--site-accent)]">
                  PURCHASE POLICY
                </span>

                <h4 className="mt-2 text-xl font-extrabold">
                  Our Buying Terms
                </h4>

                <p className="mt-2 text-xs leading-6 text-[var(--site-text-4)]">
                  Please review our purchasing conditions before placing
                  your order.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Retail Purchase */}
                <div className="group rounded-2xl border border-violet-500/20 bg-violet-500/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50">
                  <div className="mb-3 flex items-center gap-2 text-[var(--site-accent)]">
                    <div className="rounded-lg bg-violet-500/10 p-2">
                      <ShoppingBag size={20} />
                    </div>

                    <h4 className="font-bold">Retail Purchase</h4>
                  </div>

                  <p className="text-xs leading-6 text-[var(--site-text-4)] sm:text-sm">
                    For individual or small quantity purchases, customers
                    must follow our listed prices and purchasing conditions.
                    Retail prices are generally fixed and non-negotiable.
                  </p>

                  <div className="mt-4 border-t border-violet-500/15 pt-3">
                    <span className="text-xs font-semibold text-violet-500">
                      Fixed Price Policy
                    </span>
                  </div>
                </div>

                {/* Bulk Purchase */}
                <div className="group rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50">
                  <div className="mb-3 flex items-center gap-2 text-indigo-500">
                    <div className="rounded-lg bg-indigo-500/10 p-2">
                      <PackageCheck size={20} />
                    </div>

                    <h4 className="font-bold">Bulk Purchase</h4>
                  </div>

                  <p className="text-xs leading-6 text-[var(--site-text-4)] sm:text-sm">
                    Interested in purchasing larger quantities? Bulk buyers
                    can negotiate prices directly with our team and may
                    receive special discounts depending on order quantity.
                  </p>

                  <div className="mt-4 border-t border-indigo-500/15 pt-3">
                    <span className="text-xs font-semibold text-indigo-500">
                      Negotiable Pricing
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore Products Button */}
            <Link
              href="/allproducts"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-violet-500"
            >
              Explore Products
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-600/30 to-indigo-600/10 blur-xl" />

            <div className="relative overflow-hidden rounded-2xl border border-[var(--site-border)]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000"
                alt="Team collaboration"
                className="h-[320px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[400px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080b16]/90 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xl font-bold text-white">
                  MCW Vault
                </p>

                <p className="mt-1 text-sm text-gray-300">
                  Explore. Connect. Shop.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-violet-500/30 bg-[var(--site-surface-3)] p-4 shadow-xl sm:-left-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-500/15 p-3 text-[var(--site-accent)]">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Customer First
                  </p>

                  <p className="text-xs text-[var(--site-text-4)]">
                    Service & Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[var(--site-accent)]">
              Why Choose Us
            </p>

            <h3 className="text-2xl font-bold sm:text-4xl">
              What Makes Us Different?
            </h3>

            <p className="mt-4 text-sm text-[var(--site-text-4)]">
              We focus on making your experience better and easier.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-[var(--site-surface-3)]"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-violet-500/10 p-4 text-[var(--site-accent)] transition duration-300 group-hover:bg-violet-600 group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h4 className="mb-3 text-lg font-bold">
                    {feature.title}
                  </h4>

                  <p className="text-sm leading-7 text-[var(--site-text-4)]">
                    {feature.description}
                  </p>

                  <div className="mt-5 h-1 w-10 rounded-full bg-violet-600 transition-all duration-300 group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="relative mt-24 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-r from-[var(--site-cta-from)] to-[var(--site-cta-to)] px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative">
            <div className="mb-5 inline-flex rounded-2xl bg-violet-500/15 p-4 text-[var(--site-accent)]">
              <Headset size={30} />
            </div>

            <h3 className="text-2xl font-bold sm:text-4xl">
              Need Help? We&apos;re Here!
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--site-text-4)]">
              Have questions about our products? Contact us directly
              through Telegram or WhatsApp. We&apos;re happy to help.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {/* Telegram Button */}
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => toast.success("Opening Telegram...")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#229ED9] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#168ac0]"
              >
                <Send size={18} />
                Telegram
              </a>

              {/* WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => toast.success("Opening WhatsApp...")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#1ebe5d]"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
