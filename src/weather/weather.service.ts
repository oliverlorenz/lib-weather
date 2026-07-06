import { GeocodingService } from '../geocoding';
import { WeatherMapper } from './weather.mapper';
import type {
  Coordinates,
  HourlyWeatherResult,
  LocationInput,
  RawHourlyWeatherApiResponse,
  TimeRange,
} from './weather.types';

const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE_API_URL = 'https://archive-api.open-meteo.com/v1/archive';
const HOURLY_VARIABLES = [
  'temperature_2m',
  'precipitation',
  'windspeed_10m',
  'winddirection_10m',
  'relative_humidity_2m',
  'weathercode',
].join(',');

function toDateParam(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export class WeatherService {
  public static createInstance(
    fetchFn: typeof fetch = fetch,
    geocodingService: GeocodingService = GeocodingService.createInstance(fetchFn),
  ): WeatherService {
    return new WeatherService(fetchFn, geocodingService);
  }

  constructor(
    private readonly fetchFn: typeof fetch = fetch,
    private readonly geocodingService: GeocodingService = GeocodingService.createInstance(fetchFn),
  ) {}

  public getHourlyForecast(
    location: LocationInput,
    range: TimeRange,
  ): Promise<HourlyWeatherResult | undefined> {
    return this.fetchHourlyWeather(FORECAST_API_URL, location, range);
  }

  public async getHourlyForecastOrFail(
    location: LocationInput,
    range: TimeRange,
  ): Promise<HourlyWeatherResult> {
    const result = await this.getHourlyForecast(location, range);
    if (!result) throw new Error('Failed to get hourly forecast: No response');
    return result;
  }

  public getHourlyHistorical(
    location: LocationInput,
    range: TimeRange,
  ): Promise<HourlyWeatherResult | undefined> {
    return this.fetchHourlyWeather(ARCHIVE_API_URL, location, range);
  }

  public async getHourlyHistoricalOrFail(
    location: LocationInput,
    range: TimeRange,
  ): Promise<HourlyWeatherResult> {
    const result = await this.getHourlyHistorical(location, range);
    if (!result) throw new Error('Failed to get hourly historical weather: No response');
    return result;
  }

  private resolveCoordinates(location: LocationInput): Promise<Coordinates | undefined> {
    if ('placeName' in location) {
      return this.geocodingService.findCoordinatesByName(location.placeName);
    }
    return Promise.resolve(location);
  }

  private async fetchHourlyWeather(
    baseUrl: string,
    location: LocationInput,
    range: TimeRange,
  ): Promise<HourlyWeatherResult | undefined> {
    const coordinates = await this.resolveCoordinates(location);
    if (!coordinates) return undefined;

    const url = new URL(baseUrl);
    url.searchParams.set('latitude', coordinates.latitude.toString());
    url.searchParams.set('longitude', coordinates.longitude.toString());
    url.searchParams.set('start_date', toDateParam(range.start));
    url.searchParams.set('end_date', toDateParam(range.end));
    url.searchParams.set('hourly', HOURLY_VARIABLES);
    url.searchParams.set('timezone', 'UTC');

    const response = await this.fetchFn(url.toString());
    if (!response.ok) return undefined;

    const raw = (await response.json()) as RawHourlyWeatherApiResponse;
    return WeatherMapper.fromApiResponse(raw);
  }
}
