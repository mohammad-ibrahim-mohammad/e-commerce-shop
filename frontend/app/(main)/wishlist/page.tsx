import WishList from "@/app/_components/WishList";
import { type Product } from "@/app/_helpers/types";
import { getCurrentUser } from "@/app/_lib/auth";
import { getLikedProducts } from "@/app/_lib/data-service";
import { ArrowRight, Heart } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";
import ProductsList from "@/app/_components/ProductsList";

async function Wishlist() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const products: Product[] = await getLikedProducts();

  if (!products.length)
    return (
      <div className="flex flex-col items-center justify-center gap-4 bg-white border border-gray-200 px-8 py-6 rounded-2xl mx-auto max-w-3xl">
        <Heart className="bg-orange-100 p-2 rounded-full size-9 md:size-11 border border-orange-300" />
        <p className="text-2xl font-semibold">Your wishlist is empty.</p>
        <p className="text-sm text-gray-600 font-medium">
          Save your favorite products and find them here whenever you&apos;re
          ready.
        </p>
        <Link
          href={"/products"}
          className="font-semibold px-6 py-4 bg-yellow-400 rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-500 hover:cursor-pointer transition-all duration-200 mt-2"
        >
          <span>Explore Products</span> <ArrowRight className="size-4" />
        </Link>
      </div>
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-xl md:text-4xl font-bold flex items-center gap-4 mb-3">
            <Heart className="bg-orange-100 p-2 rounded-full size-9 md:size-11 border border-orange-300" />
            My Wishlist
          </h2>
          <p className="text-sm md:text-md text-gray-600 font-semibold">
            Your favorite products, all in one place.
          </p>
        </div>
        <p className="bg-white px-2 md:px-4 py-1 text-xs md:text-md text-gray-700 w-fit h-fit rounded-full border border-gray-200 font-semibold shadow-xs">
          6 items saved
        </p>
      </div>
      <div className="border-t border-t-gray-200 pt-10">
        <ProductsList products={products} />
      </div>
    </div>
  );
}
export default Wishlist;
