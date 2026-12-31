import CheckoutItem from "@/app/_components/CheckoutItem";
import { type OrderDetailsType } from "@/app/_helpers/types";
import { getOrderDetails } from "@/app/_lib/data-service";
import {
  ArrowLeft,
  CalendarDays,
  Car,
  CreditCard,
  Laptop,
  MapPin,
  Package,
  UserRound,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";

type Props = {
  params: { orderId: number };
};

async function OrderDetailsPage({ params }: Props) {
  const { orderId } = params;
  const order: OrderDetailsType = await getOrderDetails(orderId);

  const statusStyles: Record<string, string> = {
    pending: "bg-orange-50 text-orange-700 border-orange-200",
    paid: "bg-green-50 text-green-700 border-green-200",
    shipped: "bg-blue-50 text-blue-700 border-blue-200",
    delivered: "bg-gray-100 text-gray-700 border-gray-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
  };

  const statusStyle =
    statusStyles[order.status] ?? "bg-gray-100 text-gray-700 border-gray-200";

  const itemsCount = order.order_items.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12">
    
      <Link
        href="/orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
      >
        <ArrowLeft className="size-4" />
        Back to My Orders
      </Link>

     
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Order #{order.id}
            </h1>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusStyle}`}
            >
              <span className="size-1.5 rounded-full bg-current" />
              {order.status}
            </span>
          </div>

          <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays className="size-4" />
            Placed on December 25, 2026
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-yellow-50 px-4 py-3">
          <Package className="size-6 text-yellow-600" />

          <div>
            <p className="text-lg font-bold text-gray-900">
              {itemsCount} items
            </p>
            <p className="text-xs text-gray-500">In this order</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
            <Car className="size-5" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">Shipment Status</h2>
            <p className="text-sm text-gray-500">
              Current status of your order
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Your order is currently</p>
          <p className="mt-1 text-base font-semibold capitalize text-gray-900">
            {order.status}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
              <Laptop className="size-5" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Items in This Order
              </h2>
              <p className="text-sm text-gray-500">
                Products included in your purchase
              </p>
            </div>
          </div>

          <span className="rounded-full bg-gray-100 px-3 py-1.5 text-sm font-semibold text-gray-600">
            {itemsCount} items
          </span>
        </div>

        <ul className="divide-y divide-gray-200 border-t border-gray-200">
          {order.order_items.map((orderItem) => (
            <CheckoutItem key={orderItem.id} item={orderItem} />
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <MapPin className="size-5" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Shipping Information
              </h2>
              <p className="text-sm text-gray-500">Delivery details</p>
            </div>
          </div>

          <div className="space-y-5 border-t border-gray-100 pt-5">
            <div className="flex gap-3">
              <UserRound className="mt-0.5 size-4 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs font-medium text-gray-500">Recipient</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {order.shipping_name}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Shipping Address
                </p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-gray-900">
                  {order.shipping_address}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Email Address
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                  {order.shipping_email}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Phone Number
                </p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {order.shipping_phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CreditCard className="size-5" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Payment Information
              </h2>
              <p className="text-sm text-gray-500">
                Payment details for this order
              </p>
            </div>
          </div>

          <div className="space-y-5 border-t border-gray-100 pt-5">
            <div>
              <p className="text-xs font-medium text-gray-500">
                Payment Method
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gray-900">
                <CreditCard className="size-4 text-gray-400" />
                Visa ending in 4242
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Payment Status
              </p>
              <p className="mt-1 text-sm font-semibold capitalize text-gray-900">
                {order.status === "paid" ||
                order.status === "shipped" ||
                order.status === "delivered"
                  ? "Paid"
                  : order.status === "cancelled"
                    ? "Cancelled"
                    : "Pending"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OrderDetailsPage;
