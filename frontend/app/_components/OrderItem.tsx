import { ArrowRight, Car } from "lucide-react";
import { formatDate, formatPrice } from "../_helpers/constants";
import { OrderItemType } from "../_helpers/types";
import CheckoutItem from "./CheckoutItem";
import Link from "next/link";

type Props = {
  order: OrderItemType;
};

// ("pending", "paid", "shipped", "delivered", "cancelled");
function OrderItem({ order }: Props) {
  const statusStyles: Record<string, string> = {
    pending: "bg-orange-100 text-orange-700 border-orange-200",
    paid: "bg-green-100 text-green-700 border-green-200",
    shipped: "bg-blue-100 text-blue-700 border-blue-200",
    delivered: "bg-gray-100 text-gray-700 border-gray-200",
    cancelled: "bg-red-100 text-red-700 border-red-200",
  };

  const statusStyle =
    statusStyles[order.status] ?? "bg-gray-100 text-gray-700 border-gray-200";
  return (
    <li className="border border-gray-200 px-8 py-6 bg-white rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 mb-6">
        <div className="flex gap-4 lg:gap-8">
          <div className="sm:text-sm">
            <p className="text-xs lg:text-sm font-normal text-gray-700">
              Order Number
            </p>
            <p className="text-sm lg:text-md font-semibold">#{order.id}</p>
          </div>
          <div className="">
            <p className="text-xs lg:text-sm font-normal text-gray-700">
              Date Placed
            </p>
            <p className="text-sm lg:text-md font-semibold">
              {formatDate(order.created_at)}
            </p>
          </div>
          <div className="">
            <p className="text-xs lg:text-sm font-normal text-gray-700">
              Ship To
            </p>
            <p className="text-sm lg:text-md font-semibold">
              {order.shipping_address}
            </p>
          </div>
          <div className="">
            <p className="text-xs lg:text-sm font-normal text-gray-700">
              Total
            </p>
            <p className="text-sm lg:text-md font-semibold">
              {formatPrice(order.total_price)}
            </p>
          </div>
        </div>

        <p
          className={`flex items-center gap-1 border px-2 py-1 rounded-full w-fit h-fit ${statusStyle}`}
        >
          <Car className="size-3 lg:size-4" />
          <span className="text-[0.65rem] lg:text-xs capitalize">
            {order.status}
          </span>
        </p>
      </div>
      <ul className="divide-y divide-gray-200 border-t border-t-gray-200 py-4">
        {order.order_items.map((orderItem) => (
          <CheckoutItem key={orderItem.id} item={orderItem} />
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:items-between border-t border-t-gray-200 pt-4 items-center">
        <p className="text-sm text-gray-600 font-semibold">
          Estimated delivery: Dec 29, 2026 via DHL Express
        </p>

        <div className="grid grid-cols-1 gap-2 lg:flex lg:justify-end">
          <button className="text-[0.9rem] border border-gray-200 py-1 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-gray-100 transition-all duration-200 w-40">
            Track Shipment
          </button>

          <Link
            href={`/orders/${order.id}`}
            className="text-sm bg-yellow-500 py-2 px-4  rounded-lg hover:cursor-pointer hover:bg-yellow-400 transition-all duration-200 flex items-center gap-1 font-bold w-50 justify-center"
          >
            <span className="">View Order Details</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </li>
  );
}

export default OrderItem;
