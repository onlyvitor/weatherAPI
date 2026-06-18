import { WeatherService } from "../service/weather.service";

export class WeatherController{

    private weatherService : WeatherService

    constructor(){
        this.weatherService = new WeatherService;
    }
}