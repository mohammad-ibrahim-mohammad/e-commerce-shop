"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const PaginationButton =
  "flex gap-2 items-center px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 hover:cursor-pointer text-sm font-medium transition-all duration-200 rounded-xl disabled:bg-gray-50 disabled:shadow-0 disabled:cursor-not-allowed disabled:text-gray-400";

function ProductsPagination({
  productsCount,
  pagesCount,
  fromPage,
  toPage,
}: {
  productsCount: number;
  pagesCount: number;
  fromPage: number;
  toPage: number;
}) {
  console.log("pages count: ", pagesCount);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const page = Number(searchParams.get("page") || 1);

  function handleNext() {
    const params = new URLSearchParams(searchParams.toString());
    const nextPage = page + 1;

    params.set("page", String(nextPage));
    router.push(`${pathname}?${params.toString()}`);
  }
  function handlePervious() {
    const params = new URLSearchParams(searchParams.toString());
    const previousPage = page - 1;

    if (previousPage > 0) params.set("page", String(previousPage));

    router.push(`${pathname}?${params.toString()}`);
  }

  function handleMoveTo(val: number) {
    const params = new URLSearchParams(searchParams.toString());
    console.log("move to ", val);

    params.set("page", String(val));
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex items-center justify-between w-full">
      <div className="text-sm font-semibold text-gray-600">
        <p>
          Showing {fromPage}-{toPage} of {productsCount} Products
        </p>
      </div>
      <div className="flex gap-1 items-center">
        <button
          onClick={handlePervious}
          disabled={page <= 1}
          className={PaginationButton}
        >
          <ArrowLeft size={18} /> <span>Pervious</span>
        </button>
        <div className="flex items-center gap-1">
          {Array.from({ length: pagesCount }, (_, i) => i + 1).map((item) => (
            <button
              onClick={() => handleMoveTo(item)}
              key={item}
              className={`${+page === item ? "bg-yellow-400" : "bg-white"} py-2 px-4 border border-gray-200 text-sm rounded-lg hover:cursor-pointer hover:bg-gray-50 transition-all duration-200 font-semibold`}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          onClick={handleNext}
          disabled={page >= pagesCount}
          className={PaginationButton}
        >
          <span>Next</span> <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default ProductsPagination;
