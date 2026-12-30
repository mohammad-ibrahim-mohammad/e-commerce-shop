import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AuthRepo from "../repositories/auth-repo.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/asyncHandler.js";

const signToken = (id) => {
  return jwt.sign({ userId: id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

export const createSendToken = (user, statusCode, res) => {
  const token = signToken(user.id);

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: process.env.COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
  };

  res.cookie("jwt", token, cookieOptions);

  res.status(statusCode).json({
    status: "success",
    data: { user },
  });
};

export const signup = catchAsync(async (req, res) => {
  const { name, email, phone, password, passwordConfirm } = req.body;

  if (
    !name ||
    !email ||
    !phone ||
    !password ||
    !passwordConfirm ||
    !name.trim() ||
    name.trim().length < 2 ||
    !email.trim().includes("@") ||
    phone.length < 4
  ) {
    throw new AppError("Invalid input. Please try again.", 400);
  }

  if (password.length < 8)
    throw new AppError("Password must be at least 8 characters long!", 400);

  if (password !== passwordConfirm) {
    throw new AppError("Passwords are not the same!", 400);
  }

  const existingUser = await AuthRepo.findOne({ email });

  if (existingUser) {
    throw new AppError("This email is already used!", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await AuthRepo.insert({
    name,
    email,
    phone,
    password: passwordHash,
  });

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
  };

  createSendToken(safeUser, 201, res);
});

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await AuthRepo.findOne({ email });

  if (!user) {
    throw new AppError("Invalid email or password!", 401);
  }

  if (!(await bcrypt.compare(password, user.password)))
    throw new AppError("Invalid email or password!", 401);

  const { password: hashedPassword, ...safeUser } = user;

  createSendToken(safeUser, 200, res);
});

export const logout = catchAsync(async (req, res) => {
  res.cookie("jwt", "loggedout", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  res.status(200).json({
    status: "success",
    message: "Logged out successfully!",
  });
});
