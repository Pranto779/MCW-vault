"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=85",
    title: "Professional Team Meeting",
    description:
      "Building ideas and creating better digital experiences together.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=85",
    title: "Team Collaboration",
    description:
      "Working together to bring innovative digital solutions.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=85",
    title: "Business Discussion",
    description:
      "Sharing ideas, planning and growing together.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1600&q=85",
    title: "Team Meetup",
    description:
      "Connecting people and building meaningful relationships.",
  },
];

const products = [
  {
    number: "01",
    title: "Email Accounts",
    description:
      "Explore our collection of email accounts for personal and professional digital communication needs.",
  },
  {
    number: "02",
    title: "Business Manager",
    description:
      "Discover business management products designed for managing your digital business activities.",
  },
  {
    number: "03",
    title: "Facebook Accounts",
    description:
      "Browse our available Facebook account collection and explore products for your social media needs.",
  },
  {
    number: "04",
    title: "Instagram Accounts",
    description:
      "Discover our Instagram account collection and explore the available digital products.",
  },
];

const features = [
  {
    icon: "✦",
    title: "Easy Shopping",
    description:
      "Explore different digital products through a simple and convenient platform.",
  },
  {
    icon: "◈",
    title: "Multiple Categories",
    description:
      "Discover different digital product categories in one place.",
  },
  {
    icon: "♡",
    title: "Customer Support",
    description:
      "Get assistance from our support team whenever you need help.",
  },
];

export default function AboutPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--site-bg)] text-[var(--site-text)]">

      {/* Hero Image Carousel */}
      <section className="px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-7xl">

          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-[var(--site-border)] sm:h-[500px] lg:h-[560px]">

            {/* Carousel Images */}
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                className={`absolute inset-0 transition-all duration-1000 ${
                  activeSlide === index
                    ? "scale-100 opacity-100"
                    : "scale-105 opacity-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080b16] via-[#080b16]/40 to-black/10" />
              </div>
            ))}

            {/* Previous Button */}
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-2xl text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-violet-600 sm:left-7 sm:h-14 sm:w-14"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-2xl text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-violet-600 sm:right-7 sm:h-14 sm:w-14"
            >
              ›
            </button>

            {/* Carousel Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-7 sm:p-12 lg:p-16">

              <span className="mb-5 w-fit rounded-full border border-violet-400/30 bg-violet-500/20 px-4 py-2 text-xs font-bold tracking-widest text-violet-300 backdrop-blur-md">
                ABOUT MCW VAULT
              </span>

              <h1 className="max-w-3xl text-3xl font-extrabold text-white sm:text-5xl lg:text-6xl">
                {slides[activeSlide].title}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-200 sm:text-base">
                {slides[activeSlide].description}
              </p>

              {/* Slide Indicators */}
              <div className="mt-8 flex items-center gap-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "w-10 bg-violet-500"
                        : "w-5 bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center">

        <span className="text-xs font-bold tracking-[4px] text-[var(--site-accent)]">
          WHO WE ARE
        </span>

        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          About MCW Vault
        </h2>

        <p className="mt-6 text-sm leading-8 text-[var(--site-text-4)] sm:text-base">
          Welcome to MCW Vault, a digital marketplace where you can explore
          different digital products in one place. Our goal is to provide a
          simple and convenient shopping experience with easy product
          discovery and accessible customer support.
        </p>

      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">

        <div className="mb-12 text-center">

          <span className="text-xs font-bold tracking-[4px] text-[var(--site-accent)]">
            OUR COLLECTION
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Our Products
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--site-text-4)]">
            Discover our available digital product categories and learn more
            about what we offer.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          {products.map((product) => (
            <div
              key={product.number}
              className="group rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-violet-500/[0.05]"
            >

              <div className="mb-6 flex items-center justify-between">

                <span className="text-4xl font-black text-violet-500/30 transition-colors duration-300 group-hover:text-[var(--site-accent)]">
                  {product.number}
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-xl text-[var(--site-accent)] transition-all duration-300 group-hover:bg-violet-600 group-hover:text-white">
                  ↗
                </span>

              </div>

              <h3 className="text-xl font-bold text-[var(--site-text)] transition-colors duration-300 group-hover:text-[var(--site-accent)]">
                {product.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--site-text-4)]">
                {product.description}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-[var(--site-border)] bg-[var(--site-band)] px-5 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">

            <span className="text-xs font-bold tracking-[4px] text-[var(--site-accent)]">
              WHY MCW VAULT
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Why Choose Us?
            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-3">

            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40"
              >

                <div className="text-4xl text-[var(--site-accent)]">
                  {feature.icon}
                </div>

                <h3 className="mt-5 font-bold text-[var(--site-text)]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--site-text-4)]">
                  {feature.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-5 py-20">

        <div className="mx-auto max-w-4xl rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/15 to-indigo-600/10 px-6 py-14 text-center sm:px-12">

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Let&apos;s Connect!
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--site-text-4)]">
            Have questions about our products? Feel free to contact our
            support team. We are here to help.
          </p>

          <a
            href="https://t.me/mahde3k39"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => toast.success("Opening Telegram...")}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500"
          >
            Contact Support ↗
          </a>

        </div>
      </section>

    </main>
  );
}