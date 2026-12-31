import express from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategory,
  updateCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

router.route("/").get(getCategories);
router.route("/:categoryId").get(getCategory);
router.route("/").post(createCategory);
router.route("/:categoryId").put(updateCategory);
router.route("/:categoryId").delete(deleteCategory);

export default router;
