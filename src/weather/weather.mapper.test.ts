import { mockHourlyWeatherResult } from './weather.mocks';
import { WeatherMapper } from './weather.mapper';
import type { RawHourlyWeatherApiResponse } from './weather.types';

describe('WeatherMapper', () => {
  describe('fromApiResponse', () => {
    it('maps a raw hourly weather response to a domain hourly weather result', () => {
      const raw: RawHourlyWeatherApiResponse = {
        latitude: 52.52,
        longitude: 13.405,
        hourly: {
          time: ['2024-01-01T00:00', '2024-01-01T01:00'],
          temperature_2m: [3.2, 2.8],
          precipitation: [0, 0.1],
          windspeed_10m: [12.4, 14.1],
          winddirection_10m: [220, 225],
          relative_humidity_2m: [88, 90],
          weathercode: [0, 61],
        },
      };

      const result = WeatherMapper.fromApiResponse(raw);

      expect(result).toEqual(mockHourlyWeatherResult);
    });

    it('parses naive hourly time strings as UTC regardless of the host timezone', () => {
      const raw: RawHourlyWeatherApiResponse = {
        latitude: 0,
        longitude: 0,
        hourly: {
          time: ['2024-01-01T00:00'],
          temperature_2m: [0],
          precipitation: [0],
          windspeed_10m: [0],
          winddirection_10m: [0],
          relative_humidity_2m: [0],
          weathercode: [0],
        },
      };

      const result = WeatherMapper.fromApiResponse(raw);

      expect(result.hourly[0].time.toISOString()).toBe('2024-01-01T00:00:00.000Z');
    });

    it('parses hourly time strings that already carry a UTC designator', () => {
      const raw: RawHourlyWeatherApiResponse = {
        latitude: 0,
        longitude: 0,
        hourly: {
          time: ['2024-01-01T00:00:00.000Z'],
          temperature_2m: [0],
          precipitation: [0],
          windspeed_10m: [0],
          winddirection_10m: [0],
          relative_humidity_2m: [0],
          weathercode: [0],
        },
      };

      const result = WeatherMapper.fromApiResponse(raw);

      expect(result.hourly[0].time.toISOString()).toBe('2024-01-01T00:00:00.000Z');
    });

    it('returns an empty hourly array when the response has no time entries', () => {
      const raw: RawHourlyWeatherApiResponse = {
        latitude: 0,
        longitude: 0,
        hourly: {
          time: [],
          temperature_2m: [],
          precipitation: [],
          windspeed_10m: [],
          winddirection_10m: [],
          relative_humidity_2m: [],
          weathercode: [],
        },
      };

      const result = WeatherMapper.fromApiResponse(raw);

      expect(result.hourly).toEqual([]);
    });
  });
});
