import { type OrderItemType } from "@/app/_helpers/types";
import { getOrderDetails } from "@/app/_lib/data-service";
import { ArrowLeft, Car } from "lucide-react";
import Link from "next/link";

type Props = {
  params: { orderId: number };
};

async function OrderDetailsPage({ params }: Props) {
  const { orderId } = params;
  const order: OrderItemType = await getOrderDetails(orderId);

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
    <div>
      <Link
        href={"/orders"}
        className="flex items-center gap-2 text-md font-semibold text-gray-600 hover:text-gray-800 transition-all duration-150 mb-6"
      >
        <ArrowLeft className="size-5" /> <span>Back to My Orders</span>
      </Link>
      <div>
        <div className="flex items-center gap-6">
          <h2 className="text-4xl font-bold text-slate-900">
            Order #{order.id}
          </h2>
          <p
            className={`flex items-center gap-1 border px-2 py-1 rounded-full w-fit h-fit ${statusStyle}`}
          >
            <Car className="size-3 lg:size-4" />
            <span className="text-[0.65rem] lg:text-xs capitalize">
              {order.status}
            </span>
          </p>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Placed on December 25, 2026 · Estimated delivery December 29, 2026
        </p>
      </div>

      <div className="border border-gray-200 px-8 py-6 rounded-xl bg-white">
        <p className="flex items-center justify-center gap-2">
          <Car /> <span className="text-xl font-semibold">Shipment Status</span>
        </p>
      </div>
    </div>
  );
}
export default OrderDetailsPage;
