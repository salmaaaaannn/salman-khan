import type { Bay } from '../../../data/deployment-bays';
import type { SceneSpec } from '../spec';
import { pipelineLayout } from './pipelineLayout';

/** The scene for a bay, in the landscape or the phone arrangement. */
export function layoutFor(bay: Bay, portrait: boolean): SceneSpec {
  const opts = { portrait };
  switch (bay.id) {
    case 'royals-scoutiq':
    case '2d-metaverse':
    case 'evocity-nexus':
      return pipelineLayout(bay.architecture, opts, ['orbits']);
    default:
      return pipelineLayout(bay.architecture, opts, ['wave']);
  }
}
