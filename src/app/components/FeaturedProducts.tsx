"use client";

import {
  ArrowRight,
  Star,
  CheckCircle2,
  Send,
  MessageCircle,
} from "lucide-react";

import Link from "next/link";

const TELEGRAM_URL = "https://t.me/mahde3k39";

// নিজের WhatsApp নম্বর বসাবে। Country code সহ, + ছাড়া।
const WHATSAPP_NUMBER = "8801XXXXXXXXX";

const featuredProducts = [
  {
    id: 1,
    name: "Premium Email Account",
    category: "Email",
    description:
      "Reliable and premium email account for your daily needs.",
    price: 150,
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800",
  },
  {
    id: 2,
    name: "Business Manager Account",
    category: "Business Manager",
    description:
      "Manage your business activities with a professional account.",
    price: 850,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
  },
  {
    id: 3,
    name: "Facebook Account",
    category: "Facebook",
    description:
      "Quality Facebook account with reliable service.",
    price: 250,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800",
  },
  {
    id: 4,
    name: "Instagram Account",
    category: "Instagram",
    description:
      "Premium Instagram account for personal and business use.",
    price: 350,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=800",
  },
];

export default function FeaturedProducts() {
  const getWhatsAppLink = (productName: string) => {
    const message = `Hello, I am interested in buying ${productName}. Please provide more details.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const getTelegramLink = (productName: string) => {
    const message = `Hello, I am interested in buying ${productName}.`;

    return `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="bg-[#080b16] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
              <Star size={15} />
              Featured Collection
            </div>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Featured{" "}
              <span className="text-violet-500">Products</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              Explore our handpicked products and discover something
              perfect for your needs.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-500/40 px-5 py-3 text-sm font-semibold text-violet-400 transition hover:bg-violet-600 hover:text-white"
          >
            View All Products
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101525] transition duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/30"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                  <Star size={12} fill="currentColor" />
                  Featured
                </div>

                <div className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-3 py-1.5 text-xs text-gray-200 backdrop-blur">
                  {product.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="mb-2 text-lg font-bold transition group-hover:text-violet-400">
                  {product.name}
                </h3>

                <p className="mb-4 min-h-12 text-sm leading-6 text-gray-400">
                  {product.description}
                </p>

                {/* Stock */}
                <div className="mb-4 flex items-center gap-2 text-xs">
                  <CheckCircle2
                    size={15}
                    className="text-green-400"
                  />
                  <span className="text-green-400">
                    {product.stock} Available
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 border-t border-white/10 pt-4">
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-2xl font-bold text-violet-400">
                    ৳{product.price}
                  </p>
                </div>

                {/* Buy Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getTelegramLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#229ED9] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#168ac0] sm:text-sm"
                  >
                    <Send size={16} />
                    Telegram
                  </a>

                  <a
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#1ebc59] sm:text-sm"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}