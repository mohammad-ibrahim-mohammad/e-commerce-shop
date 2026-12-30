"use client";

import Field from "@/app/_components/FormField";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { CheckoutFormState, ShippingInfo, User } from "../_helpers/types";
import { checkout } from "../_lib/actions";
import { useAppDispatch } from "../_store/hooks";
import { addInfo } from "../_store/slices/checkoutSlice";

interface Props {
  user: Partial<User>;
}
function CheckoutForm({ user }: Props) {
  const [state, action, pending] = useActionState(
    checkout,
    {} as CheckoutFormState,
  );

  const values: Partial<ShippingInfo> = state.values || user;

  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!state.ok || !state.values) return;

    dispatch(addInfo(state.values));
    router.push("/checkout/review");
  }, [state, dispatch, router]);

  return (
    <form className="w-full" action={action}>
      <h2 className="mb-6 border-b border-gray-200 pb-4 text-xl font-bold tracking-tight sm:text-2xl">
        Shipping information
      </h2>

      <div className="mb-8 flex flex-col gap-5">
        <Field
          label="Full Name"
          name="name"
          autoComplete="name"
          defaultValue={values.name}
          error={state.errors?.name}
        />

        <Field
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          error={state.errors?.email}
        />

        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={values.phone}
          error={state.errors?.phone}
        />

        <Field
          label="Shipping Address"
          name="address"
          autoComplete="street-address"
          defaultValue={values.address}
          error={state.errors?.address}
        />
      </div>

      <button
        disabled={pending}
        className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-yellow-500 py-3 text-base font-semibold text-gray-900 shadow-sm transition-all duration-150 hover:bg-yellow-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Processing..." : "Continue to review"}

        <span className="transition-transform duration-150 group-hover:translate-x-1">
          <ArrowRight className="size-5" />
        </span>
      </button>
    </form>
  );
}

export default CheckoutForm;
