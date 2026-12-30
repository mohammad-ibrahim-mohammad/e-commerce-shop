"use client";
import CheckoutItem from "@/app/_components/CheckoutItem";
import { formatPrice } from "@/app/_helpers/constants";
import { Order, ShippingInfo } from "@/app/_helpers/types";
import { createOrder, createPaymentIntent } from "@/app/_lib/actions";
import { useAppDispatch, useAppSelector } from "@/app/_store/hooks";
import { CartItem } from "@/app/_store/slices/cartSlice";
import { addClientSecret } from "@/app/_store/slices/paymentSlice";
import { ArrowRight, Car, Laptop, Loader2, Lock, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

function Review() {
  const shippingInfo = useAppSelector((state) => state.checkout.shippingInfo);
  const cart = useAppSelector((state) => state.cart.cart);

  const totalItemsPrice = cart.reduce(
    (acc, item) => acc + Number(item.regular_price) * Number(item.quantity),
    0,
  );
  const totalDiscount = cart.reduce(
    (acc, item) =>
      acc + Number(item.discount_price || 0) * Number(item.quantity),
    0,
  );

  const totalItems = cart.reduce((acc, item) => acc + Number(item.quantity), 0);

  const totalPrice = totalItemsPrice - totalDiscount;

  const orderProducts = cart.map((item) => {
    return { id: Number(item.id), quantity: Number(item.quantity) };
  });

  const order: Order = {
    name: shippingInfo.name || "",
    email: shippingInfo.email || "",
    phone: shippingInfo.phone || "",
    address: shippingInfo.address || "",
    products: orderProducts || [],
  };

  return (
    <div>
      <h2 className="text-5xl font-bold mb-4">Review Your Order</h2>
      <p className="text-md text-gray-600 font-semibold mb-10">
        Confirm your shipping destination and laptop configuration before
        proceeding to payment.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ShippingInformation shippingInfo={shippingInfo} />
        <div className="lg:row-span-2">
          <CartInformation cart={cart} />
        </div>

        <OrderSummary
          totalItems={totalItems}
          totalItemsPrice={totalItemsPrice}
          totalDiscount={totalDiscount}
          totalPrice={totalPrice}
          order={order}
        />
      </div>
    </div>
  );
}

export default Review;

function OrderSummary({
  totalItems,
  totalItemsPrice,
  totalDiscount,
  totalPrice,
  order,
}: {
  totalItems: number;
  totalItemsPrice: number;
  totalDiscount: number;
  totalPrice: number;
  order: Order;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const dispatch = useAppDispatch();

  function handleCreateOrder() {
    startTransition(async () => {
      try {
        const newOrder = await createOrder({ userOrder: order });

        const clientSecret = await createPaymentIntent(newOrder.id);

        dispatch(addClientSecret(clientSecret));

        router.push("/checkout/payment");
      } catch (err) {
        console.error(err);
      }
    });
  }
  return (
    <div className="bg-white border border-gray-200 px-8 py-6 rounded-xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-xl font-semibold">Order Summary</p>
        <p className="bg-gray-100 py-1 px-4 rounded-full text-sm text-gray-500 font-bold">
          {totalItems || 0} items
        </p>
      </div>
      <div className="border-t border-t-gray-200 pt-4 flex flex-col gap-4 mb-6">
        <div className="flex justify-between items-center">
          <p className="text-md font-semibold">Subtotal</p>
          <p className="font-semibold text-sm">
            {formatPrice(totalItemsPrice)}
          </p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-md font-semibold">Shipping (Insured Express)</p>
          <p className="font-bold text-sm text-emerald-600">Free</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-md font-semibold">Discount (GOLD150)</p>
          <p className="font-bold text-sm text-emerald-600">
            -{formatPrice(totalDiscount)}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-t-gray-200 py-4 mb-6">
        <p className="text-xl font-semibold">Total</p>
        <p className="text-3xl font-semibold">{formatPrice(totalPrice)}</p>
      </div>

      <button
        onClick={handleCreateOrder}
        disabled={isPending}
        className="bg-yellow-500 w-full py-4 text-xl font-bold flex items-center justify-center gap-2 rounded-lg hover:bg-yellow-400 hover:cursor-pointer mb-4 transition-all duration-200 active:bg-yellow-400"
      >
        {isPending ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>Creating Order...</span>
          </>
        ) : (
          <>
            <span>Proceed to Payment</span>
            <ArrowRight size={18} />
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-2 text-sm text-gray-600 font-semibold">
        <Lock size={14} /> <span>Secure 256-bit SSL encrypted checkout</span>
      </p>
    </div>
  );
}

function CartInformation({ cart }: { cart: CartItem[] }) {
  return (
    <div className="bg-white border border-gray-200 px-8 py-6 rounded-xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="flex items-center gap-2">
          <Laptop />
          <span className="text-xl font-semibold">Your Items</span>
        </p>
        <button className="border-b border-b-gray-800 text-md text-gray-600 font-semibold hover:cursor-pointer">
          Edit Cart
        </button>
      </div>

      <ul className="border-t border-t-gray-200 pt-4 flex flex-col justify-center gap-2">
        {cart.map((item) => (
          <CheckoutItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

function ShippingInformation({
  shippingInfo,
}: {
  shippingInfo: Partial<ShippingInfo>;
}) {
  return (
    <div className="border border-gray-200 px-8 py-6 bg-white rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="flex items-center gap-4">
          <Car size={28} />

          <span className="text-xl font-medium">Shipping Information</span>
        </h3>
        <button className="flex border border-gray-300 px-3 py-2 items-center justify-center gap-2 rounded-lg hover:bg-gray-100 hover:cursor-pointer transition-all duration-200 font-semibold text-md">
          <Pencil size={16} />
          <span>Edit</span>
        </button>
      </div>
      <div className="grid grid-cols-2 border-t border-t-gray-200 pt-4 gap-y-4 text-md font-semibold">
        <div>
          <p className="text-gray-600">Full Name</p>
          <p className="text-lg">{shippingInfo.name}</p>
        </div>
        <div>
          <p className="text-gray-600">Email</p>
          <p className="text-lg">{shippingInfo.email}</p>
        </div>
        <div>
          <p className="text-gray-600">Phone</p>
          <p className="text-lg">{shippingInfo.phone}</p>
        </div>
        <div>
          <p className="text-gray-600">Address</p>
          <p className="text-lg">{shippingInfo.address}</p>
        </div>
      </div>
    </div>
  );
}
