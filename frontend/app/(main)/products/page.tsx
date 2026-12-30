import ProductsList from "@/app/_components/ProductsList";
import Sort from "@/app/_components/Sort";
import { Product } from "@/app/_helpers/types";
import { getProducts } from "@/app/_lib/data-service";

interface Props {
  searchParams: Promise<{ sort?: string }>;
}
async function Products({ searchParams }: Props) {
  const { sort = "" } = await searchParams;
  const products: Product[] = await getProducts({ sort });
  return (
    <div>
      <Sort />
      <ProductsList products={products} />
    </div>
  );
}

export default Products;
