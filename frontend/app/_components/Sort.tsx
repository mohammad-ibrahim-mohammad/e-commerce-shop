"use client";

import { ArrowDownWideNarrow, ChevronDown } from "lucide-react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

interface SortOption {
  value: string;
  label: string;
}
const sortBy: SortOption[] = [
  { value: "regular_price", label: "Sort by price (Low to High)" },
  { value: "-regular_price", label: "Sort by price (High to Low)" },

  { value: "name", label: "Sort by name (A to Z)" },
  { value: "-name", label: "Sort by name (Z to A)" },

  { value: "-created_at", label: "Newest first" },
  { value: "created_at", label: "Oldest first" },
];

function Sort() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sort = searchParams.get("sort") || "";

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("sort", value);
      params.set("page", "1");
    } else params.delete("sort");

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="relative">
      <select
        value={sort}
        onChange={(e) => handleSort(e.target.value)}
        className="appearance-none rounded-full border border-gray-200 bg-white pl-10 pr-10 py-2 text-sm font-medium outline-none transition-all duration-200 hover:border-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 cursor-pointer"
      >
        {sortBy.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ArrowDownWideNarrow
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
      />

      <ChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
      />
    </div>
  );
}

export default Sort;
