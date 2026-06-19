import { Request, Response } from "express";

export class WeatherService {
    public getWeather(_req: Request, res: Response): Response {
        return res.json({ message: "garota isso é um teste..." });
    }
}