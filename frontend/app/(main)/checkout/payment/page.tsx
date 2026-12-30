"use client";

import { useAppSelector } from "@/app/_store/hooks";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "@/app/_components/PaymentForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

function PaymentPage() {
  const clientSecret = useAppSelector((state) => state.payment.clientSecret);

  if (!clientSecret) {
    return <p>Payment session not found. Please try again.</p>;
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-3xl font-bold">Complete Your Payment</h1>

      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <PaymentForm />
      </Elements>
    </div>
  );
}

export default PaymentPage;
