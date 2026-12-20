"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Star,
  CheckCircle2,
  XCircle,
  Send,
  ShoppingBag,
  Loader2,
  Package,
  MessageCircle,
} from "lucide-react";

import Link from "next/link";
import { toast } from "sonner";

const TELEGRAM_URL = "https://t.me/mahde3k39";
const WHATSAPP_NUMBER = "8801349679254";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Product {
  _id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: string | number;
  image: string;
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products
  useEffect(() => {
    const controller = new AbortController();

    Promise.resolve()
      .then(() => {
        if (!API_URL) {
          throw new Error("API URL is missing");
        }

        return fetch(`${API_URL}/products`, {
          signal: controller.signal,
          cache: "no-store",
        });
      })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        return response.json();
      })
      .then((data) => {
        if (!controller.signal.aborted) {
          setProducts(Array.isArray(data) ? data.slice(0, 6) : []);
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Product Fetch Error:", error);
          toast.error("Failed to load featured products");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  // Stock Check
  const getStock = (stock: string | number): number => {
    if (typeof stock === "number") return stock;

    const value = stock.toString().trim().toLowerCase();

    if (
      ["available", "unlimited", "in stock", "yes", "true"].includes(value)
    ) {
      return Infinity;
    }

    if (
      ["out of stock", "unavailable", "no", "false"].includes(value)
    ) {
      return 0;
    }

    const parsedStock = Number(value);

    return Number.isFinite(parsedStock) ? Math.max(0, parsedStock) : 0;
  };

  // Telegram Link
  const getTelegramLink = (product: Product) => {
    const message = `Hello, I am interested in buy ${product.name}`;

    return `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
  };

  // WhatsApp Link
  const getWhatsAppLink = (product: Product) => {
   const message = `Hello, I am interested in buy ${product.name}`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  // Buy Product
  const handleBuy = (
    event: React.MouseEvent<HTMLAnchorElement>,
    product: Product,
    platform: "Telegram" | "WhatsApp"
  ) => {
    if (getStock(product.stock) <= 0) {
      event.preventDefault();
      toast.error("This product is out of stock");
      return;
    }

    toast.success(`Opening ${platform}...`);
  };

  return (
    <section className="bg-[var(--site-bg)] px-4 py-20 text-[var(--site-text)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-[var(--site-accent)]">
              <Star size={15} fill="currentColor" />
              Featured Collection
            </div>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Featured{" "}
              <span className="text-[var(--site-accent)]">Products</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--site-text-4)] sm:text-base">
              Explore our handpicked products and discover something
              perfect for your needs.
            </p>
          </div>

          <Link
            href="/allproducts"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-500/40 px-5 py-3 text-sm font-semibold text-[var(--site-accent)] transition hover:bg-violet-600 hover:text-white"
          >
            View All Products
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <Loader2
                className="animate-spin text-[var(--site-accent)]"
                size={35}
              />

              <p className="text-sm text-[var(--site-text-4)]">
                Loading featured products...
              </p>
            </div>
          </div>
        ) : products.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] px-5 text-center">
            <ShoppingBag
              size={45}
              className="mb-4 text-[var(--site-text-5)]"
            />

            <h3 className="text-xl font-bold text-[var(--site-text)]">
              No Products Available
            </h3>

            <p className="mt-2 text-sm text-[var(--site-text-4)]">
              Featured products will appear here when available.
            </p>
          </div>
        ) : (
          /* Products */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const stock = getStock(product.stock);
              const isAvailable = stock > 0;

              return (
                <div
                  key={product._id}
                  className="group overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-2)] transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/30"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-[var(--site-bg)]">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package
                          size={45}
                          className="text-[var(--site-placeholder)]"
                        />
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute left-3 top-3 rounded-lg border border-[var(--site-border)] bg-black/70 px-3 py-1.5 text-xs font-medium text-gray-200 backdrop-blur">
                      {product.category}
                    </div>

                    {/* Stock Badge */}
                    <div
                      className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-bold ${
                        isAvailable
                          ? "bg-green-500/90 text-white"
                          : "bg-red-500/90 text-white"
                      }`}
                    >
                      {isAvailable ? "Available" : "Out of Stock"}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3.5">

                    {/* Name */}
                    <h3 className="mb-1.5 text-base font-bold text-[var(--site-text)] transition group-hover:text-[var(--site-accent)]">
                      {product.name}
                    </h3>

                    {/* Full Description */}
                    <p className="mb-3 whitespace-pre-wrap break-words text-xs leading-6 text-[var(--site-text-4)]">
                      {product.description || "No description available."}
                    </p>

                    {/* Price and Stock */}
                    <div className="mb-3 grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-[var(--site-border)] bg-[var(--site-bg)] p-2.5">
                        <p className="mb-1 text-[11px] text-[var(--site-text-5)]">
                          Price
                        </p>

                        <p className="text-lg font-black text-[var(--site-accent)]">
                          ${product.price}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[var(--site-border)] bg-[var(--site-bg)] p-2.5">
                        <p className="mb-1 text-[11px] text-[var(--site-text-5)]">
                          Stock
                        </p>

                        <div className="flex items-center gap-1.5">
                          {isAvailable ? (
                            <>
                              <CheckCircle2
                                size={14}
                                className="text-[var(--site-success)]"
                              />

                              <span className="text-sm font-semibold text-[var(--site-success)]">
                                {stock === Infinity ? "Available" : stock}
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle
                                size={14}
                                className="text-[var(--site-danger)]"
                              />

                              <span className="text-sm font-semibold text-[var(--site-danger)]">
                                0 Available
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Total Price */}
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-[var(--site-text-5)]">
                        Total Price
                      </span>

                      <span className="text-base font-bold text-[var(--site-accent)]">
                        ${product.price}
                      </span>
                    </div>

                    {/* Buy Buttons */}
                    <div className="grid grid-cols-2 gap-2">

                      {/* Telegram Buy */}
                      <a
                        href={
                          isAvailable
                            ? getTelegramLink(product)
                            : undefined
                        }
                        target={isAvailable ? "_blank" : undefined}
                        rel={isAvailable ? "noopener noreferrer" : undefined}
                        onClick={(event) =>
                          handleBuy(event, product, "Telegram")
                        }
                        aria-disabled={!isAvailable}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-3 text-xs font-bold transition sm:text-sm ${
                          isAvailable
                            ? "bg-[#229ED9] text-white hover:bg-[#168ac0] hover:shadow-lg hover:shadow-sky-500/20"
                            : "cursor-not-allowed bg-gray-700 text-[var(--site-text-4)]"
                        }`}
                      >
                        <Send size={15} />
                        Telegram
                      </a>

                      {/* WhatsApp Buy */}
                      <a
                        href={
                          isAvailable
                            ? getWhatsAppLink(product)
                            : undefined
                        }
                        target={isAvailable ? "_blank" : undefined}
                        rel={isAvailable ? "noopener noreferrer" : undefined}
                        onClick={(event) =>
                          handleBuy(event, product, "WhatsApp")
                        }
                        aria-disabled={!isAvailable}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-3 text-xs font-bold transition sm:text-sm ${
                          isAvailable
                            ? "bg-[#25D366] text-white hover:bg-[#1da851] hover:shadow-lg hover:shadow-green-500/20"
                            : "cursor-not-allowed bg-gray-700 text-[var(--site-text-4)]"
                        }`}
                      >
                        <MessageCircle size={15} />
                        WhatsApp
                      </a>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}