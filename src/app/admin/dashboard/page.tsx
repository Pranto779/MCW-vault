import { Suspense } from "react";
import { connection } from "next/server";
import { Loader2 } from "lucide-react";
import AdminShell from "./components/AdminShell";
import ProductsClient from "./components/ProductsClient";
import { getProducts, type Product } from "@/app/lib/products-api";

async function DashboardProducts() {
  let products: Product[] = [];
  let failed = false;

  await connection();

  try {
    products = await getProducts();
  } catch (error) {
    console.error(error);
    failed = true;
  }

  if (failed) {
    return (
      <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] py-16 text-center">
        <h3 className="font-bold">Failed to load products</h3>
        <p className="mt-2 text-xs text-[var(--admin-text-4)]">
          Please refresh the page to try again.
        </p>
      </div>
    );
  }

  return <ProductsClient initialProducts={products} />;
}

export default function DashboardPage() {
  return (
    <AdminShell title="All Products">
      <Suspense
        fallback={
          <div className="flex justify-center py-16">
            <Loader2
              className="animate-spin text-[var(--admin-accent)]"
              size={35}
            />
          </div>
        }
      >
        <DashboardProducts />
      </Suspense>
    </AdminShell>
  );
}
