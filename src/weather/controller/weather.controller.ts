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
        this.router.get("/weather", this.weatherService.getWeather.bind(this.weatherService));
    }
}