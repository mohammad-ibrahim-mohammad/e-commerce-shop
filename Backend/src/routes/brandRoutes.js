import { Router } from "express";
import {
  getBrands,
  getBrand,
  createBrand,
  updateBrand,
  deleteBrand,
  uploadBrandImage,
  resizeBrandImage,
} from "../controllers/brandController.js";

const router = Router();

router
  .route("/brands")
  .get(getBrands)
  .post(uploadBrandImage, resizeBrandImage, createBrand);

router
  .route("/brands/:id")
  .get(getBrand)
  .put(uploadBrandImage, resizeBrandImage, updateBrand)
  .delete(deleteBrand);

export default router;
