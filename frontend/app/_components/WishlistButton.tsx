"use client";

import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { likeToggle } from "../_lib/actions";

function WishlistListButton({
  name,
  id,
  isLiked = false,
  className,
}: {
  name: string;
  id: number;
  isLiked: boolean;
  className?: string;
}) {
  const [isPending, startTransition] = useTransition();

  const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(isLiked);

  function handleLikeToggle() {
    startTransition(async () => {
      setOptimisticIsLiked(!optimisticIsLiked);
      await likeToggle({ productId: id });
    });
  }

  return (
    <button
      disabled={isPending}
      onClick={handleLikeToggle}
      type="button"
      aria-label={
        optimisticIsLiked
          ? `Remove ${name} from wishlist`
          : `Add ${name} to wishlist`
      }
      aria-pressed={optimisticIsLiked}
      className={`${className} absolute right-3 top-3 z-10 flex items-center justify-center
        rounded-full p-2.5 shadow-sm
        transition-all hover:cursor-pointer duration-200 ease-linear
        hover:scale-110 active:scale-95
         disabled:opacity-70
        ${
          optimisticIsLiked
            ? "bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600"
            : "bg-white text-gray-600 hover:bg-red-50 hover:text-red-500"
        }`}
    >
      <Heart
        aria-hidden="true"
        className="size-4 transition-all duration-200"
        fill={optimisticIsLiked ? "currentColor" : "none"}
        strokeWidth={2}
      />
    </button>
  );
}

export default WishlistListButton;
