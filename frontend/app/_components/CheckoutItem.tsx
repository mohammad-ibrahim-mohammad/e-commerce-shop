import { ImageOff } from "lucide-react";
import Image from "next/image";
import { Order_ItemsItemType } from "../_helpers/types";
import type { CartItem } from "../_store/slices/cartSlice";
import { formatPrice } from "../_helpers/constants";

type CheckoutItemProps = {
  item: CartItem | Order_ItemsItemType;
};

function CheckoutItem({ item }: CheckoutItemProps) {
  const unitPrice =
    "unit_price" in item
      ? Number(item.unit_price)
      : Number(item.regular_price) - Number(item.discount_price ?? 0);

  const totalPrice = unitPrice * item.quantity;
  return (
    <li className="flex items-center gap-4 py-4 ">
      <div className="relative sm:size-18 lg:size-20 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white flex items-center justify-center">
        {item.images.length ? (
          <Image
            src={
              item.images.length
                ? `${process.env.NEXT_PUBLIC_API_URL}/images/products/${item.images[0]}`
                : "hero-laptop.svg"
            }
            alt={item.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          <ImageOff className="size-10 text-gray-300" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm lg:text-md truncate font-medium text-gray-900">
          {item.name}
        </p>
        <p className="text-xs lg:text-sm text-gray-500">{item.description}</p>
      </div>

      <div className="flex flex-col gap-1 items-end">
        <p className="font-bold tabular-nums text-gray-700 text-md lg:text-lg">
          {formatPrice(totalPrice)}
        </p>

        <p className="text-gray-500 text-sm lg:text-md font-medium">
          Qty: {item.quantity} · {formatPrice(unitPrice)} each
        </p>
      </div>
    </li>
  );
}

export default CheckoutItem;
