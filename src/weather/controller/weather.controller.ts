import { Router } from "express";
import { WeatherService } from "../service/weather.service";
import { ClientRedis } from "../../repository/infra/redis.client";

export class WeatherController{

    private weatherService : WeatherService
    public router : Router;

    constructor(clientRedis: ClientRedis){
        this.weatherService = new WeatherService(clientRedis);
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.get("/weather/:city", async (req, res, next) => {
            try {
                const weather = await this.weatherService.getWeather(req.params.city);
                res.status(200).json(weather);
            } catch (error) {
                next(error);
            }
        });
    }
}