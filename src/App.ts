import express, { Express } from "express";
import { WeatherController } from "./weather/controller/weather.controller";

export class App {
    public app: Express;

    constructor(){
        this.app = express();
        this.middlewares();
        this.routes();
    }

    public middlewares(){
        this.app.use(express.json())
    }

    public routes(){
        this.app.use(WeatherController)
    }
}