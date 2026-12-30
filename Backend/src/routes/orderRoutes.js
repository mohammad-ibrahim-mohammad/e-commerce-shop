import { Router } from "express";
import {
  createOrder,
  getCurrentUserOrders,
  getOrder,
} from "../controllers/orderController.js";
import { protect } from "../middlewares/protect.js";

const router = Router();

router.route("/").post(protect, createOrder);
router.route("/").get(protect, getCurrentUserOrders);
router.route("/:orderId").get(protect, getOrder);

export default router;
