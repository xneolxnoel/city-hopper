import { CityDef } from '../sim/types';
import { hongKong } from './hongkong';
import { tokyo } from './tokyo';
import { newYork } from './newyork';

/** Add a city here: write a builder like hongkong.ts, then register its loader. */
export const CITIES: { id: string; name: string; zh: string; load: () => CityDef }[] = [
  { id: 'hong-kong', name: 'Hong Kong', zh: '香港', load: hongKong },
  { id: 'tokyo', name: 'Tokyo', zh: '東京', load: tokyo },
  { id: 'new-york', name: 'New York', zh: 'NYC', load: newYork },
];
