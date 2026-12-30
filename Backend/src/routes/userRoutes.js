import express from "express";
import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  updateUser,
  getCurrentUser,
  updatePassword,
  updateCurrentUser,
} from "../controllers/userController.js";
import { protect } from "../middlewares/protect.js";
import upload from "../middlewares/upload.js";
import resizeUserAvatar from "../middlewares/resizeUserAvatar.js";

const router = express.Router();

router.use(protect);

router.route("/users/me").get(getCurrentUser);
router
  .route("/users/updateMe")
  .patch(upload.single("avatar"), resizeUserAvatar, updateCurrentUser);
router.route("/users/updatePassword").patch(updatePassword);

router.route("/users").get(getUsers);
router.route("/users/:userId").get(getUser);
router.route("/users").post(createUser);
router.route("/users/:userId").patch(updateUser);
router.route("/users/:userId").delete(deleteUser);

export default router;
