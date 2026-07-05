# lib-weather

a description

## Installation

To install lib-weather, use npm:

```bash
npm install @oliverlorenz/lib-weather
```

## Usage

Weather data is fetched from [Open-Meteo](https://open-meteo.com/) — no API key required. Provide a location as either coordinates or a place name (resolved via geocoding), and a start/end time range. Hourly values are returned for temperature, precipitation, wind and humidity.

```ts
import { WeatherService } from '@oliverlorenz/lib-weather';

const weatherService = WeatherService.createInstance();

const range = {
  start: new Date('2024-06-01'),
  end: new Date('2024-06-03'),
};

// Forecast (upcoming / recent dates)
const forecast = await weatherService.getHourlyForecast({ latitude: 52.52, longitude: 13.405 }, range);

// Historical data, resolved from a place name
const historical = await weatherService.getHourlyHistorical({ placeName: 'Berlin' }, range);

// `OrFail` variants throw instead of returning `undefined`
const result = await weatherService.getHourlyForecastOrFail({ placeName: 'Berlin' }, range);

for (const point of result.hourly) {
  console.log(point.time, point.temperature, point.precipitation);
}
```

Coordinates can also be resolved directly via the geocoding domain:

```ts
import { GeocodingService } from '@oliverlorenz/lib-weather';

const geocodingService = GeocodingService.createInstance();
const location = await geocodingService.findCoordinatesByNameOrFail('Berlin');
```
