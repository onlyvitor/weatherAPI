import { Request, Response, NextFunction } from "express";
import { CityNotFoundException } from "../../exceptions/CityNotFoundException";

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof CityNotFoundException) {
        res.status(err.code).json({
            status: err.code,
            message: err.message 
            });
    }else {
        res.status(500).json({ status: 500, message: "Internal Server Error" });
    }
}