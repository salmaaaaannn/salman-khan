/**
 * Generic layered 3D architecture layout builder for project bays.
 * Computes a topological rank (column in landscape, row in portrait) from directed edges,
 * maps each BayNodeKind to a distinct 3D geometry/tone, generates zone plates, and routes
 * smooth quadratic bezier / direct edges so BayScene animates packets along the real data flow.
 */
import type { BayArchitecture, BayEdgeKind, BayNode, BayNodeKind } from '../../../data/bay-architecture.types';
import { extentOf, makeNode, type DecorId, type SceneNode, type ScenePlate, type SceneRoute, type SceneSpec, type Shape, type Tone, type Vec3 } from '../spec';
import { face, quad, route, type LayoutOptions } from './common';

function shapeForKind(kind: BayNodeKind): { shape: Shape; tone: Tone; size: Vec3; labelBox?: readonly [number, number] } {
  switch (kind) {
    case 'frontend':
      return { shape: 'slab', tone: 'soft', size: [2.35, 0.92, 0.34] };
    case 'gateway':
    case 'orchestrator':
      return { shape: 'oct', tone: 'core', size: [1.65, 1.65, 1.65], labelBox: [2.6, 0.8] };
    case 'core':
      return { shape: 'oct', tone: 'core', size: [1.85, 1.85, 1.85], labelBox: [2.8, 0.85] };
    case 'store':
      return { shape: 'cyl', tone: 'cyan', size: [1.55, 1.4, 1.55], labelBox: [2.1, 0.8] };
    case 'integration':
    case 'cloud':
      return { shape: 'stack', tone: 'soft', size: [2.15, 0.96, 0.6], labelBox: [2.2, 0.8] };
    case 'eval':
      return { shape: 'slab', tone: 'soft', size: [2.3, 0.92, 0.34] };
    case 'bus':
      return { shape: 'ring', tone: 'cyan', size: [1.7, 1.7, 0.5], labelBox: [2.4, 0.8] };
    case 'control':
    case 'integration-phase2':
      return { shape: 'slab', tone: 'slate', size: [2.1, 0.84, 0.3] };
    default:
      return { shape: 'slab', tone: 'cyan', size: [2.25, 0.88, 0.32] };
  }
}

/** Longest-path topological rank from entry nodes so data flows left -> right (top -> bottom in portrait). */
function computeRanks(arch: BayArchitecture): Map<string, number> {
  const rank = new Map<string, number>();
  for (const n of arch.nodes) rank.set(n.id, 0);

  for (let pass = 0; pass < arch.nodes.length; pass += 1) {
    let changed = false;
    for (const e of arch.edges) {
      const rFrom = rank.get(e.from) ?? 0;
      const rTo = rank.get(e.to) ?? 0;
      if (rTo <= rFrom) {
        rank.set(e.to, rFrom + 1);
        changed = true;
      }
    }
    if (!changed) break;
  }
  return rank;
}

export function pipelineLayout(arch: BayArchitecture, { portrait }: LayoutOptions, decor: readonly DecorId[] = ['wave']): SceneSpec {
  const ranks = computeRanks(arch);
  const byRank = new Map<number, BayNode[]>();
  let maxRank = 0;
  for (const n of arch.nodes) {
    const r = ranks.get(n.id) ?? 0;
    maxRank = Math.max(maxRank, r);
    const list = byRank.get(r) ?? [];
    list.push(n);
    byRank.set(r, list);
  }

  const colSpacing = portrait ? 2.8 : Math.min(3.5, Math.max(2.6, 15.5 / Math.max(1, maxRank + 1)));
  const rowSpacing = portrait ? 2.55 : 2.15;

  const nodes: SceneNode[] = [];
  const at = new Map<string, SceneNode>();
  let index = 0;

  for (let r = 0; r <= maxRank; r += 1) {
    const col = byRank.get(r) ?? [];
    const colOffset = (r - maxRank / 2) * colSpacing;
    col.forEach((n, rowIdx) => {
      const rowOffset = (rowIdx - (col.length - 1) / 2) * rowSpacing;
      const spec = shapeForKind(n.kind);
      const pos: Vec3 = portrait
        ? [rowOffset, -colOffset, (r % 2 === 0 ? 0.12 : -0.12)]
        : [colOffset, -rowOffset, (rowIdx % 2 === 0 ? 0.16 : -0.16)];

      const isOctOrRing = spec.shape === 'oct' || spec.shape === 'ring';
      const isCyl = spec.shape === 'cyl';
      const labelAt: Vec3 = isOctOrRing
        ? [0, -spec.size[1] / 2 - 0.36, 0.25]
        : isCyl
          ? [0, 0, spec.size[2] / 2 + 0.08]
          : [0, 0, spec.size[2] / 2 + 0.02];

      const node = makeNode(
        {
          id: n.id,
          label: n.label,
          kind: n.kind,
          shape: spec.shape,
          pos,
          size: spec.size,
          tone: spec.tone,
          ghost: n.kind === 'integration-phase2',
          labelSize: portrait ? 0.18 : 0.17,
          labelAt,
          labelBox: spec.labelBox ?? [spec.size[0], spec.size[1]],
          plate: isOctOrRing,
          group: n.group,
          order: maxRank > 0 ? r / maxRank : 0,
        },
        index,
      );
      index += 1;
      nodes.push(node);
      at.set(node.id, node);
    });
  }

  // Group zone plates behind each architectural group
  const plates: ScenePlate[] = [];
  for (const g of arch.groups) {
    const members = nodes.filter((n) => n.group === g.id);
    if (members.length === 0) continue;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const m of members) {
      minX = Math.min(minX, m.pos[0] - m.size[0] / 2);
      maxX = Math.max(maxX, m.pos[0] + m.size[0] / 2);
      minY = Math.min(minY, m.pos[1] - m.size[1] / 2);
      maxY = Math.max(maxY, m.pos[1] + m.size[1] / 2);
    }
    plates.push({
      id: `zone-${g.id}`,
      label: g.label.toUpperCase(),
      pos: [(minX + maxX) / 2, (minY + maxY) / 2, -1.05],
      size: [Math.max(2.6, maxX - minX + 1.0), Math.max(1.8, maxY - minY + 1.0)],
      plane: 'xy',
      tone: 'slate',
    });
  }

  // Directed routes with smooth curve midpoints
  const routes: SceneRoute[] = [];
  const usedKinds = new Set<BayEdgeKind>();
  for (const e of arch.edges) {
    const a = at.get(e.from);
    const b = at.get(e.to);
    if (!a || !b) continue;
    usedKinds.add(e.kind);
    const pA = portrait ? face(a, 'b', 0.04) : face(a, 'r', 0.04);
    const pB = portrait ? face(b, 't', 0.04) : face(b, 'l', 0.04);
    const mid: Vec3 = [
      (pA[0] + pB[0]) / 2,
      (pA[1] + pB[1]) / 2,
      Math.max(pA[2], pB[2]) + 0.28,
    ];
    routes.push(route(e, quad(pA, mid, pB, 14), { packets: e.kind !== 'phase2' }));
  }

  const inDegree = new Map<string, number>();
  for (const e of arch.edges) inDegree.set(e.to, (inDegree.get(e.to) ?? 0) + 1);
  const startIds = arch.nodes.filter((n) => (inDegree.get(n.id) ?? 0) === 0).map((n) => n.id);

  return {
    id: arch.id,
    nodes,
    routes,
    plates,
    extent: extentOf(nodes, plates, routes),
    rot: portrait ? { x: 0.06, y: 0.08 } : { x: 0.14, y: -0.12 },
    startIds: startIds.length > 0 ? startIds : [arch.nodes[0]?.id ?? 'ui'],
    decor,
    clusters: [],
    initialOpen: null,
    legend: Array.from(usedKinds),
  };
}
