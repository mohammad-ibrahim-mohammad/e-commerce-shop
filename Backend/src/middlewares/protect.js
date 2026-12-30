import jwt from "jsonwebtoken";
import catchAsync from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import UserRepo from "../repositories/user-repo.js";

export const protect = catchAsync(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) throw new AppError("You are not authenticated!", 401);

  const { userId, iat } = jwt.verify(token, process.env.JWT_SECRET);

  const user = await UserRepo.findById(userId);

  if (!user) throw new AppError("User not found!", 401);

  if (!user.active) {
    throw new AppError("Your account is deactivated!", 401);
  }

  if (
    user.password_changed_at &&
    Math.floor(new Date(user.password_changed_at).getTime() / 1000) > iat
  ) {
    throw new AppError("Invalid token!", 401);
  }

  req.user = user;

  next();
});
