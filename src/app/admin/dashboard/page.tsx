"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Plus,
  Search,
  Trash2,
  Pencil,
  Package,
  Eye,
} from "lucide-react";
import AdminShell from "./components/AdminShell";




interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  status: string;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Premium Email Account",
    category: "Email",
    price: 5,
    stock: 25,
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=500",
    status: "Available",
  },
  {
    id: 2,
    name: "Business Manager Account",
    category: "Business Manager",
    price: 25,
    stock: 12,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    status: "Available",
  },
  {
    id: 3,
    name: "Facebook Account",
    category: "Facebook",
    price: 10,
    stock: 0,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500",
    status: "Out of Stock",
  },
  {
    id: 4,
    name: "Instagram Account",
    category: "Instagram",
    price: 15,
    stock: 18,
    image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=500",
    status: "Available",
  },
  {
    id: 5,
    name: "Professional Email Package",
    category: "Email",
    price: 8,
    stock: 30,
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500",
    status: "Available",
  },
  {
    id: 6,
    name: "Business Manager Pro",
    category: "Business Manager",
    price: 35,
    stock: 5,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500",
    status: "Available",
  },
  {
    id: 7,
    name: "Instagram Business Package",
    category: "Instagram",
    price: 20,
    stock: 0,
    image: "https://images.unsplash.com/photo-1611262588093-7a6a3c8c4d5d?w=500",
    status: "Out of Stock",
  },
  {
    id: 8,
    name: "Facebook Business Package",
    category: "Facebook",
    price: 18,
    stock: 14,
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500",
    status: "Available",
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  return (
    <AdminShell title="All Products">
      <div className="space-y-6">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">All Products</h2>
            <p className="mt-2 text-sm text-slate-500">
              Manage and organize all your store products.
            </p>
          </div>

          <Link
            href="/admin/dashboard/products/add"
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500"
          >
            <Plus size={18} />
            Add Product
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0d1221] p-5">
            <Package className="text-violet-400" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {products.length}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Total Products
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1221] p-5">
            <Eye className="text-emerald-400" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {products.filter((p) => p.stock > 0).length}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Available
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-white/10 bg-[#0d1221] p-5 sm:col-span-1">
            <Package className="text-red-400" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {products.filter((p) => p.stock === 0).length}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Out of Stock
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 sm:flex-row">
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
              className="w-full rounded-xl border border-white/10 bg-[#0d1221] py-3.5 pl-12 pr-4 text-sm outline-none placeholder:text-slate-600 focus:border-violet-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#0d1221] px-4 py-3 text-sm text-slate-300 outline-none focus:border-violet-500"
          >
            <option value="All">All Categories</option>
            <option value="Email">Email</option>
            <option value="Business Manager">Business Manager</option>
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
          </select>
        </div>

        {/* Product Grid */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold">Product Collection</h3>
            <p className="text-xs text-slate-500">
              {filteredProducts.length} products found
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0d1221] py-16 text-center">
              <Package
                size={40}
                className="mx-auto text-slate-600"
              />
              <h3 className="mt-4 font-bold">No Products Found</h3>
              <p className="mt-2 text-sm text-slate-500">
                Try searching with another keyword.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d1221] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden bg-[#151a2b]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span
                      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold ${
                        product.stock > 0
                          ? "bg-emerald-500/90 text-white"
                          : "bg-red-500/90 text-white"
                      }`}
                    >
                      {product.stock > 0
                        ? "Available"
                        : "Out of Stock"}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <p className="text-xs font-semibold text-violet-400">
                      {product.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold">
                      {product.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-500">
                          Price
                        </p>
                        <p className="mt-1 text-xl font-black text-white">
                          ${product.price}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-500">
                          Stock
                        </p>
                        <p className="mt-1 font-bold text-slate-300">
                          {product.stock} Units
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex gap-3 border-t border-white/10 pt-4">
                      <button
                        title="Edit Product"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs font-semibold text-blue-400 transition hover:bg-blue-500/10"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        title="Delete Product"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/10"
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}