import { Router } from "express";
import { protect } from "../middlewares/protect.js";
import {
  createLike,
  getUserLikedProducts,
  isLikedProduct,
  numberOfProductLikes,
} from "../controllers/favoritesController.js";

const router = Router();

router.route("/").post(protect, createLike);
router.route("/").get(protect, getUserLikedProducts);
router.route("/:productId/isLiked").get(protect, isLikedProduct);
router.route("/:productId").get(protect, numberOfProductLikes);

export default router;
