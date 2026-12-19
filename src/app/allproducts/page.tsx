"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Package,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: string | number;
  image: string;
  description: string;
}

const TELEGRAM_USERNAME = "mahde3k39";

// URL Category Subscription
const subscribeToCategory = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
};

// Read Category From URL
const getCategorySnapshot = () => {
  return new URLSearchParams(window.location.search).get("category") || "All";
};

// Server Snapshot
const getServerCategorySnapshot = () => "All";

export default function AllProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Category directly from URL
  const selectedCategory = useSyncExternalStore(
    subscribeToCategory,
    getCategorySnapshot,
    getServerCategorySnapshot
  );

  // Fetch Products
  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products`
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();

        if (active) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error(error);

        if (active) {
          setError(true);
          toast.error("Failed to load products");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  // Dynamic Categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        products
          .map((product) => product.category?.trim())
          .filter((category): category is string => Boolean(category))
      )
    );

    if (
      selectedCategory !== "All" &&
      !uniqueCategories.some(
        (category) =>
          category.toLowerCase() === selectedCategory.toLowerCase()
      )
    ) {
      uniqueCategories.push(selectedCategory);
    }

    return ["All", ...uniqueCategories];
  }, [products, selectedCategory]);

  // Category Count
  const getCategoryCount = (category: string) => {
    if (category === "All") return products.length;

    return products.filter(
      (product) =>
        product.category?.trim().toLowerCase() ===
        category.trim().toLowerCase()
    ).length;
  };

  // Change Category + Update URL
  const handleCategoryChange = (category: string) => {
    const url = new URL(window.location.href);

    if (category === "All") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    window.history.pushState({}, "", url);

    // Notify useSyncExternalStore
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  // Stock Information
  const getStockInfo = (stock: string | number) => {
    const value = String(stock ?? "").toLowerCase().trim();

    if (
      value === "" ||
      value === "0" ||
      value === "false" ||
      value === "null" ||
      value === "undefined" ||
      value === "out of stock" ||
      value === "unavailable" ||
      value === "sold out" ||
      value === "no stock" ||
      value === "stock out" ||
      value === "not available"
    ) {
      return {
        available: false,
        numeric: false,
        count: 0,
      };
    }

    const number = Number(value);

    if (Number.isFinite(number)) {
      return {
        available: number > 0,
        numeric: true,
        count: number,
      };
    }

    const availableValues = [
      "available",
      "unlimited",
      "in stock",
      "yes",
      "true",
    ];

    return {
      available: availableValues.includes(value),
      numeric: false,
      count: 0,
    };
  };

  // Filter Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        product.name?.toLowerCase().includes(search) ||
        product.category?.toLowerCase().includes(search) ||
        (product.description || "").toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category?.trim().toLowerCase() ===
          selectedCategory.trim().toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // Quantity
  const getQuantity = (product: Product) => {
    return quantities[product._id] || 1;
  };

  const updateQuantity = (product: Product, value: number) => {
    const stockInfo = getStockInfo(product.stock);

    if (!stockInfo.available) return;

    let quantity = Math.max(1, value);

    if (stockInfo.numeric) {
      quantity = Math.min(quantity, stockInfo.count);
    }

    setQuantities((previous) => ({
      ...previous,
      [product._id]: quantity,
    }));
  };

  // Telegram Order
  const handleBuy = (product: Product) => {
    const stockInfo = getStockInfo(product.stock);

    if (!stockInfo.available) {
      toast.error("This product is out of stock");
      return;
    }

    const quantity = getQuantity(product);

    if (stockInfo.numeric && quantity > stockInfo.count) {
      toast.error("Selected quantity is not available");
      return;
    }

    const totalPrice = product.price * quantity;

    const message =
      "Hello! I want to purchase this product.\n\n" +
      "Product: " + product.name + "\n" +
      "Category: " + product.category + "\n" +
      "Price: $" + product.price + "\n" +
      "Quantity: " + quantity + "\n" +
      "Total Price: $" + totalPrice + "\n\n" +
      "Please provide the purchase details.";

    const telegramUrl =
      "https://t.me/" +
      TELEGRAM_USERNAME +
      "?text=" +
      encodeURIComponent(message);

    window.open(telegramUrl, "_blank", "noopener,noreferrer");
  };

  // Clear Filters
  const clearFilters = () => {
    setSearchTerm("");
    handleCategoryChange("All");
  };

  return (
    <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)]">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--site-border)]">
        <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs text-[var(--site-accent-soft)]">
            <ShoppingBag size={15} />
            Explore Our Collection
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            All <span className="text-[var(--site-accent)]">Products</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--site-text-4)]">
            Explore our premium digital products. Choose your product,
            select quantity and order directly through Telegram.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs text-[var(--site-text-4)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[var(--site-success)]" />
              Quality Products
            </div>

            <div className="flex items-center gap-2">
              <MessageCircle size={15} className="text-[var(--site-sky)]" />
              Telegram Support
            </div>

            <div className="flex items-center gap-2">
              <Package size={15} className="text-[var(--site-accent)]" />
              Updated Stock
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-5 py-8">

        {/* Search + Categories */}
        <div className="mb-7 flex flex-col gap-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold">
                {selectedCategory === "All"
                  ? "Explore Products"
                  : selectedCategory + " Products"}
              </h2>

              <p className="mt-1 text-xs text-[var(--site-text-5)]">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-[var(--site-text-5)]"
              />

              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-2)] py-3 pr-4 pl-11 text-sm text-[var(--site-text)] outline-none transition focus:border-violet-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[var(--site-border)] pb-2">
            {categories.map((category) => {
              const active =
                selectedCategory.toLowerCase() === category.toLowerCase();

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-900/20"
                      : "border border-[var(--site-border)] bg-[var(--site-surface-2)] text-[var(--site-text-4)] hover:border-violet-500/40 hover:text-[var(--site-text)]"
                  }`}
                >
                  {category}

                  <span className="ml-2 opacity-70">
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center">
            <div className="text-center">
              <Loader2
                size={35}
                className="mx-auto animate-spin text-[var(--site-accent)]"
              />

              <p className="mt-3 text-sm text-[var(--site-text-4)]">
                Loading products...
              </p>
            </div>
          </div>
        )}

        {/* API Error */}
        {!loading && error && (
          <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-red-500/20 bg-[var(--site-surface-2)] px-5 text-center">
            <XCircle size={42} className="text-[var(--site-danger)]" />

            <h3 className="mt-4 text-lg font-bold">
              Failed to Load Products
            </h3>

            <p className="mt-2 text-xs text-[var(--site-text-5)]">
              Please check your connection and try again.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
            >
              <RefreshCw size={14} />
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const stockInfo = getStockInfo(product.stock);
              const quantity = getQuantity(product);
              const totalPrice = product.price * quantity;

              return (
                <div
                  key={product._id}
                  className="group overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-surface-2)] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-[var(--site-surface-3)]">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package size={48} className="text-[var(--site-placeholder)]" />
                      </div>
                    )}

                    <div className="absolute top-2.5 left-2.5 rounded-md border border-[var(--site-border)] bg-black/60 px-2.5 py-1 text-[11px] font-medium text-violet-300 backdrop-blur">
                      {product.category}
                    </div>

                    {/* Stock Badge */}
                    <div
                      className={`absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                        stockInfo.available
                          ? "bg-green-500/15 text-[var(--site-success)]"
                          : "bg-red-500/15 text-[var(--site-danger)]"
                      }`}
                    >
                      {stockInfo.available ? (
                        <CheckCircle2 size={12} />
                      ) : (
                        <XCircle size={12} />
                      )}

                      {stockInfo.available ? "Available" : "Out of Stock"}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-3.5">
                    <h3 className="line-clamp-1 text-sm font-bold text-[var(--site-text)]">
                      {product.name}
                    </h3>

                    <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-4 text-[var(--site-text-4)]">
                      {product.description || "Premium digital product."}
                    </p>

                    {/* Price + Stock */}
                    <div className="mt-2.5 flex items-center justify-between border-y border-[var(--site-border)] py-2.5">
                      <div>
                        <p className="text-[10px] text-[var(--site-text-5)]">Price</p>

                        <p className="mt-0.5 text-base font-bold text-[var(--site-accent)]">
                          ${product.price}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-[var(--site-text-5)]">Stock</p>

                        <p className="mt-0.5 text-xs font-semibold text-[var(--site-text-2)]">
                          {product.stock}
                        </p>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mt-2.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-[var(--site-text-4)]">
                          Quantity
                        </label>

                        <span className="text-[11px] text-[var(--site-text-5)]">
                          Total: ${totalPrice}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-[var(--site-border)] bg-[var(--site-bg)] p-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product, quantity - 1)
                          }
                          disabled={!stockInfo.available || quantity <= 1}
                          className="flex h-7 w-8 items-center justify-center rounded-md bg-[var(--site-hover)] text-[var(--site-text-3)] transition hover:bg-violet-500/20 disabled:opacity-30"
                        >
                          <Minus size={13} />
                        </button>

                        <input
                          type="number"
                          min={1}
                          max={
                            stockInfo.numeric
                              ? stockInfo.count
                              : undefined
                          }
                          value={quantity}
                          disabled={!stockInfo.available}
                          onChange={(e) =>
                            updateQuantity(
                              product,
                              Number(e.target.value) || 1
                            )
                          }
                          className="w-16 bg-transparent text-center text-xs font-bold text-[var(--site-text)] outline-none disabled:opacity-40"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product, quantity + 1)
                          }
                          disabled={
                            !stockInfo.available ||
                            (stockInfo.numeric &&
                              quantity >= stockInfo.count)
                          }
                          className="flex h-7 w-8 items-center justify-center rounded-md bg-[var(--site-hover)] text-[var(--site-text-3)] transition hover:bg-violet-500/20 disabled:opacity-30"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Buy Button */}
                    <button
                      type="button"
                      onClick={() => handleBuy(product)}
                      disabled={!stockInfo.available}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
                    >
                      <MessageCircle size={15} />

                      {stockInfo.available
                        ? "Buy with Telegram"
                        : "Out of Stock"}

                      {stockInfo.available && <ArrowRight size={13} />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-violet-500/20 bg-[var(--site-surface-2)] px-5 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-violet-500/20 bg-violet-500/10">
              <Package size={38} className="text-[var(--site-accent)]" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[var(--site-text)]">
              No Products Found!
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--site-text-4)]">
              {searchTerm
                ? "We couldn't find any products matching your search."
                : selectedCategory === "All"
                  ? "There are currently no products available."
                  : `There are currently no products in the ${selectedCategory} category.`}
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-xs font-semibold text-white transition hover:bg-violet-500"
            >
              <RefreshCw size={14} />
              View All Products
            </button>
          </div>
        )}
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-12">
        <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-[var(--site-cta-from)] to-[var(--site-cta-to)] p-7 text-center sm:p-9">
          <MessageCircle size={32} className="mx-auto text-[var(--site-accent)]" />

          <h2 className="mt-3 text-xl font-bold">
            Need Help With Your Order?
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-[var(--site-text-4)]">
            Contact us through Telegram for product information,
            purchasing assistance and support.
          </p>

          <Link
            href={`https://t.me/${TELEGRAM_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500"
          >
            Contact on Telegram
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}