import bcrypt from "bcrypt";
import UserRepo from "../repositories/user-repo.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/asyncHandler.js";
import { createSendToken } from "./authController.js";
import AuthRepo from "../repositories/auth-repo.js";

export const getUsers = catchAsync(async (req, res, next) => {
  const users = await UserRepo.find();

  res.status(200).json({
    status: "success",
    results: users.length,
    data: {
      users,
    },
  });
});

export const getUser = catchAsync(async (req, res, next) => {
  const { userId } = req.params;

  const user = await UserRepo.findById(userId);

  if (!user) throw new AppError("User not found!", 404);

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

export const createUser = catchAsync(async (req, res, next) => {
  const { name, email, phone, password, passwordConfirm, avatar } = req.body;

  const user = await UserRepo.insert(
    name,
    email,
    phone,
    password,
    passwordConfirm,
    avatar,
  );
  res.status(201).json({
    status: "success",
    data: {
      user,
    },
  });
});

export const updateUser = catchAsync(async (req, res, next) => {
  const { userId } = req.params;
  const { name, email, phone, password, passwordConfirm, avatar, active } =
    req.body;

  const user = await UserRepo.update(
    userId,
    name,
    email,
    phone,
    password,
    passwordConfirm,
    avatar,
    active,
  );

  if (!user)
    return res.status(404).json({
      status: "fail",
      message: "User not found!.",
    });

  res.status(201).json({
    status: "success",
    data: {
      user,
    },
  });
});

export const deleteUser = catchAsync(async (req, res, next) => {
  const { userId } = req.params;

  const user = await UserRepo.delete(userId);

  if (!user)
    return res.status(404).json({
      status: "fail",
      message: "User not found!.",
    });

  res.status(204).send();
});

export const getCurrentUser = catchAsync(async (req, res) => {
  const user = req.user;

  res.status(200).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        created_at: user.created_at,
        updated_at: user.updated_at,
        phone: user.phone,
        email: user.email,
        active: user.active,
        avatar: user.avatar,
        name: user.name,
      },
    },
  });
});

export const updatePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, password: newPassword, passwordConfirm } = req.body;

  if (!(await bcrypt.compare(currentPassword, req.user.password)))
    throw new AppError("Your password is invalid. Please try again.", 401);

  if (newPassword.length < 8)
    throw new AppError("Password must be at least 8 characters long!", 400);

  if (newPassword !== passwordConfirm)
    throw new AppError("Passwords do not match!", 400);

  const password = await bcrypt.hash(newPassword, 12);

  const user = await UserRepo.updatePassword(req.user.id, password);

  createSendToken(user, 200, res);
});
export const updateCurrentUser = catchAsync(async (req, res, next) => {
  const { name, email, phone, avatar } = req.body;

  if (
    !name ||
    !email ||
    !phone ||
    !name.trim() ||
    name.trim().length < 2 ||
    !email.trim().includes("@") ||
    phone.length < 4
  ) {
    throw new AppError("Invalid input. Please try again.", 400);
  }

  const user = await UserRepo.updateCurrentUser(
    req.user.id,
    name,
    email,
    phone,
    avatar,
  );
  if (!user) throw new AppError("User not found.", 404);

  res.status(200).json({
    status: "success",
    data: { user },
  });
});
