import { GeocodingMapper } from './geocoding.mapper';
import { GeocodingService } from './geocoding.service';
import type { RawGeocodingApiResponse } from './geocoding.types';

function mockFetch(response: Partial<Response>): typeof fetch {
  return jest.fn().mockResolvedValue(response) as unknown as typeof fetch;
}

describe('GeocodingService', () => {
  describe('createInstance', () => {
    it('creates a GeocodingService instance', () => {
      expect(GeocodingService.createInstance()).toBeInstanceOf(GeocodingService);
    });
  });

  describe('findCoordinatesByName', () => {
    it('returns the first result mapped to the domain type when results are found', async () => {
      const raw: RawGeocodingApiResponse = {
        results: [
          { id: 1, name: 'Berlin', latitude: 52.52, longitude: 13.405, country_code: 'DE' },
        ],
      };
      const service = new GeocodingService(
        mockFetch({ ok: true, json: () => Promise.resolve(raw) }),
      );

      const result = await service.findCoordinatesByName('Berlin');

      expect(result).toEqual(GeocodingMapper.fromApiResponse(raw.results![0]));
    });

    it('returns undefined when the API returns no results', async () => {
      const service = new GeocodingService(
        mockFetch({ ok: true, json: () => Promise.resolve({ results: [] }) }),
      );

      const result = await service.findCoordinatesByName('Nowhereland');

      expect(result).toBeUndefined();
    });

    it('returns undefined when the response is not ok', async () => {
      const service = new GeocodingService(mockFetch({ ok: false }));

      const result = await service.findCoordinatesByName('Berlin');

      expect(result).toBeUndefined();
    });
  });

  describe('findCoordinatesByNameOrFail', () => {
    it('returns the result when found', async () => {
      const raw: RawGeocodingApiResponse = {
        results: [
          { id: 1, name: 'Berlin', latitude: 52.52, longitude: 13.405, country_code: 'DE' },
        ],
      };
      const service = new GeocodingService(
        mockFetch({ ok: true, json: () => Promise.resolve(raw) }),
      );

      await expect(service.findCoordinatesByNameOrFail('Berlin')).resolves.toEqual(
        GeocodingMapper.fromApiResponse(raw.results![0]),
      );
    });

    it('throws a descriptive error when no result is found', async () => {
      const service = new GeocodingService(mockFetch({ ok: false }));

      await expect(service.findCoordinatesByNameOrFail('Nowhereland')).rejects.toThrow(
        'Failed to find coordinates for place name: Nowhereland',
      );
    });
  });
});
