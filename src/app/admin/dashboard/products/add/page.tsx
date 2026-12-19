
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdminShell from "../../components/AdminShell";
import {
  Package,
  ImagePlus,
  ArrowLeft,
  Save,
} from "lucide-react";
import { toast } from "sonner";

export default function AddProductPage() {
  const router = useRouter();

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("API URL is missing. Check .env.local");
      }

      const response = await fetch(`${apiUrl}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add product");
      }

      toast.success("Product added successfully!");

      setFormData({
        name: "",
        category: "",
        price: "",
        stock: "",
        image: "",
        description: "",
      });

      router.push("/admin/dashboard/products");
      router.refresh();

    } catch (error) {
      console.error("Add Product Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to add product!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminShell title="Add Product">
      <div className="mx-auto max-w-4xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-[var(--admin-text)]">
              Add New Product
            </h2>

            <p className="mt-2 text-sm text-[var(--admin-text-3)]">
              Add a new product to your MCW Vault store.
            </p>
          </div>

          <Link
            href="/admin/dashboard/products"
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] px-4 py-3 text-sm text-[var(--admin-text-2)] transition hover:bg-[var(--admin-hover)]"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] p-5 sm:p-8"
        >
          <div className="mb-7 flex items-center gap-3 border-b border-[var(--admin-border)] pb-5">
            <div className="rounded-xl bg-violet-500/10 p-3 text-[var(--admin-accent)]">
              <Package size={23} />
            </div>

            <div>
              <h3 className="font-bold text-[var(--admin-text)]">
                Product Information
              </h3>

              <p className="mt-1 text-xs text-[var(--admin-text-3)]">
                Enter your product details below.
              </p>
            </div>
          </div>

          <div className="space-y-6">

            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none transition placeholder:text-[var(--admin-placeholder)] focus:border-violet-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none focus:border-violet-500"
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
                <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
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
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
                  Stock *
                </label>

                <input
                  type="text"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="e.g. Available, Unlimited"
                  required
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none focus:border-violet-500"
                />
              </div>

            </div>

            {/* Image URL */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
                Product Image URL
              </label>

              <div className="relative">
                <ImagePlus
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--admin-text-4)]"
                />

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] py-3 pl-11 pr-4 text-sm text-[var(--admin-text)] outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--admin-text-2)]">
                Product Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write product description..."
                rows={5}
                required
                className="w-full resize-none rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm text-[var(--admin-text)] outline-none focus:border-violet-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-[var(--admin-border)] pt-6 sm:flex-row sm:justify-end">

              <Link
                href="/admin/dashboard/products"
                className="rounded-xl border border-[var(--admin-border)] px-6 py-3 text-center text-sm font-medium text-[var(--admin-text-2)] transition hover:bg-[var(--admin-hover)]"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />

                {loading ? "Adding..." : "Add Product"}
              </button>

            </div>

          </div>
        </form>
      </div>
    </AdminShell>
  );
}
