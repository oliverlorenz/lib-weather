import { mapWeatherCodeToCondition } from './weather.condition';

describe('mapWeatherCodeToCondition', () => {
  it.each([
    [0, 'clear'],
    [1, 'cloudy'],
    [2, 'cloudy'],
    [3, 'cloudy'],
    [45, 'fog'],
    [48, 'fog'],
    [61, 'rain'],
    [80, 'rain'],
    [71, 'snow'],
    [85, 'snow'],
    [95, 'thunderstorm'],
    [99, 'thunderstorm'],
  ] as const)('maps WMO code %i to %s', (code, condition) => {
    expect(mapWeatherCodeToCondition(code)).toBe(condition);
  });

  it('falls back to cloudy for an unknown code', () => {
    expect(mapWeatherCodeToCondition(-1)).toBe('cloudy');
  });
});
