import express from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  getProductsAddedThisMonth,
  updateProduct,
} from "../controllers/productController.js";
import resizeProductImages from "../middlewares/resizeImages.js";
import upload from "../middlewares/upload.js";

const router = express.Router();
router.route("/added-this-month").get(getProductsAddedThisMonth);
router.route("/products").get(getProducts);
router.route("/products/:productId").get(getProduct);
router.route("/products").post(createProduct);
router
  .route("/products/:productId")
  .put(upload.array("images", 5), resizeProductImages, updateProduct);
router.route("/products/:productId").delete(deleteProduct);

export default router;
