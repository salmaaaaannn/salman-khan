import { Color } from 'three';
import type { SceneRoute, Tone } from './spec';

export const TONES: Readonly<Record<Tone, { edge: Color; emissive: Color; fill: Color; title: string; sub: string }>> = {
  cyan: { edge: new Color('#1558c9'), emissive: new Color('#1558c9'), fill: new Color('#0a1318'), title: '#dcf8ff', sub: '#8aeefc' },
  soft: { edge: new Color('#8eb4f0'), emissive: new Color('#8eb4f0'), fill: new Color('#0c161b'), title: '#e8fbff', sub: '#9ae9f6' },
  slate: { edge: new Color('#94a3b8'), emissive: new Color('#64748b'), fill: new Color('#0d1014'), title: '#e2e8f0', sub: '#b9c4d3' },
  core: { edge: new Color('#b9cff5'), emissive: new Color('#1558c9'), fill: new Color('#0b1c22'), title: '#ffffff', sub: '#b9cff5' },
};

export const noRaycast = () => null;

export const ROUTE_STYLE: Readonly<Record<SceneRoute['kind'], { color: string; width: number; dashed: boolean; base: number }>> = {
  call: { color: '#1558c9', width: 1.6, dashed: false, base: 0.5 },
  flow: { color: '#1558c9', width: 2.1, dashed: false, base: 0.7 },
  event: { color: '#1558c9', width: 1.7, dashed: true, base: 0.6 },
  return: { color: '#7dd3fc', width: 1.6, dashed: false, base: 0.5 },
  control: { color: '#38bdf8', width: 1.5, dashed: true, base: 0.55 },
  mesh: { color: '#1558c9', width: 1.3, dashed: false, base: 0.4 },
  phase2: { color: '#0e4296', width: 1.5, dashed: true, base: 0.45 },
};

