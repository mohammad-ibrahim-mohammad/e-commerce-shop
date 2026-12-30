"use client";

import { useRouter } from "next/navigation";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RouteError({ error, reset }: Props) {
  const router = useRouter();

  return (
    <div
      role="alert"
      className="rounded-xl bg-card p-8 text-center shadow-sm max-w-5xl mx-auto "
    >
      <h1 className="text-xl font-semibold text-brand-950">
        This page didn’t load
      </h1>

      <p className="mt-2 text-sm leading-6 text-brand-600">
        {error instanceof Error
          ? error.message
          : "Something went wrong while loading the shop."}
      </p>

      <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="rounded-lg border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
        >
          Back to home
        </button>

        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-gold-700 px-5 py-2.5 text-sm font-semibold text-gold-50 transition-colors hover:bg-gold-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
