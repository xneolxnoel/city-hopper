import { CityDef } from '../sim/types';
import { hongKong } from './hongkong';

/** Add a city here: write a builder like hongkong.ts, then register its loader. */
export const CITIES: { id: string; name: string; zh: string; load: () => CityDef }[] = [
  { id: 'hong-kong', name: 'Hong Kong', zh: '香港', load: hongKong },
];
