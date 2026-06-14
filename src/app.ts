import express from 'express';
import allRoutes from './routes/all.routes.js';
import { errorHandler } from './middleware/globalError.middleware.js';
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", allRoutes);

app.use(errorHandler);

export default app;
