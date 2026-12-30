import Link from "next/link";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
        {/* Success Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 size={42} className="text-green-600" />
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Payment Successful!
        </h1>

        <p className="mb-8 text-gray-500">
          Thank you for your purchase. Your payment has been submitted
          successfully.
        </p>

        {/* Confirmation Details */}
        <div className="mb-8 rounded-xl bg-gray-50 p-5 text-left">
          <div className="flex items-center gap-3">
            <Package className="text-yellow-600" size={24} />

            <div>
              <p className="font-semibold text-gray-900">What&apos;s next?</p>

              <p className="text-sm text-gray-500">
                You can track your order from your account.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/orders"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-gray-900 transition hover:bg-yellow-400"
          >
            View My Orders
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/products"
            className="flex flex-1 items-center justify-center rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
