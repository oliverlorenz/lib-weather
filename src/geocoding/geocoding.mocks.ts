import { mock } from 'jest-mock-extended';
import type { GeocodingService } from './geocoding.service';
import type { GeocodingResult } from './geocoding.types';

export const mockGeocodingService = mock<GeocodingService>();

export const mockGeocodingResult: GeocodingResult = {
  id: 1,
  name: 'Berlin',
  latitude: 52.52,
  longitude: 13.405,
  countryCode: 'DE',
  country: 'Germany',
};
