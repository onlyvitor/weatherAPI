import express, { Express } from "express";
import { WeatherController } from "./weather/controller/weather.controller";
import { ClientRedis } from "./repository/infra/redis.client";

export class App {
    public app: Express;
    public weatherController: WeatherController;

    constructor(clientRedis: ClientRedis){
        this.app = express();
        this.weatherController = new WeatherController(clientRedis);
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