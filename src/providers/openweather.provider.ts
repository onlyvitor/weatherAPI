import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export class OpenWeatherProvider{
    async getWeather(city: string) {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        try {
          const response = await axios.get(url);
          return response.data;
        } catch (error: any) {
          if (error.response?.data) {
            return error.response.data;
          }
          throw new Error("Failed to fetch weather data");
        }
    }
}