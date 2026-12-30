import CheckoutForm from "@/app/_components/CheckoutForm";
import CheckoutSummary from "@/app/_components/CheckoutSummary";
import { getCurrentUser } from "@/app/_lib/auth";

async function Checkout() {
  const { name, email, phone } = await getCurrentUser();

  return (
    <div className="grid w-full grid-cols-1 gap-4 px-2 py-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <CheckoutForm user={{ name, email, phone }} />
      </div>

      <aside className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <CheckoutSummary />
      </aside>
    </div>
  );
}

export default Checkout;
