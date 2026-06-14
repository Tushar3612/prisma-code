import express from "express";
import * as authController from "./auth.controller.js";
import { createLimiter } from "../../middleware/limiter.middleware.js";
import { loginValidator, refreshTokenValidator, validateUserInput } from "./auth.validator.js";
import { cloud } from "./auths.middleware.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
const authRouter = express.Router();
authRouter.post(
    "/login",
    loginValidator,
    createLimiter(1, 10),
    authController.loginUser
);
authRouter.post(
    "/register",
    validateUserInput,
    createLimiter(1, 10),
    authController.registerUser
);

authRouter.post(
    "/refresh-token",
    refreshTokenValidator,
    createLimiter(1, 10),
    authController.refreshToken
);

/*

  cloud.fields([
    { name: 'front_image', maxCount: 1 },
    { name: 'back_image', maxCount: 1 }
  ]),

  */
authRouter.post(
    "/profile-image",
    createLimiter(1, 10),
    requireAuth,
   // cloud.single("avatar"),
    cloud.fields([
    { name: 'avatar', maxCount: 1 },
  ]),

    authController.uploadImageController
);

export default authRouter;
