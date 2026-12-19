"use client";

import { useState } from "react";
import Link from "next/link";
import AdminShell from "../components/AdminShell";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
  Eye,
} from "lucide-react";

const initialProducts = [
  {
    id: 1,
    name: "Premium Email Account",
    category: "Email",
    price: 25,
    stock: 24,
    status: "Active",
  },
  {
    id: 2,
    name: "Facebook Business Manager",
    category: "Business Manager",
    price: 45,
    stock: 12,
    status: "Active",
  },
  {
    id: 3,
    name: "Instagram Account",
    category: "Instagram",
    price: 18,
    stock: 35,
    status: "Active",
  },
  {
    id: 4,
    name: "Facebook Account",
    category: "Facebook",
    price: 30,
    stock: 18,
    status: "Inactive",
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  };

  return (
    <AdminShell title="All Products">
      <div className="space-y-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">All Products</h2>

            <p className="mt-2 text-sm text-slate-400">
              Manage all your store products from here.
            </p>
          </div>

          <Link
            href="/admin/dashboard/products/add"
            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            <Plus size={18} />
            Add New Product
          </Link>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111827] px-4 py-3">
          <Search size={19} className="text-slate-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or categories..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </div>

        {/* Products Table */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h3 className="font-bold">Product List</h3>

              <p className="mt-1 text-xs text-slate-400">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
              <Package size={21} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-white/[0.02] text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-white/5 text-slate-300 transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-violet-500/10 p-2.5 text-violet-400">
                          <Package size={19} />
                        </div>

                        <span className="font-medium text-white">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">{product.category}</td>

                    <td className="px-5 py-4 font-semibold text-white">
                      ${product.price.toFixed(2)}
                    </td>

                    <td className="px-5 py-4">{product.stock}</td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs ${
                          product.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          title="View"
                          className="text-slate-400 transition hover:text-white"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          className="text-violet-400 transition hover:text-violet-300"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Delete"
                          onClick={() => handleDelete(product.id)}
                          className="text-red-400 transition hover:text-red-300"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredProducts.length === 0 && (
              <div className="py-16 text-center">
                <Package
                  size={35}
                  className="mx-auto text-slate-600"
                />

                <h3 className="mt-4 font-semibold text-white">
                  No Products Found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try searching with another keyword.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}