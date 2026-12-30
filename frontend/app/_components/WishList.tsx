import { ArrowRight, Heart } from "lucide-react";
import { Product } from "../_helpers/types";
import ProductCard from "./ProductCard";

type Props = {
  products: Product[];
};

function WishList({ products }: Props) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}

export default WishList;
