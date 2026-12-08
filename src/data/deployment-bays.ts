/**
 * The eight featured project bays: copy plus interactive 3D architecture model, in display order.
 * Copy is sourced from content.ts (the single source of truth).
 */
import { content } from './content';
import type { Deployment, DeploymentStatus } from './content.types';
import type { BayArchitecture, BayId } from './bay-architecture.types';
import { projectArchitectures } from './projects-architecture';

export interface BayCopy {
  readonly id: BayId;
  readonly name: string;
  readonly description: string;
  readonly status: DeploymentStatus;
  readonly stack: readonly string[];
  readonly metrics: readonly string[];
  /** At most three. */
  readonly details: readonly string[];
  /** What the readout says before anything is selected. */
  readonly hint: string;
  /** What one node on the stage is called here, for the component index. */
  readonly indexLabel: string;
  /** Which bottom corner of the stage the readout takes. */
  readonly readoutSide: 'left' | 'right';
  readonly githubUrl?: string;
  readonly demoUrl?: string;
}

export interface Bay extends BayCopy {
  readonly architecture: BayArchitecture;
}

function itemOf(id: BayId): Deployment {
  const item = content.deployments.items.find((d) => d.id === id);
  if (!item) throw new Error(`deployment-bays: content.ts has no deployment "${id}"`);
  return item;
}

function makeBay(id: BayId, hint: string, indexLabel: string, readoutSide: 'left' | 'right' = 'left'): Bay {
  const item = itemOf(id);
  return {
    id,
    name: item.name,
    description: item.description,
    status: item.status,
    stack: item.stack,
    metrics: item.metrics,
    details: item.details.slice(0, 3),
    hint,
    indexLabel,
    readoutSide,
    githubUrl: item.githubUrl,
    demoUrl: item.demoUrl,
    architecture: projectArchitectures[id],
  };
}

export const bays: readonly Bay[] = [
  makeBay('nura-ai', 'Hover or tap a node to trace the screening and OCR flow.', 'Services', 'left'),
  makeBay('royals-scoutiq', 'Hover or tap a node to trace hybrid SQL + pgvector RAG.', 'Components', 'left'),
  makeBay('2d-metaverse', 'Hover or tap a node to trace Colyseus sync and WebRTC.', 'Subsystems', 'left'),
  makeBay('cyberdome', 'Hover or tap a node to trace ML detection and anomaly scoring.', 'Pipeline stages', 'left'),
  makeBay('evocity-nexus', 'Hover or tap a node to trace PostGIS to 3D city rendering.', 'Digital twin nodes', 'left'),
  makeBay('cybershield-x', 'Hover or tap a node to trace threat detection and attack graphs.', 'Modules', 'left'),
  makeBay('ai-fitness-tracker', 'Hover or tap a node to trace workout tracking and AI guidance.', 'Components', 'left'),
  makeBay('smartwrite', 'Hover or tap a node to trace text processing and LLM refinement.', 'Components', 'left'),
];

export const bayCopy = {
  heading: content.deployments.heading,
  lead: content.deployments.lead,
  detailsLabel: content.deployments.detailsLabel,
  railLabel: 'Featured projects',
  hudBay: 'Project bay',
  assembly: 'Assembly',
  connectsTo: 'Connects to',
  indexHeading: 'Architecture index',
  clusterGroup: 'Modules',
  loading3d: 'Bringing the architecture online',
  legend: {
    call: 'Request',
    flow: 'Data flow',
    event: 'Event',
    return: 'Response',
    control: 'Auth / control',
    mesh: 'Mesh link',
    phase2: 'Planned / proposed',
    packet: 'Data in flight',
  },
} as const;
