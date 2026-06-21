import { OpenWeatherProvider } from "../../providers/openweather.provider";
import { CacheProvider } from "../../repository/infra/redis.cache";
import { ClientRedis } from "../../repository/infra/redis.client";

export class WeatherService {

    private weatherProvider: OpenWeatherProvider;
    private cacheProvider: CacheProvider;

    constructor(clientRedis: ClientRedis) {
        this.weatherProvider = new OpenWeatherProvider();
        this.cacheProvider = new CacheProvider(clientRedis);
    }

    public async getWeather(city: string){
        const cached = await this.cacheProvider.get<any>(city);
        if(!cached){
            const weather = await this.weatherProvider.getWeather(city);
            await this.cacheProvider.set(city, weather, 3600);
            console.log(`Weather data for ${city} fetched from OpenWeather API and cached.`);
            return weather;
        }
        console.log(`Weather data for ${city} retrieved from cache.`);
        return cached;
    }
}