"use client";
import { Truck } from "lucide-react";
import { useAppSelector } from "../_store/hooks";
import CheckoutItem from "./CheckoutItem";

function CheckoutSummary() {
  const cart = useAppSelector((state) => state.cart.cart);
  const totalPrice = cart.reduce(
    (total, item) => total + item.regular_price * item.quantity,
    0,
  );

  return (
    <div className="flex flex-col gap-5">
      <h2 className="border-b border-gray-200 pb-4 text-xl font-bold tracking-tight text-gray-900">
        Order Summary
      </h2>

      <ul className="max-h-96 divide-y divide-gray-200 overflow-y-auto pr-2">
        {cart.map((item) => (
          <CheckoutItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Truck size={22} strokeWidth={2} aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold leading-tight text-emerald-800">
            Shipping is free!
          </p>
          <p className="mt-1 text-sm text-emerald-700">
            Your order ships at no extra cost.
          </p>
        </div>
      </div>

      <div className="flex items-baseline justify-between pt-5 border-t border-gray-200">
        <span className="text-lg font-semibold text-gray-700">Total</span>
        <span className="text-2xl font-bold tabular-nums text-gray-900">
          ${totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default CheckoutSummary;
