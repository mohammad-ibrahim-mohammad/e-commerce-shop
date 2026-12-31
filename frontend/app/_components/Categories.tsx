"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CategoryType } from "../_helpers/types";

type Props = {
  categories: CategoryType[];
};
const CategoryButton =
  "px-4 py-2 rounded-3xl text-xs font-semibold border border-gray-200 shadow-xs flex gap-2 items-center justify-center hover:cursor-pointer hover:bg-gray-100 transition-all duration-200 whitespace-nowrap shrink-0";

function Categories({ categories }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const activeCategory = searchParams.get("category") || "";

  function handleSelectCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("category", value);
      params.set("page", "1");
    } else params.delete("category");

    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <ul className="flex flex-wrap items-center gap-3 py-2">
      <button
        className={`${activeCategory === "" ? "bg-yellow-400" : ""} ${CategoryButton}`}
        onClick={() => handleSelectCategory("")}
      >
        <span>All Products</span> <span>(12)</span>
      </button>

      <CategoriesList
        categories={categories}
        activeCategory={activeCategory}
        handleSelectCategory={handleSelectCategory}
      />
    </ul>
  );
}

function CategoriesList({
  categories,
  activeCategory,
  handleSelectCategory,
}: {
  categories: CategoryType[];
  activeCategory: string;
  handleSelectCategory: (id: string) => void;
}) {
  return (
    <>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`${activeCategory === `${category.id}` ? "bg-yellow-400" : ""} ${CategoryButton}`}
          onClick={() => handleSelectCategory(String(category.id))}
        >
          <span>{category.name}</span> <span>(4)</span>
        </button>
      ))}
    </>
  );
}

export default Categories;
