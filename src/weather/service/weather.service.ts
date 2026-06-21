import { OpenWeatherProvider } from "../../providers/openweather.provider";


export class WeatherService {

    private weatherProvider: OpenWeatherProvider;

    constructor() {
        this.weatherProvider = new OpenWeatherProvider();
    }

    public async getWeather(city: string){
        const weather = await this.weatherProvider.getWeather.bind(this.weatherProvider)(city);
        return weather;
    }
}