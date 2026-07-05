import type { GeocodingResult, RawGeocodingResult } from './geocoding.types';

export class GeocodingMapper {
  public static fromApiResponse(raw: RawGeocodingResult): GeocodingResult {
    return {
      id: raw.id,
      name: raw.name,
      latitude: raw.latitude,
      longitude: raw.longitude,
      countryCode: raw.country_code,
      country: raw.country,
    };
  }
}
