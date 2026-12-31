import Cartbutton from "@/app/_components/CartButton";
import WishlistListButton from "@/app/_components/WishlistButton";
import { type Product } from "@/app/_helpers/types";

import { getProduct, isLikedProduct } from "@/app/_lib/data-service";

import { getCurrentUser } from "@/app/_lib/auth";
import { ArrowLeft, ImageOff, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";

interface ProductProps {
  params: Promise<{ productId: string }>;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );

async function Product({ params }: ProductProps) {
  const { productId } = await params;
  const product: Product = await getProduct(productId);

  if (!product) notFound();

  const { id, name, brand_name, description, sku, color, quantity, images } =
    product;
  const regular = Number(product.regular_price);
  const discount =
    product.discount_price === null ? null : Number(product.discount_price);
  const hasDiscount = discount !== null && discount < regular;
  const outOfStock = quantity <= 0;
  const [mainImage, ...otherImages] = images;

  const user = await getCurrentUser();

  let isLike = false;
  if (user) {
    isLike = await isLikedProduct({ productId: id });
  }

  return (
    <div className="mx-auto max-w-6xl sm:px-6 px-4 py-8">
      <div className="flex justify-end">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </div>
      <main className="grid gap-8 md:grid-cols-2">
        <section aria-label="Product images">
          <div className="flex aspect-4/3 items-center justify-center rounded-xl bg-gray-100 p-6 relative">
            {mainImage ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_API_URL}/images/products/${mainImage}`}
                alt={name}
                fill
                className="h-full w-full object-cover"
              />
            ) : (
              <ImageOff aria-hidden="true" className="size-14 text-gray-300" />
            )}
          </div>

          {otherImages.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-3 relative">
              {otherImages.map((image) => (
                <Image
                  key={image}
                  src={`${process.env.NEXT_PUBLIC_API_URL}/images/products/${image}`}
                  alt={name}
                  loading="lazy"
                  fill
                  className="aspect-square w-full rounded-lg bg-gray-100 object-cover p-2"
                />
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold text-gold-700">{brand_name}</p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {name}
            </h1>
            <p className="mt-1 text-xs text-gray-500">SKU: {sku}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(hasDiscount ? discount : regular)}
            </span>
            {hasDiscount && (
              <del className="text-lg text-gray-400">
                {formatPrice(regular)}
              </del>
            )}
          </div>

          <p
            className={`text-sm font-medium ${outOfStock ? "text-gray-500" : "text-green-700"}`}
          >
            {outOfStock ? "Out of stock" : "In stock"}
          </p>

          {color && (
            <p className="text-sm text-gray-600">
              Color: <span className="font-medium text-gray-900">{color}</span>
            </p>
          )}

          <div className="flex items-center gap-3">
            <Cartbutton
              product={product}
              disabled={outOfStock}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-yellow-500 font-semibold text-gray-900 hover:bg-yellow-300 transition-all duration-150 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
            >
              <ShoppingCart aria-hidden="true" className="size-5" />
              Add to cart
            </Cartbutton>

            {user && (
              <WishlistListButton
                name={name}
                id={id}
                isLiked={isLike}
                className="relative z-0 h-12 w-12 right-auto top-auto"
              />
            )}
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h2 className="mb-2 font-semibold text-gray-900">Description</h2>
            <p className="text-sm leading-6 text-gray-600">{description}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Product;
