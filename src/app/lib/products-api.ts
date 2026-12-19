
export interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: string | number | null;
  image: string;
  description: string;
}

export interface ProductInput {
  name: string;
  category: string;
  price: number;
  stock: string;
  image: string;
  description: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getApiUrl(): string {
  if (!API_URL) {
    throw new Error("API URL is missing");
  }

  return API_URL;
}

export const getStockInfo = (stock: unknown) => {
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

// Server-side: load all products.
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${getApiUrl()}/products`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : [];
}

// Update a product.
export async function updateProduct(
  id: string,
  data: ProductInput
): Promise<void> {
  const response = await fetch(`${getApiUrl()}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }
}

// Delete a product.
export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`${getApiUrl()}/products/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Delete failed");
  }
}
