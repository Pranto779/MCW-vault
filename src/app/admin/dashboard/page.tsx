import Link from "next/link";
import {
  Package,
  ShoppingBag,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  Eye,
} from "lucide-react";

import AdminShell from "./components/AdminShell";

const stats = [
  {
    title: "Total Products",
    value: "120",
    description: "All listed products",
    icon: Package,
    color: "from-violet-600 to-indigo-600",
  },
  {
    title: "Available Products",
    value: "95",
    description: "Currently available",
    icon: ShoppingBag,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Out of Stock",
    value: "25",
    description: "Currently unavailable",
    icon: AlertTriangle,
    color: "from-orange-500 to-red-500",
  },
];

const recentProducts = [
  {
    name: "Facebook Account",
    category: "Facebook",
    price: "$10",
    status: "Available",
  },
  {
    name: "Instagram Account",
    category: "Instagram",
    price: "$15",
    status: "Available",
  },
  {
    name: "Business Manager",
    category: "Business Manager",
    price: "$25",
    status: "Out of Stock",
  },
];

export default function DashboardPage() {
  return (
    <AdminShell title="Overview">
      <div className="space-y-8">

        {/* Welcome */}
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950 via-[#171332] to-[#0d1221] p-7 sm:p-10">
          <div className="relative z-10">
            <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300">
              ADMIN CONTROL PANEL
            </span>

            <h2 className="mt-6 text-2xl font-black sm:text-4xl">
              Welcome Back, Admin!
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Manage your products and keep your MCW Vault store
              updated from one place.
            </p>

            <Link
              href="/admin/dashboard/products/add"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500"
            >
              <Plus size={18} />
              Add New Product
            </Link>
          </div>

          <Package
            size={180}
            className="absolute -right-8 -bottom-10 text-white/[0.04]"
          />
        </div>

        {/* Statistics */}
        <div>
          <div className="mb-5">
            <h2 className="text-xl font-bold">Store Statistics</h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of your product inventory
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-white/10 bg-[#0d1221] p-6 transition hover:border-violet-500/40"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-black">
                        {stat.value}
                      </h3>

                      <p className="mt-2 text-xs text-slate-500">
                        {stat.description}
                      </p>
                    </div>

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color}`}
                    >
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Products */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1221]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-6">
            <div>
              <h2 className="text-lg font-bold">Recent Products</h2>
              <p className="mt-1 text-xs text-slate-500">
                Recently added products
              </p>
            </div>

            <Link
              href="/admin/dashboard/products"
              className="flex items-center gap-2 rounded-xl border border-violet-500/30 px-4 py-2.5 text-xs font-semibold text-violet-400 transition hover:bg-violet-500/10"
            >
              View All
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.02] text-xs text-slate-500">
                <tr>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {recentProducts.map((product) => (
                  <tr
                    key={product.name}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-5 font-semibold">
                      {product.name}
                    </td>

                    <td className="px-6 py-5 text-slate-400">
                      {product.category}
                    </td>

                    <td className="px-6 py-5 font-bold text-violet-400">
                      {product.price}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.status === "Available"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Link
            href="/admin/dashboard/products"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d1221] p-6 transition hover:border-violet-500/40"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                <Eye size={23} />
              </div>

              <div>
                <h3 className="font-bold">Manage Products</h3>
                <p className="mt-1 text-xs text-slate-500">
                  View and manage all products
                </p>
              </div>
            </div>

            <ArrowUpRight className="text-slate-500 transition group-hover:text-violet-400" />
          </Link>

          <Link
            href="/admin/dashboard/products/add"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d1221] p-6 transition hover:border-violet-500/40"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <Plus size={23} />
              </div>

              <div>
                <h3 className="font-bold">Add New Product</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Add a product to your store
                </p>
              </div>
            </div>

            <ArrowUpRight className="text-slate-500 transition group-hover:text-emerald-400" />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}