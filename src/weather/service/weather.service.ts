import { OpenWeatherProvider } from "../../providers/openweather.provider";
import { CacheProvider } from "../../repository/infra/redis.cache";
import { ClientRedis } from "../../repository/infra/redis.client";
import { WeatherResponse } from "../dto/response/weather.response";
import { CityNotFoundException } from "../../exceptions/CityNotFoundException";

export class WeatherService {

    private weatherProvider: OpenWeatherProvider;
    private cacheProvider: CacheProvider;

    constructor(clientRedis: ClientRedis) {
        this.weatherProvider = new OpenWeatherProvider();
        this.cacheProvider = new CacheProvider(clientRedis);
    }

    public async getWeather(city: string){
        const cached = await this.cacheProvider.get<WeatherResponse>(city);
        if(!cached){
            const openWeather = await this.weatherProvider.getWeather(city);
            if(openWeather.cod == 404){
                throw new CityNotFoundException(city);
            }

            const weather: WeatherResponse = {
                city: openWeather.name,
                temperature: openWeather.main.temp,
                description: openWeather.weather[0].description,
                humidity: openWeather.main.humidity,
                windSpeed: openWeather.wind.speed
            }
            await this.cacheProvider.set(city, weather, 3600);
            console.log(`Weather data for ${city} fetched from OpenWeather API and cached.`);
            return weather;
        }
        console.log(`Weather data for ${city} retrieved from cache.`);
        return cached;
    }
}