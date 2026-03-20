//Authentication + Tenant Resolution
import { Request,Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Expecting "Bearer <token>"
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const decoded: any = jwt.verify(token, env.jwtSecret);
        req.user = decoded; // Attach user info to the request object
        req.tenantId = decoded.tenantId; // Attach tenantId to the request object
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}