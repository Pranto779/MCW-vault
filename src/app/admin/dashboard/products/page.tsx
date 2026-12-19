"use client";

import { useEffect, useState } from "react";
import AdminShell from "../components/AdminShell";
import {
  Package,
  Search,
  Pencil,
  Trash2,
  Loader2,
  ImageIcon,
  X,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: string;
  image: string;
  description: string;
}

const initialForm = {
  name: "",
  category: "",
  price: "",
  stock: "",
  image: "",
  description: "",
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState(initialForm);

  const [saving, setSaving] = useState(false);

  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // Get Products
  const fetchProducts = async () => {
    try {
      const response = await fetch(apiUrl + "/products");

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // Initial Load
  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        const response = await fetch(
          process.env.NEXT_PUBLIC_API_URL + "/products"
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();

        if (active) {
          setProducts(data);
        }
      } catch (error) {
        console.log(error);

        if (active) {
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

  // Edit Product
  const handleEdit = (product: Product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: String(product.price || ""),
      stock: product.stock || "",
      image: product.image || "",
      description: product.description || "",
    });
  };

  // Update Product
  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingProduct) return;

    setSaving(true);

    try {
      const response = await fetch(
        apiUrl + "/products/" + editingProduct._id,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      toast.success("Product updated successfully!");

      setEditingProduct(null);
      setFormData(initialForm);

      await fetchProducts();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  // Delete Product
  const handleDelete = async () => {
    if (!deletingProduct) return;

    setDeleting(true);

    try {
      const response = await fetch(
        apiUrl + "/products/" + deletingProduct._id,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setProducts((previous) =>
        previous.filter(
          (product) => product._id !== deletingProduct._id
        )
      );

      toast.success("Product deleted successfully!");
      setDeletingProduct(null);
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  // Search
  const filteredProducts = products.filter((product) =>
    (
      product.name +
      " " +
      product.category +
      " " +
      product.description +
      " " +
      product.stock +
      " " +
      product._id
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminShell title="All Products">
      <div className="min-h-screen bg-[var(--admin-bg)] p-4 text-[var(--admin-text)] sm:p-6 lg:p-8">

        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[var(--admin-accent)]">
              <Package size={18} />
              Product Management
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              All Products
            </h1>

            <p className="mt-1 text-sm text-[var(--admin-text-3)]">
              Manage all your products.
            </p>
          </div>

          <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 px-5 py-3">
            <p className="text-xs text-[var(--admin-text-3)]">Total Products</p>
            <h2 className="text-2xl font-bold text-[var(--admin-accent)]">
              {products.length}
            </h2>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 flex max-w-md items-center gap-3 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] px-4 py-3">
          <Search size={18} className="text-[var(--admin-text-3)]" />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--admin-text-4)]"
          />
        </div>

        {/* Product List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex min-h-60 items-center justify-center">
              <Loader2 size={32} className="animate-spin text-violet-500" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] py-16 text-center">
              <Package size={40} className="mx-auto mb-3 text-[var(--admin-placeholder)]" />
              <h2 className="font-semibold">No Products Found</h2>
              <p className="mt-1 text-sm text-[var(--admin-text-4)]">
                Try another search.
              </p>
            </div>
          ) : (
            filteredProducts.map((product, index) => (
              <div
                key={product._id}
                className="overflow-hidden rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] transition hover:border-violet-500/30"
              >
                <div className="flex flex-col sm:flex-row">

                  {/* Image */}
                  <div className="relative h-40 w-full shrink-0 bg-[var(--admin-bg)] sm:h-auto sm:min-h-[190px] sm:w-44 lg:w-52">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-40 items-center justify-center text-[var(--admin-text-4)]">
                        <ImageIcon size={35} />
                      </div>
                    )}

                    <span className="absolute left-2 top-2 rounded-md bg-black/70 px-2 py-1 text-[10px] font-semibold">
                      #{index + 1}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="min-w-0 flex-1 p-4">
                    <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-words text-lg font-bold">
                          {product.name}
                        </h2>

                        <span className="mt-2 inline-block rounded-md bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-[var(--admin-accent)]">
                          {product.category || "Uncategorized"}
                        </span>
                      </div>

                      <div className="shrink-0">
                        <p className="text-xs text-[var(--admin-text-4)]">Price</p>
                        <p className="text-xl font-bold text-[var(--admin-success)]">
                          ${product.price}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg bg-[var(--admin-hover)] p-3">
                        <p className="text-[11px] text-[var(--admin-text-4)]">Category</p>
                        <p className="mt-1 text-sm font-medium text-[var(--admin-text-2)]">
                          {product.category || "N/A"}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[var(--admin-hover)] p-3">
                        <p className="text-[11px] text-[var(--admin-text-4)]">Stock</p>
                        <p className="mt-1 text-sm font-medium text-[var(--admin-text-2)]">
                          {product.stock || "N/A"}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[var(--admin-hover)] p-3 sm:col-span-2">
                        <p className="mb-1 text-[11px] text-[var(--admin-text-4)]">
                          Description
                        </p>
                        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[var(--admin-text-2)]">
                          {product.description || "No description available."}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-3 flex justify-end gap-2 border-t border-[var(--admin-border-soft)] pt-3">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2 text-xs font-semibold text-[var(--admin-info)] transition hover:bg-blue-500 hover:text-white"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => setDeletingProduct(product)}
                        className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-xs font-semibold text-[var(--admin-danger)] transition hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Edit Modal */}
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
            <div className="my-5 w-full max-w-xl rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)]">

              <div className="flex items-center justify-between border-b border-[var(--admin-border)] p-5">
                <div>
                  <h2 className="text-lg font-bold">Edit Product</h2>
                  <p className="mt-1 text-xs text-[var(--admin-text-3)]">
                    Update product information
                  </p>
                </div>

                <button
                  onClick={() => setEditingProduct(null)}
                  className="rounded-lg bg-[var(--admin-hover)] p-2 text-[var(--admin-text-3)] hover:text-[var(--admin-danger)]"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4 p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                      Product Name
                    </label>
                    <input
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                      Category
                    </label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                    >
                      <option value="">Select Category</option>
                      <option value="Email">Email</option>
                      <option value="Business Manager">Business Manager</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Instagram">Instagram</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                      Price ($)
                    </label>
                    <input
                      required
                      min="0"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      className="w-full rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                      Stock
                    </label>
                    <input
                      required
                      value={formData.stock}
                      onChange={(e) =>
                        setFormData({ ...formData, stock: e.target.value })
                      }
                      className="w-full rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    className="w-full rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs text-[var(--admin-text-2)]">
                    Description
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    className="w-full resize-none rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] px-3 py-2.5 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-[var(--admin-border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    disabled={saving}
                    className="rounded-lg border border-[var(--admin-border)] px-4 py-2.5 text-xs text-[var(--admin-text-2)] hover:bg-[var(--admin-hover)]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold hover:bg-violet-500 disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Pencil size={14} />
                        Update Product
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deletingProduct && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] p-6 shadow-2xl">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-[var(--admin-danger)]">
                <AlertTriangle size={28} />
              </div>

              <h2 className="text-center text-xl font-bold text-[var(--admin-text)]">
                Delete Product?
              </h2>

              <p className="mt-2 text-center text-sm leading-6 text-[var(--admin-text-3)]">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-[var(--admin-text)]">
                  {deletingProduct.name}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={() => setDeletingProduct(null)}
                  disabled={deleting}
                  className="rounded-lg border border-[var(--admin-border)] px-5 py-2.5 text-sm text-[var(--admin-text-2)] transition hover:bg-[var(--admin-hover)] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
                >
                  {deleting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={15} />
                      Yes, Delete
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </AdminShell>
  );
}