import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import type { IAuthRequest } from "../interface/IAuthRequest.js";
import ApiError from "../utils/ApiError.js";



const auth = (req: Request, res: Response, next: NextFunction):void => {
    try {
        // debugger;
        const token = req.cookies?.token || req.headers?.authorization?.replace("Bearer ", "");
        if (!token) {
            throw new ApiError(500, "Unauthorized request")
        }

        const decodedUser = jwt.verify(token, process.env.JWTSECRET || '');
        if (!decodedUser) {
            throw new ApiError(500, "Invalid token")
        }

        (req as IAuthRequest).user = decodedUser; // Add decodedUser to req object
        next();
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Invalid token or unauthorized user' });
    }
}

export default auth;
