import express from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  getProductsAddedThisMonth,
  getProductsLength,
  updateProduct,
} from "../controllers/productController.js";
import resizeProductImages from "../middlewares/resizeImages.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.route("/products-count").get(getProductsLength);

router.route("/added-this-month").get(getProductsAddedThisMonth);
router.route("/").get(getProducts);
router.route("/:productId").get(getProduct);
router.route("/").post(createProduct);
router
  .route("/:productId")
  .put(upload.array("images", 5), resizeProductImages, updateProduct);
router.route("/:productId").delete(deleteProduct);

export default router;
