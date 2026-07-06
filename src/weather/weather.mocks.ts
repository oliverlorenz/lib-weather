import { mock } from 'jest-mock-extended';
import type { WeatherService } from './weather.service';
import type { HourlyWeatherResult } from './weather.types';

export const mockWeatherService = mock<WeatherService>();

export const mockHourlyWeatherResult: HourlyWeatherResult = {
  location: { latitude: 52.52, longitude: 13.405 },
  hourly: [
    {
      time: new Date('2024-01-01T00:00:00.000Z'),
      temperature: 3.2,
      precipitation: 0,
      windSpeed: 12.4,
      windDirection: 220,
      relativeHumidity: 88,
      weatherCode: 0,
    },
    {
      time: new Date('2024-01-01T01:00:00.000Z'),
      temperature: 2.8,
      precipitation: 0.1,
      windSpeed: 14.1,
      windDirection: 225,
      relativeHumidity: 90,
      weatherCode: 61,
    },
  ],
};
