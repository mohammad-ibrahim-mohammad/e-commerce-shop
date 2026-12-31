import { cookies } from "next/headers";

export async function getProductsLength() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/products-count`,
  );

  if (!res.ok) throw new Error("Count not get products length");

  const { data } = await res.json();

  return data.count;
}

export async function getCategories() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);

  if (!res.ok) throw new Error("Could not get categories!");

  const { data } = await res.json();

  return data.categories;
}

export async function getLikedProducts() {
  const token = (await cookies()).get("jwt")?.value;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favorites`, {
    headers: {
      Cookie: `jwt=${token}`,
    },
  });
  if (!res.ok) throw new Error("Could not get your favorite product");

  const { data } = await res.json();

  return data.products;
}

export async function isLikedProduct({ productId }: { productId: number }) {
  const token = (await cookies()).get("jwt")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/favorites/${productId}/isLiked`,
    {
      headers: {
        Cookie: `jwt=${token}`,
      },
    },
  );

  if (!res.ok) throw new Error("Could not get product likes!");

  const { data } = await res.json();

  return data.isLiked;
}
export async function getProductLikes({ productId }: { productId: number }) {
  const token = (await cookies()).get("jwt")?.value;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/favorites/${productId}`,
    {
      headers: {
        Cookie: `jwt=${token}`,
      },
    },
  );

  if (!res.ok) throw new Error("Could not get product likes!");

  const { data } = await res.json();

  return data.count;
}

export const getOrderDetails = async (orderId: number) => {
  const token = (await cookies()).get("jwt")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/orders/${orderId}`,
    {
      headers: {
        Cookie: `jwt=${token}`,
      },
      cache: "no-store",
    },
  );

  if (!res.ok) throw new Error("Could not get order");

  const { data } = await res.json();

  return data.order;
};

export const getCurrentUserOrders = async () => {
  const token = (await cookies()).get("jwt")?.value;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
    headers: {
      Cookie: `jwt=${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Could not get orders");

  const { data } = await res.json();

  return data.orders;
};

export const getProducts = async ({
  sort,
  categoryId,
  page = "",
  limit = "",
}: {
  sort?: string;
  categoryId?: string;
  page?: string;
  limit?: string;
}) => {
  const params = new URLSearchParams();

  if (sort) params.set("sort", sort);

  if (categoryId) params.set("category", categoryId);

  if (Number(page) > 0 && Number(limit) > 0) {
    params.set("page", page);
    params.set("limit", limit);
  }

  const res = await fetch(
    `http://localhost:2000/products?${params.toString()}`,
  );

  if (!res.ok) throw new Error("Could not get products!");

  const { data } = await res.json();

  return data.products;
};

export const getProduct = async (id: string) => {
  const res = await fetch(`http://localhost:2000/products/${id}`);

  if (!res.ok) throw new Error("Could not get products!");

  const { data } = await res.json();

  return data.product;
};
