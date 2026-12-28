import { CityDef } from '../sim/types';
import { hongKong } from './hongkong';
import { tokyo } from './tokyo';
import { newYork } from './newyork';
import { london } from './london';
import { beijing } from './beijing';
import { paris } from './paris';

/** Add a city here: write a builder like hongkong.ts, then register its loader. */
export const CITIES: { id: string; name: string; zh: string; load: () => CityDef }[] = [
  { id: 'hong-kong', name: 'Hong Kong', zh: '香港', load: hongKong },
  { id: 'tokyo', name: 'Tokyo', zh: '東京', load: tokyo },
  { id: 'new-york', name: 'New York', zh: 'NYC', load: newYork },
  { id: 'london', name: 'London', zh: 'LONDON', load: london },
  { id: 'beijing', name: 'Beijing', zh: '北京', load: beijing },
  { id: 'paris', name: 'Paris', zh: 'PARIS', load: paris },
];
