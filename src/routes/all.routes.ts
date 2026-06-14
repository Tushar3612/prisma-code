import express  from "express";
import authRouter from "../modules/auth/auth.router.js";
import productRouter from "../modules/products/product.router.js";


const allRoutes = express.Router();
allRoutes.use("/auth", authRouter);
allRoutes.use("/products",productRouter);

export default allRoutes;
