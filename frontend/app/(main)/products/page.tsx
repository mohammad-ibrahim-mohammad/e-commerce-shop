import Categories from "@/app/_components/Categories";
import ProductsList from "@/app/_components/ProductsList";
import ProductsPagination from "@/app/_components/ProductsPagination";
import Sort from "@/app/_components/Sort";
import {
  getCategories,
  getProducts,
  getProductsLength,
} from "@/app/_lib/data-service";

interface Props {
  searchParams: Promise<{
    sort?: string;
    category?: string;
    page?: string;
    limit?: string;
  }>;
}
async function Products({ searchParams }: Props) {
  const {
    sort = "",
    category = "",
    page = "1",
    limit = "5",
  } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts({ sort, categoryId: category, page, limit }),
    getCategories(),
  ]);

  const productsCount = await getProductsLength();
  const pagesCount = Math.ceil(productsCount / +limit);

  const productsPerPage = products.length > limit ? limit : products.length;

  const fromPage = (+page - 1) * +limit + 1;
  const toPage = fromPage + productsPerPage - 1;
  return (
    <div>
      <div className="mb-6 grid grid-cols-1 md:grid-cols-[1fr_auto]  md:items-start gap-4 rounded-2xl border-y border-y-gray-200 px-6 py-4">
        <Categories categories={categories} />
        <Sort />
      </div>
      <ProductsList products={products} />

      <div className="flex justify-end mt-8">
        <ProductsPagination
          productsCount={productsCount}
          pagesCount={pagesCount}
          fromPage={fromPage}
          toPage={toPage}
        />
      </div>
    </div>
  );
}

export default Products;
