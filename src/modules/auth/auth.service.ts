import { prisma } from "../../config/db.js";
import { AppError } from "../../shared/error.js";
import { createUserInput, loginUserInput } from "./auth.types.js";
import {randomUUID} from 'crypto'
import bcrypt from "bcrypt";
import { signJwt } from "../../shared/jwt.js";

const SALT_ROUNDS = 10;
export const createUserService = async (userData: createUserInput) => {
    const existingUser = await prisma.user.findUnique({
        where: {
            email: userData.email
        }
    });
    if(existingUser){
        throw new AppError("User already exists");
    }

    const uuid = randomUUID();
    if(!uuid){
        throw new AppError("Failed to generate UUID");
    }
    const hashPassword = await bcrypt.hash(userData.password, SALT_ROUNDS);
    if(!hashPassword){
        throw new AppError("Failed to hash password");
    }
    userData.uuid = uuid;
    userData.password = hashPassword;
    const user = await prisma.user.create({
        data: userData
    });
    return user;
};


export const loginUserService = async (userData:loginUserInput) => {
    const user = await prisma.user.findUnique({
        where: {
            email: userData.email,
            deletedAt: null
        }
    });
    if (!user) {
        throw new AppError("Invalid email or password");
    }
    if(user.status !== "active"){
        throw new AppError("User is not active");
    }
    const isPasswordValid = await bcrypt.compare(userData.password, user.password!);
    if (!isPasswordValid) {
        throw new AppError("Invalid email or password");
    }

//  const { password: _password, deletedAt: _deletedAt, emailVerified: _emailVerified, ...userData } = user;
    const access_token = signJwt({
         userId: user.id, 
         uuid: user.uuid, 
         email: user.email!,
         type:"access_auth"
    },"20m");

        const refresh_token = signJwt({
         userId: user.id, 
         uuid: user.uuid, 
         email: user.email!,
         type:"access_refresh"
    },
         "7d"
        );
    return { user,access_token, refresh_token };
};


export const uploadImageService = async (userId:bigint, imageUrl:string) => {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
            deletedAt: null
        }
    });
    if (!user) {
        throw new AppError("User not found");
    }
    const updatedUser = await prisma.user.update({
        where: {
            id: userId
        },
        data: {
            avatar: imageUrl
        }
    });
    return updatedUser;
};


