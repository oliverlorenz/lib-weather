import { GeocodingMapper } from './geocoding.mapper';
import type { RawGeocodingApiResponse, GeocodingResult } from './geocoding.types';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export class GeocodingService {
  public static createInstance(fetchFn: typeof fetch = fetch): GeocodingService {
    return new GeocodingService(fetchFn);
  }

  constructor(private readonly fetchFn: typeof fetch = fetch) {}

  public async findCoordinatesByName(placeName: string): Promise<GeocodingResult | undefined> {
    const url = new URL(GEOCODING_API_URL);
    url.searchParams.set('name', placeName);
    url.searchParams.set('count', '1');

    const response = await this.fetchFn(url.toString());
    if (!response.ok) return undefined;

    const data = (await response.json()) as RawGeocodingApiResponse;
    const results = data.results ?? [];
    if (results.length === 0) return undefined;

    return GeocodingMapper.fromApiResponse(results[0]);
  }

  public async findCoordinatesByNameOrFail(placeName: string): Promise<GeocodingResult> {
    const result = await this.findCoordinatesByName(placeName);
    if (!result) throw new Error(`Failed to find coordinates for place name: ${placeName}`);
    return result;
  }
}
