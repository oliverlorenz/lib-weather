import { GeocodingMapper } from './geocoding.mapper';
import type { RawGeocodingResult } from './geocoding.types';

describe('GeocodingMapper', () => {
  describe('fromApiResponse', () => {
    it('maps a raw geocoding result to a domain geocoding result', () => {
      const raw: RawGeocodingResult = {
        id: 1,
        name: 'Berlin',
        latitude: 52.52,
        longitude: 13.405,
        country_code: 'DE',
        country: 'Germany',
      };

      const result = GeocodingMapper.fromApiResponse(raw);

      expect(result).toEqual({
        id: 1,
        name: 'Berlin',
        latitude: 52.52,
        longitude: 13.405,
        countryCode: 'DE',
        country: 'Germany',
      });
    });

    it('maps a raw geocoding result without a country', () => {
      const raw: RawGeocodingResult = {
        id: 2,
        name: 'Nowhereland',
        latitude: 0,
        longitude: 0,
        country_code: 'XX',
      };

      const result = GeocodingMapper.fromApiResponse(raw);

      expect(result.country).toBeUndefined();
    });
  });
});
