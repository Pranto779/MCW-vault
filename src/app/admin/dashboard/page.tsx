"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Trash2,
  Pencil,
  Package,
  Eye,
  X,
  Save,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import AdminShell from "./components/AdminShell";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: string | number | null;
  image: string;
  description: string;
}

interface ProductForm {
  name: string;
  category: string;
  price: string;
  stock: string;
  image: string;
  description: string;
}

const emptyForm: ProductForm = {
  name: "",
  category: "Email",
  price: "",
  stock: "",
  image: "",
  description: "",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getStockInfo = (stock: unknown) => {
  if (stock === null || stock === undefined || stock === false) {
    return false;
  }

  const value = String(stock).trim().toLowerCase();

  if (
    value === "" ||
    value === "0" ||
    value === "false" ||
    value === "out of stock" ||
    value === "unavailable" ||
    value === "sold out" ||
    value === "no stock" ||
    value === "stock out" ||
    value === "not available"
  ) {
    return false;
  }

  const number = Number(value);

  if (Number.isFinite(number)) {
    return number > 0;
  }

  return (
    value === "available" ||
    value === "unlimited" ||
    value === "in stock" ||
    value === "yes" ||
    value === "true"
  );
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [formData, setFormData] = useState<ProductForm>(emptyForm);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      if (!API_URL) {
        throw new Error("API URL is missing");
      }

      const response = await fetch(`${API_URL}/products`);

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();

      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // Initial Fetch
  useEffect(() => {
    let active = true;

    const timer = window.setTimeout(() => {
      if (active) {
        void fetchProducts();
      }
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Statistics
  const availableProducts = products.filter((product) =>
    getStockInfo(product.stock)
  ).length;

  const outOfStockProducts = products.length - availableProducts;

  // Search and Category Filter
  const filteredProducts = products.filter((product) => {
    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      product.name?.toLowerCase().includes(searchValue) ||
      product.category?.toLowerCase().includes(searchValue);

    const matchesCategory =
      category === "All" ||
      product.category?.trim().toLowerCase() ===
        category.trim().toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Open Edit Modal
  const handleEdit = (product: Product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "Email",
      price: String(product.price ?? 0),
      stock: String(product.stock ?? ""),
      image: product.image || "",
      description: product.description || "",
    });
  };

  // Close Edit Modal
  const handleCloseModal = () => {
    setEditingProduct(null);
    setFormData(emptyForm);
  };

  // Update Product
  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingProduct) return;

    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    if (!API_URL) {
      toast.error("API URL is missing");
      return;
    }

    const price = Number(formData.price);

    if (!Number.isFinite(price) || price < 0) {
      toast.error("Please enter a valid price");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `${API_URL}/products/${editingProduct._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            name: formData.name.trim(),
            price,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      toast.success("Product updated successfully!");

      handleCloseModal();

      await fetchProducts();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  // Delete Product
  const handleDelete = async (product: Product) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete " + product.name + "?"
    );

    if (!confirmed) return;

    if (!API_URL) {
      toast.error("API URL is missing");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${product._id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setProducts((previous) =>
        previous.filter((item) => item._id !== product._id)
      );

      toast.success("Product deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <AdminShell title="All Products">
      <div className="space-y-6">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">All Products</h2>
            <p className="mt-2 text-sm text-[var(--admin-text-4)]">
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

          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-5">
            <Package className="text-[var(--admin-accent)]" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {products.length}
            </h3>
            <p className="mt-1 text-xs text-[var(--admin-text-4)]">
              Total Products
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-5">
            <Eye className="text-[var(--admin-success)]" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {availableProducts}
            </h3>
            <p className="mt-1 text-xs text-[var(--admin-text-4)]">
              Available
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-5 sm:col-span-1">
            <Package className="text-[var(--admin-danger)]" size={22} />
            <h3 className="mt-3 text-2xl font-black">
              {outOfStockProducts}
            </h3>
            <p className="mt-1 text-xs text-[var(--admin-text-4)]">
              Out of Stock
            </p>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 sm:flex-row">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--admin-text-4)]"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] py-3.5 pl-12 pr-4 text-sm outline-none placeholder:text-[var(--admin-placeholder)] focus:border-violet-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] px-4 py-3 text-sm text-[var(--admin-text-2)] outline-none focus:border-violet-500"
          >
            <option value="All">All Categories</option>
            <option value="Email">Email</option>
            <option value="Business Manager">Business Manager</option>
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
          </select>

        </div>

        {/* Product Collection */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold">Product Collection</h3>

            <p className="text-xs text-[var(--admin-text-4)]">
              {filteredProducts.length} products found
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-[var(--admin-accent)]" size={35} />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] py-16 text-center">
              <Package size={40} className="mx-auto text-[var(--admin-placeholder)]" />

              <h3 className="mt-4 font-bold">
                No Products Found
              </h3>

              <p className="mt-2 text-xs text-[var(--admin-text-4)]">
                No products match your search or selected category.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => {
                const available = getStockInfo(product.stock);

                return (
                  <div
                    key={product._id}
                    className="group overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] transition hover:border-violet-500/40"
                  >
                    <div className="relative h-44 overflow-hidden bg-[var(--admin-surface-3)]">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Package size={40} className="text-[var(--admin-placeholder)]" />
                        </div>
                      )}

                      <span
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold ${
                          available
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {available ? "Available" : "Out of Stock"}
                      </span>
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-semibold text-[var(--admin-accent)]">
                        {product.category}
                      </p>

                      <h3 className="mt-2 text-lg font-bold">
                        {product.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs text-[var(--admin-text-3)]">
                        {product.description || "No description available."}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-[var(--admin-text-4)]">Price</p>

                          <p className="mt-1 text-xl font-black text-[var(--admin-text)]">
                            ${product.price}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-[var(--admin-text-4)]">Stock</p>

                          <p className="mt-1 font-bold text-[var(--admin-text-2)]">
                            {available ? product.stock : "Out of Stock"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-3 border-t border-[var(--admin-border)] pt-4">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] py-2.5 text-xs font-semibold text-[var(--admin-info)] transition hover:bg-blue-500/10"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] py-2.5 text-xs font-semibold text-[var(--admin-danger)] transition hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Edit Modal */}
        {editingProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
            <div className="my-8 w-full max-w-xl rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface-2)] p-6 shadow-2xl">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    Edit Product
                  </h2>

                  <p className="mt-1 text-xs text-[var(--admin-text-3)]">
                    Update product information and stock.
                  </p>
                </div>

                <button
                  onClick={handleCloseModal}
                  className="rounded-lg bg-[var(--admin-hover)] p-2 text-[var(--admin-text-3)] hover:text-[var(--admin-text)]"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4">

                <div>
                  <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                    Product Name
                  </label>

                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                      Category
                    </label>

                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    >
                      <option value="Email">Email</option>
                      <option value="Business Manager">Business Manager</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Instagram">Instagram</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                      Price ($)
                    </label>

                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          price: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                    Stock
                  </label>

                  <input
                    type="text"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: e.target.value,
                      })
                    }
                    placeholder="Example: 10, 0, Available, Unlimited"
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />

                  <p className="mt-2 text-xs text-[var(--admin-text-4)]">
                    Enter 0 or Out of Stock when unavailable.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                    Image URL
                  </label>

                  <input
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        image: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[var(--admin-text-2)]">
                    Description
                  </label>

                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    className="w-full resize-none rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-bold text-white transition hover:bg-violet-500 disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}

                  {saving ? "Updating..." : "Update Product"}
                </button>

              </form>
            </div>
          </div>
        )}

      </div>
    </AdminShell>
  );
}