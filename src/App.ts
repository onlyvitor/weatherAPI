import express, { Express } from "express";
import { WeatherController } from "./weather/controller/weather.controller";

export class App {
    public app: Express;
    public weatherController: WeatherController;

    constructor(){
        this.app = express();
        this.weatherController = new WeatherController();
        this.middlewares();
        this.routes();
    }

    public middlewares(){
        this.app.use(express.json());
    }

    public routes(){
        this.app.use("/api", this.weatherController.router);
    }
}