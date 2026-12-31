import express from "express";
import cors from "cors";
import { fileURLToPath } from "node:url";
import path from "node:path";
import cookieParser from "cookie-parser";

import productRouter from "./routes/productRoutes.js";
import userRouter from "./routes/userRoutes.js";
import tagsRouter from "./routes/tagsRoutes.js";
import categoryRouter from "./routes/CategoryRoutes.js";
import brandRouter from "./routes/brandRoutes.js";
import authRouter from "./routes/authRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import favoriteRouter from "./routes/favoriteRoutes.js";
import globalErrorHandler from "./controllers/errorController.js";
import paymentRouter from "./routes/paymentRoutes.js";
import webhookRouter from "./routes/webhookRoutes.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

app.use("/webhooks", webhookRouter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(authRouter);
app.use(paymentRouter);
app.use("/orders", orderRouter);
app.use("/favorites", favoriteRouter);
app.use("/categories", categoryRouter);
app.use("/products",productRouter);
app.use(userRouter);
app.use(tagsRouter);
app.use(brandRouter);
app.use(globalErrorHandler);

export default app;
