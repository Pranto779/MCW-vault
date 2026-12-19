
import AdminShell from "./components/AdminShell";
import ProductsClient from "./components/ProductsClient";
import { getProducts, type Product } from "@/app/lib/products-api";

export const instant = false;

export default async function DashboardPage() {
  let products: Product[] = [];
  let failed = false;

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Failed to fetch dashboard products:", error);
    failed = true;
  }

  return (
    <AdminShell title="All Products">
      {failed ? (
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] py-16 text-center">
          <h3 className="font-bold">Failed to load products</h3>

          <p className="mt-2 text-xs text-[var(--admin-text-4)]">
            Please refresh the page to try again.
          </p>
        </div>
      ) : (
        <ProductsClient initialProducts={products} />
      )}
    </AdminShell>
  );
}
