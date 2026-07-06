import { mockReset } from 'jest-mock-extended';
import { mockGeocodingResult, mockGeocodingService } from '../geocoding/geocoding.mocks';
import { mockHourlyWeatherResult } from './weather.mocks';
import { WeatherService } from './weather.service';
import type { RawHourlyWeatherApiResponse, TimeRange } from './weather.types';

const range: TimeRange = { start: new Date('2024-01-01'), end: new Date('2024-01-02') };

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

function mockFetch(response: Partial<Response>): jest.Mock {
  return jest.fn().mockResolvedValue(response);
}

beforeEach(() => {
  mockReset(mockGeocodingService);
});

describe('WeatherService', () => {
  describe('createInstance', () => {
    it('creates a WeatherService instance', () => {
      expect(WeatherService.createInstance()).toBeInstanceOf(WeatherService);
    });
  });

  describe('getHourlyForecast', () => {
    it('fetches hourly weather from the forecast API for given coordinates', async () => {
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyForecast({ latitude: 52.52, longitude: 13.405 }, range);

      expect(result).toEqual(mockHourlyWeatherResult);
      expect(fetchFn.mock.calls[0][0]).toContain('https://api.open-meteo.com/v1/forecast');
    });

    it('resolves a place name to coordinates via the geocoding service', async () => {
      mockGeocodingService.findCoordinatesByName.mockResolvedValue(mockGeocodingResult);
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyForecast({ placeName: 'Berlin' }, range);

      expect(mockGeocodingService.findCoordinatesByName).toHaveBeenCalledWith('Berlin');
      expect(result).toEqual(mockHourlyWeatherResult);
    });

    it('returns undefined without calling the weather API when the place name cannot be resolved', async () => {
      mockGeocodingService.findCoordinatesByName.mockResolvedValue(undefined);
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyForecast({ placeName: 'Nowhereland' }, range);

      expect(result).toBeUndefined();
      expect(fetchFn).not.toHaveBeenCalled();
    });

    it('returns undefined when the API response is not ok', async () => {
      const fetchFn = mockFetch({ ok: false });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyForecast({ latitude: 52.52, longitude: 13.405 }, range);

      expect(result).toBeUndefined();
    });
  });

  describe('getHourlyForecastOrFail', () => {
    it('returns the result when the forecast API responds successfully', async () => {
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      await expect(
        service.getHourlyForecastOrFail({ latitude: 52.52, longitude: 13.405 }, range),
      ).resolves.toEqual(mockHourlyWeatherResult);
    });

    it('throws a descriptive error when the forecast API response is not ok', async () => {
      const fetchFn = mockFetch({ ok: false });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      await expect(
        service.getHourlyForecastOrFail({ latitude: 52.52, longitude: 13.405 }, range),
      ).rejects.toThrow('Failed to get hourly forecast: No response');
    });
  });

  describe('getHourlyHistorical', () => {
    it('fetches hourly weather from the archive API for given coordinates', async () => {
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyHistorical(
        { latitude: 52.52, longitude: 13.405 },
        range,
      );

      expect(result).toEqual(mockHourlyWeatherResult);
      expect(fetchFn.mock.calls[0][0]).toContain('https://archive-api.open-meteo.com/v1/archive');
    });

    it('returns undefined when the API response is not ok', async () => {
      const fetchFn = mockFetch({ ok: false });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      const result = await service.getHourlyHistorical(
        { latitude: 52.52, longitude: 13.405 },
        range,
      );

      expect(result).toBeUndefined();
    });
  });

  describe('getHourlyHistoricalOrFail', () => {
    it('returns the result when the archive API responds successfully', async () => {
      const fetchFn = mockFetch({ ok: true, json: () => Promise.resolve(raw) });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      await expect(
        service.getHourlyHistoricalOrFail({ latitude: 52.52, longitude: 13.405 }, range),
      ).resolves.toEqual(mockHourlyWeatherResult);
    });

    it('throws a descriptive error when the archive API response is not ok', async () => {
      const fetchFn = mockFetch({ ok: false });
      const service = new WeatherService(fetchFn as unknown as typeof fetch, mockGeocodingService);

      await expect(
        service.getHourlyHistoricalOrFail({ latitude: 52.52, longitude: 13.405 }, range),
      ).rejects.toThrow('Failed to get hourly historical weather: No response');
    });
  });
});
