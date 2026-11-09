import { Hemisphere, WeatherState } from '../types/earthSystems';
import { defaultWeatherState, getMonsoonRegion, getWeatherFeatures, getWeatherTopic } from '../content/atmosphere';

export const weatherProgress = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
export const weatherStage = (value: number) => Math.min(3, Math.floor(weatherProgress(value) * 4));

export function sanitizeWeather(input: unknown, focus?: string): WeatherState {
  const initial = defaultWeatherState(focus);
  if (!input || typeof input !== 'object' || Array.isArray(input)) return initial;
  const raw = input as Partial<WeatherState>;
  const view = getWeatherTopic(raw.view)?.id ?? initial.view;
  const hemisphere = raw.hemisphere;
  return {
    view,
    pressure: raw.pressure === 'high' ? 'high' : 'low',
    thermal: raw.thermal === 'cold' ? 'cold' : 'warm',
    hemisphere: hemisphere === 'south' || hemisphere === 'equator' ? hemisphere : 'north',
    season: typeof raw.season === 'number' ? weatherProgress(raw.season) : initial.season,
    region: getMonsoonRegion(raw.region)?.id ?? initial.region,
    centerShift: typeof raw.centerShift === 'number' && Number.isFinite(raw.centerShift) ? Math.max(-1, Math.min(1, raw.centerShift)) : 0,
    feature: getWeatherFeatures(view).some(item => item.id === raw.feature) ? raw.feature! : '',
  };
}

// Heating changes column depth first. Redistribution preserves the 32 markers.
export function thermalColumns(value: number) {
  const progress = weatherProgress(value);
  const heat = weatherProgress((progress - .2) / .3);
  const transfer = Math.ceil(weatherProgress((progress - .5) / .5) * 4);
  return {
    warmHeight: 1.25 + .4 * heat, coldHeight: 1.25 - .2 * heat,
    warmCount: 16 - transfer, coldCount: 16 + transfer,
    developed: transfer > 0, returnFlow: progress >= .75,
  };
}

export function pressureRotation(kind: 'low' | 'high', hemisphere: Hemisphere) {
  if (hemisphere === 'equator') return 0;
  return (kind === 'low' ? 1 : -1) * (hemisphere === 'north' ? 1 : -1);
}

// In the north-up view, world -Z is North and +X is East.
export function pressureSpiral(kind: 'low' | 'high', hemisphere: Hemisphere, arm: number, value: number, shift = 0): [number, number, number] {
  const progress = weatherProgress(value);
  const radius = kind === 'low' ? 1.58 - 1.22 * progress : .36 + 1.22 * progress;
  const angle = arm * Math.PI / 2 + pressureRotation(kind, hemisphere) * progress * Math.PI * 1.1;
  return [shift * .7 + radius * Math.cos(angle), .035, -radius * Math.sin(angle)];
}

// Offsets are illustrative, rather than estimated climate statistics.
export function pressureBelts(value: number) {
  const shift = 2 * weatherProgress(value) - 1;
  return [
    { id: 'polar-high', latitude: -86, kind: 'high' as const },
    { id: 'subpolar-low', latitude: -60 + 3 * shift, kind: 'low' as const },
    { id: 'subtropical-high', latitude: -30 + 4 * shift, kind: 'high' as const },
    { id: 'equatorial-low', latitude: 8 * shift, kind: 'low' as const },
    { id: 'subtropical-high', latitude: 30 + 4 * shift, kind: 'high' as const },
    { id: 'subpolar-low', latitude: 60 + 3 * shift, kind: 'low' as const },
    { id: 'polar-high', latitude: 86, kind: 'high' as const },
  ];
}

export function itczLatitude(longitude: number, season: number) {
  const distance = (center: number) => Math.min(Math.abs(longitude - center), 360 - Math.abs(longitude - center));
  const land = Math.max(Math.exp(-(distance(15) ** 2) / 1500), Math.exp(-(distance(95) ** 2) / 1500), Math.exp(-(distance(-65) ** 2) / 1000));
  return (2 * weatherProgress(season) - 1) * (4 + 9 * land);
}

export function seasonLabel(value: number) {
  const progress = weatherProgress(value);
  if (progress < .1) return 'Tháng 1';
  if (progress > .9) return 'Tháng 7';
  return 'Đối chiếu hai mùa';
}
