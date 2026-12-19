"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Search,
  Package,
  ShoppingBag,
  ArrowRight,
  Filter,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Premium Email Package",
    category: "Email",
    price: 5,
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=600",
    description:
      "A sample email product listing with basic product information and availability.",
  },
  {
    id: 2,
    name: "Business Manager Package",
    category: "Business Manager",
    price: 25,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    description:
      "A sample business manager product listing for your online store.",
  },
  {
    id: 3,
    name: "Facebook Product Package",
    category: "Facebook",
    price: 10,
    stock: 0,
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600",
    description:
      "Explore this sample Facebook category product and its details.",
  },
  {
    id: 4,
    name: "Instagram Product Package",
    category: "Instagram",
    price: 15,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600",
    description:
      "A sample Instagram category product with pricing and stock information.",
  },
  {
    id: 5,
    name: "Professional Email Package",
    category: "Email",
    price: 8,
    stock: 30,
    image:
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600",
    description:
      "A professional email category listing for your product collection.",
  },
  {
    id: 6,
    name: "Business Manager Pro",
    category: "Business Manager",
    price: 35,
    stock: 5,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600",
    description:
      "A premium sample listing with product information and availability.",
  },
  {
    id: 7,
    name: "Instagram Business Package",
    category: "Instagram",
    price: 20,
    stock: 0,
    image:
      "https://images.unsplash.com/photo-1611262588093-7a6a3c8c4d5d?w=600",
    description:
      "A sample Instagram business category listing.",
  },
  {
    id: 8,
    name: "Facebook Business Package",
    category: "Facebook",
    price: 18,
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600",
    description:
      "A sample Facebook business category listing.",
  },
];

const categories = [
  "All",
  "Email",
  "Business Manager",
  "Facebook",
  "Instagram",
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#080b16] text-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-violet-950 via-[#11132b] to-[#080b16] px-4 py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-bold tracking-widest text-violet-300">
            <ShoppingBag size={15} />
            OUR COLLECTION
          </span>

          <h1 className="mt-7 text-4xl font-black tracking-tight sm:text-6xl">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Products
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore our product collection and find the products
            that match your requirements.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <Package size={17} className="text-violet-400" />
              {products.length} Products
            </span>

            <span className="h-4 w-px bg-white/20" />

            <span className="flex items-center gap-2">
              <Filter size={17} className="text-violet-400" />
              {categories.length - 1} Categories
            </span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-violet-400">
              Browse Collection
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              All Products
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Find your preferred products from our collection.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            Showing{" "}
            <span className="font-bold text-violet-400">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* Search */}
        <div className="mb-7 flex flex-col gap-4 md:flex-row">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d1221] py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:pb-0">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setSelectedCategory(item)}
                className={`shrink-0 rounded-xl px-5 py-3 text-xs font-bold transition ${
                  selectedCategory === item
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/20"
                    : "border border-white/10 bg-[#0d1221] text-slate-400 hover:border-violet-500/40 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d1221] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#151a2b]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-3 top-3 rounded-lg border border-white/10 bg-[#080b16]/80 px-3 py-1.5 text-[10px] font-bold text-violet-300 backdrop-blur-md">
                    {product.category}
                  </span>

                  <span
                    className={`absolute right-3 top-3 flex items-center gap-1 rounded-lg px-3 py-1.5 text-[10px] font-bold backdrop-blur-md ${
                      product.stock > 0
                        ? "bg-emerald-500/90 text-white"
                        : "bg-red-500/90 text-white"
                    }`}
                  >
                    {product.stock > 0 ? (
                      <CheckCircle2 size={12} />
                    ) : (
                      <XCircle size={12} />
                    )}

                    {product.stock > 0 ? "Available" : "Out of Stock"}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3 className="text-lg font-bold transition group-hover:text-violet-400">
                    {product.name}
                  </h3>

                  <p className="mt-2 min-h-12 text-xs leading-6 text-slate-500">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Price
                      </p>

                      <p className="mt-1 text-2xl font-black text-white">
                        ${product.price}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Stock
                      </p>

                      <p className="mt-1 text-sm font-bold text-slate-300">
                        {product.stock} Units
                      </p>
                    </div>
                  </div>

                  {/* Product Button */}
                  <button
                    disabled={product.stock === 0}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-bold transition hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-400"
                  >
                    {product.stock > 0
                      ? "View Product"
                      : "Currently Unavailable"}

                    {product.stock > 0 && <ArrowRight size={17} />}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#0d1221] px-4 py-20 text-center">
            <Package size={45} className="mx-auto text-slate-600" />

            <h3 className="mt-5 text-xl font-bold">
              No Products Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold hover:bg-violet-500"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-950 to-indigo-950 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-black sm:text-3xl">
            Need More Information?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Contact our support team if you have questions about
            product details or availability.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-violet-950 transition hover:bg-violet-100"
          >
            Contact Support
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}