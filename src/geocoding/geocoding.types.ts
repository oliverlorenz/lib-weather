import type { CamelCasedPropertiesDeep } from 'type-fest';

export type RawGeocodingResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country_code: string;
  country?: string;
};

export type RawGeocodingApiResponse = {
  results?: RawGeocodingResult[];
};

export type GeocodingResult = CamelCasedPropertiesDeep<RawGeocodingResult>;
