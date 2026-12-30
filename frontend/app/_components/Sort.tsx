"use client";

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

    if (value) params.set("sort", value);
    else params.delete("sort");

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="mb-6 flex items-center justify-between rounded bg-white p-4 shadow-sm">
      <select
        value={sort}
        onChange={(e) => handleSort(e.target.value)}
        className="rounded border bg-gray-50 px-4 py-2 focus:ring-0"
      >
        {sortBy.map((option) => (
          <option key={option.value} value={option.value}>
            Sort by {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Sort;
