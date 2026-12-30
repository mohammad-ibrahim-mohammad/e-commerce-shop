import Link from "next/link";
import { Heart, ImageOff, ShoppingCart } from "lucide-react";

import Cartbutton from "./CartButton";

import { Product } from "../_helpers/types";
import Image from "next/image";
import { getCurrentUser } from "../_lib/auth";
import { getProductLikes, isLikedProduct } from "../_lib/data-service";
import WishlistListButton from "./WishlistButton";

type Props = {
  product: Product;
};

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );

async function ProductCard({ product }: Props) {
  const { id, name, brand_name, color, quantity, images } = product;
  const regular = Number(product.regular_price);
  const discount =
    product.discount_price === null ? null : Number(product.discount_price);
  const hasDiscount = discount !== null && discount < regular;
  const outOfStock = quantity <= 0;
  const image = images[0];

  const user = await getCurrentUser();
  let isLiked = false;
  if (user) {
    isLiked = await isLikedProduct({ productId: product.id });
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-yellow-bg-yellow-500 hover:shadow-md">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-gray-100 p-4">
        {image ? (
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}/images/products/${image}`}
            alt={name}
            fill
            loading="lazy"
            className={`h-full w-full object-cover ${outOfStock ? "opacity-50" : ""}`}
          />
        ) : (
          <ImageOff aria-hidden="true" className="size-10 text-gray-300" />
        )}

        {outOfStock ? (
          <span className="absolute left-3 top-3 rounded-md bg-gray-700 px-2 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        ) : hasDiscount ? (
          <span className="absolute left-3 top-3 rounded-md bg-yellow-500 px-2 py-1 text-xs font-bold text-gray-900">
            -{Math.round((1 - discount / regular) * 100)}%
          </span>
        ) : null}

        {user && (
          <WishlistListButton name={name} id={product.id} isLiked={isLiked} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-semibold text-yellow-700">{brand_name}</p>
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">
          <Link
            href={`/products/${id}`}
            className="after:absolute after:inset-0"
          >
            {name}
          </Link>
        </h3>
        {color && <p className="text-xs text-gray-500">{color}</p>}

        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(hasDiscount ? discount : regular)}
          </span>
          {hasDiscount && (
            <del className="text-sm text-gray-400">{formatPrice(regular)}</del>
          )}
        </div>

        <Cartbutton
          product={product}
          disabled={outOfStock}
          className="relative z-10 mt-2 flex h-10 items-center justify-center gap-2 rounded-lg bg-yellow-400 text-sm font-semibold text-gray-900 hover:bg-yellow-500 hover:cursor-pointer transition-all duration-150 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
        >
          <ShoppingCart aria-hidden="true" className="size-4" />
          {outOfStock ? "Out of stock" : "Add to cart"}
        </Cartbutton>
      </div>
    </article>
  );
}

export default ProductCard;
