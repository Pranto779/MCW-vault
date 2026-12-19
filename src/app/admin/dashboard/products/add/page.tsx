"use client";

import { useState } from "react";
import Link from "next/link";
import AdminShell from "../../components/AdminShell";

import {
  Package,
  ImagePlus,
  ArrowLeft,
  Save,
} from "lucide-react";

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    // Backend API integration will be added here.
    setTimeout(() => {
      alert("Product form is ready. Connect the backend to save products.");

      setLoading(false);
    }, 500);
  };

  return (
    <AdminShell title="Add Product">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">Add New Product</h2>

            <p className="mt-2 text-sm text-slate-400">
              Add a new product to your MCW Vault store.
            </p>
          </div>

          <Link
            href="/admin/dashboard/products"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-[#111827] p-5 sm:p-8"
        >
          <div className="mb-7 flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
              <Package size={23} />
            </div>

            <div>
              <h3 className="font-bold">Product Information</h3>

              <p className="mt-1 text-xs text-slate-400">
                Enter your product details below.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                className="w-full rounded-xl border border-white/10 bg-[#080b16] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/10 bg-[#080b16] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
              >
                <option value="">Select Category</option>
                <option value="Email">Email</option>
                <option value="Business Manager">
                  Business Manager
                </option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
              </select>
            </div>

            {/* Price and Stock */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Price ($) *
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080b16] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Stock *
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="Available quantity"
                  min="0"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080b16] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Product Image URL
              </label>

              <div className="relative">
                <ImagePlus
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-white/10 bg-[#080b16] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Product Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write product description..."
                rows={5}
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080b16] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
              <Link
                href="/admin/dashboard/products"
                className="rounded-xl border border-white/10 px-6 py-3 text-center text-sm font-medium text-slate-300 transition hover:bg-white/5"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {loading ? "Processing..." : "Save Product"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}