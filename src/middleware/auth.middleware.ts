import { Request, Response, NextFunction } from 'express';
import { TokenPayload } from '../shared/types.js';
import { verifyJwt } from '../shared/jwt.js';
import { AppError } from '../shared/error.js';


export interface RequestWithUser extends Request {
    user?: TokenPayload;
}
export const requireAuth = async (
    req: RequestWithUser,
    res: Response,
    next: NextFunction
) => {
    // const cookie = req.cookies.access_token;
    // console.log('Cookie:', cookie);
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            status: 'failed',
            message: 'Unauthorized access'
        });
    }

    //   const decoded = verifyJwt<TokenPayload>(cookie);
    //     if (!decoded) {
    //         return res.status(401).json({ 
    //             status: 'failed', 
    //             message: 'Invalid or expired token' 
    //         });
    //     }



    const token: string = authHeader.split(' ')[1] || '';
    try {
        // Check if token is blacklisted
        // const blacklisted = await redisClient.get(`bl:${token}`);
        // if (blacklisted) {
        //     return res.status(401).json({
        //          status: 'failed', 
        //          message: 'Your token has been revoked' 
        //     });
        // }
        const decoded = verifyJwt<TokenPayload>(token);
        if (!decoded) {
            return res.status(401).json({
                status: 'failed',
                message: 'Invalid or expired token'
            });
        }
        if (decoded.type !== "access_auth") {
            return res.status(401).json({
                status: 'failed',
                message: 'Invalid token type'
            });
        }
        req.user = decoded;
        next();
    } catch (err) {
        console.error('Auth middleware error', err);
        throw new AppError('Authentication failed', 401);
    }
};