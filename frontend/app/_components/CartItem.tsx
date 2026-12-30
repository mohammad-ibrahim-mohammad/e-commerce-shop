import Image from "next/image";
import type { CartItem as CartItemType } from "../_store/slices/cartSlice";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { Product } from "../_helpers/types";
import { useAppDispatch } from "../_store/hooks";
import { addItem, removeItem } from "@/app/_store/slices/cartSlice";
import { formatPrice } from "../_helpers/constants";

function CartItem({ item }: { item: CartItemType }) {
  const dispatch = useAppDispatch();

  const regular = Number(item.regular_price);
  const discount =
    item.discount_price === null ? null : Number(item.discount_price);

  const price = discount !== null && discount < regular ? discount : regular;

  return (
    <article
      key={item.id}
      className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
    >
      <Link
        href={`/products/${item.id}`}
        className="flex aspect-square w-full shrink-0 items-center justify-center rounded-lg bg-gray-50 p-4 sm:size-28 relative"
      >
        {item.images[0] && (
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}/images/products/${item.images[0]}`}
            alt={item.name}
            fill
            className="size-full object-cover"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-yellow-700">
            {item.brand_name}
          </p>

          <Link
            href={`/products/${item.id}`}
            className="mt-1 block font-semibold text-gray-900 hover:text-yellow-700"
          >
            {item.name}
          </Link>

          {item.color && (
            <p className="mt-1 text-sm text-gray-500">Color: {item.color}</p>
          )}

          <p className="mt-2 font-semibold text-gray-900">
            {formatPrice(price)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
          <div className="flex items-center rounded-lg border border-gray-200">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => dispatch(removeItem(item.id))}
              className="p-2 text-gray-600 transition hover:bg-gray-100"
            >
              <Minus className="size-4" />
            </button>

            <span className="min-w-9 text-center text-sm font-semibold">
              {item.quantity}
            </span>

            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => dispatch(addItem(item as Product))}
              className="p-2 text-gray-600 transition hover:bg-gray-100"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <p className="font-bold text-gray-900">
            {formatPrice(price * item.quantity)}
          </p>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
