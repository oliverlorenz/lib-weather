export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type LocationInput = Coordinates | { placeName: string };

export type TimeRange = {
  start: Date;
  end: Date;
};

export type WeatherCondition = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'thunderstorm';

export type HourlyWeatherPoint = {
  time: Date;
  temperature: number;
  precipitation: number;
  windSpeed: number;
  windDirection: number;
  relativeHumidity: number;
  weatherCode: number;
};

export type HourlyWeatherResult = {
  location: Coordinates;
  hourly: HourlyWeatherPoint[];
};

export type RawHourlyWeatherApiResponse = {
  latitude: number;
  longitude: number;
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation: number[];
    windspeed_10m: number[];
    winddirection_10m: number[];
    relative_humidity_2m: number[];
    weathercode: number[];
  };
};
