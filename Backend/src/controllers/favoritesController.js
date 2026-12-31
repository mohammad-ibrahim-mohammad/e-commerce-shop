import FavoritesRepo from "../repositories/favorites-repo.js";
import catchAsync from "../utils/asyncHandler.js";

export const createLike = catchAsync(async (req, res) => {
  const { productId } = req.body;

  const existingLike = await FavoritesRepo.findUniqueLike({
    userId: req.user.id,
    productId,
  });

  if (existingLike) {
    await FavoritesRepo.delete(existingLike.id);

    return res.status(200).json({
      status: "success",
      data: { like: existingLike },
    });
  }

  await FavoritesRepo.insert({
    userId: req.user.id,
    productId,
  });

  res.status(200).json({
    status: "success",
    data: { like: {} },
  });
});

export const numberOfProductLikes = catchAsync(async (req, res, next) => {
  const { productId } = req.params;

  const numberOfLikes = await FavoritesRepo.likesNumberOnProduct({ productId });

  res.status(200).json({
    status: "success",
    data: numberOfLikes,
  });
});

export const isLikedProduct = catchAsync(async (req, res, next) => {
  const { productId } = req.params;

  const userId = req.user.id;

  const like = await FavoritesRepo.findByUserAndProduct(
    userId,
    Number(productId),
  );

  res.status(200).json({
    status: "success",
    data: {
      isLiked: !!like,
    },
  });
});

export const getUserLikedProducts = catchAsync(async (req, res, next) => {
  const products = await FavoritesRepo.findLikedProducts({
    userId: req.user.id,
  });

  res.status(200).json({
    status: "success",
    data: { products },
  });
});
