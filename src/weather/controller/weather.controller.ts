import { Router } from "express";
import { WeatherService } from "../service/weather.service";

export class WeatherController{

    private weatherService : WeatherService
    public router : Router;

    constructor(){
        this.weatherService = new WeatherService();
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.get("/weather/:city", async (req, res) => {
            const weather = await this.weatherService.getWeather(req.params.city);
            res.status(200).json(weather);
        });
    }
}