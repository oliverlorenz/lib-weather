import type {
  HourlyWeatherPoint,
  HourlyWeatherResult,
  RawHourlyWeatherApiResponse,
} from './weather.types';

// Open-Meteo returns naive local-time strings for the requested timezone (always UTC here);
// without a trailing "Z", JS would otherwise parse them in the host's local timezone.
function parseUtcTime(time: string): Date {
  return time.endsWith('Z') ? new Date(time) : new Date(`${time}Z`);
}

export class WeatherMapper {
  public static fromApiResponse(raw: RawHourlyWeatherApiResponse): HourlyWeatherResult {
    const hourly: HourlyWeatherPoint[] = raw.hourly.time.map((time, index) => ({
      time: parseUtcTime(time),
      temperature: raw.hourly.temperature_2m[index],
      precipitation: raw.hourly.precipitation[index],
      windSpeed: raw.hourly.windspeed_10m[index],
      windDirection: raw.hourly.winddirection_10m[index],
      relativeHumidity: raw.hourly.relative_humidity_2m[index],
      weatherCode: raw.hourly.weathercode[index],
    }));

    return {
      location: { latitude: raw.latitude, longitude: raw.longitude },
      hourly,
    };
  }
}
