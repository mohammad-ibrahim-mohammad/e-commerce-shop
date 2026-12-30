import OrderItem from "@/app/_components/OrderItem";
import { OrderItemType } from "@/app/_helpers/types";
import { getCurrentUserOrders } from "@/app/_lib/data-service";

async function Orders() {
  const orders: OrderItemType[] = await getCurrentUserOrders();

  if (!orders.length) return <p className="">There is no orders yeat.</p>;

  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>
        <p className="mt-2 text-sm text-slate-500">
          Track active laptop shipments, inspect order breakdowns, and access
          invoices.
        </p>
      </header>

      <ul className="flex flex-col gap-6">
        {orders.map((item) => (
          <OrderItem key={item.id} order={item} />
        ))}
      </ul>
    </>
  );
}

export default Orders;
