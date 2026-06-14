import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { createUserInput, loginUserInput, UserResponse } from "./auth.types.js";
import { createUserService, loginUserService, uploadImageService } from "./auth.service.js";
import { ApiResponse, TokenPayload } from "../../shared/types.js";
import { signJwt, verifyJwt } from "../../shared/jwt.js";
import { AppError } from "../../shared/error.js";
import { uploadToCloudinary } from "../../utills/utils.js";
import { RequestWithUser } from "../../middleware/auth.middleware.js";


export const registerUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Your registration logic here
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(err => err.msg);
            return res.status(400).json({
                status: "failed",
                message: errorMessages
            });
        }
        const UserInput: createUserInput = req.body!;
        const users = await createUserService(UserInput);
        if (!users) {
            return res.status(400).json({
                status: "failed",
                message: "User creation failed"
            });
        }

        const { password: _password, deletedAt: _deletedAt, emailVerified: _emailVerified, ...userData } = users;

        const responseData: ApiResponse<UserResponse> = {
            status: "success",
            message: "User created successfully",
            data: userData
        };
        return res.status(201).json(responseData);

    } catch (error) {
        next(error);
    }
};


export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Your login logic here
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(err => err.msg);
            return res.status(400).json({
                status: "failed",
                message: errorMessages
            });
        }
        const loginInput: loginUserInput = req.body!;
        const { user, access_token, refresh_token } = await loginUserService(loginInput);
        if (!user) {
            return res.status(401).json({
                status: "failed",
                message: "Invalid email or password"
            });
        }
        const { password: _password, deletedAt: _deletedAt, ...userData } = user;
        const responseData: ApiResponse<UserResponse> = {
            status: "success",
            message: "User logged in successfully",
            access_token: access_token,
            refresh_token: refresh_token,
            data: userData
        };

        // res.cookie("access_token", token, {
        //     httpOnly: true,
        //     // sameSite: "strict",
        //     expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
        // });
        return res.status(200).json(responseData);

    } catch (error) {
        next(error);
    }
};



export const refreshToken = async (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        // Your refresh token logic here
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(err => err.msg);
            return res.status(400).json({
                status: "failed",
                message: errorMessages
            });
        }
        const { refresh_token } = req.body;
        const decoded = verifyJwt<TokenPayload>(refresh_token);
        if (!decoded || decoded.type !== "access_refresh") {
            return res.status(401).json({
                status: "failed",
                message: "Invalid refresh token"
            });
        }

        const access_token = signJwt({
            userId: decoded.userId!,
            uuid: decoded.uuid!,
            email: decoded.email!
        }, "20m");

        const responseData: ApiResponse<null> = {
            status: "success",
            message: "Access token refreshed successfully",
            access_token
        };
        return res.status(200).json(responseData);
    } catch (error) {
        next(error);
    }
};


export const uploadImageController = async (
    req: RequestWithUser,
    res: Response,
    next: NextFunction) => {
    try {

        const files = req.files as {
            [fieldname: string]: Express.Multer.File[];
        };
        const profileImage = files?.avatar?.[0];
        if (!profileImage) {
            throw new AppError("Profile image is required");
        }
        const profileImageUrl = await Promise.resolve(
            uploadToCloudinary(profileImage.buffer, "upload/users"),
        );
        const userId = req.user!.userId!;
        const userData = await uploadImageService(userId!, profileImageUrl);
        const { password: _password, deletedAt: _deletedAt, emailVerified: _emailVerified, ...responseData } = userData;
        const apiResponse: ApiResponse<UserResponse> = {
            status: "success",
            message: "Profile image uploaded successfully",
            data: responseData
        };
        return res.status(200).json(apiResponse);
    } catch (error) {
        next(error);
    }
};