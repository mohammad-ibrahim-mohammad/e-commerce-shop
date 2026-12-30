"use client";

import CartItem from "@/app/_components/CartItem";
import { Product } from "@/app/_helpers/types";
import { useAppDispatch, useAppSelector } from "@/app/_store/hooks";
import { addItem, removeItem } from "@/app/_store/slices/cartSlice";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

function Cart() {
  const cart = useAppSelector((state) => state.cart.cart);
  const dispatch = useAppDispatch();

  const subtotal = cart.reduce((total, item) => {
    const regular = Number(item.regular_price);
    const discount =
      item.discount_price === null ? null : Number(item.discount_price);

    const price = discount !== null && discount < regular ? discount : regular;

    return total + price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
        <ShoppingBag className="mb-4 size-14 text-gray-300" />

        <h2 className="text-xl font-semibold text-gray-900">
          Your cart is empty
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-lg bg-yellow-500 px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-yellow-400"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

        <div className="mt-6 space-y-4 border-b border-gray-100 pb-5">
          <div className="flex justify-between text-sm text-gray-600">
            <span>
              Items ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span>Shipping</span>
            <span className="font-medium text-green-600">Free</span>
          </div>
        </div>

        <div className="flex justify-between py-5 text-lg font-bold text-gray-900">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <Link href="/checkout">
          <button className="w-full rounded-lg bg-yellow-500 py-3 text-sm font-bold text-gray-900 transition hover:bg-yellow-400">
            Proceed to checkout
          </button>
        </Link>

        <Link
          href="/products"
          className="mt-4 block text-center text-sm font-medium text-gray-500 transition hover:text-yellow-700"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}

export default Cart;
