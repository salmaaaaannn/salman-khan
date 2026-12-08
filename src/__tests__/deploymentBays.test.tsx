import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { bays } from '../data/deployment-bays';
import { Deployments } from '../deployments/Deployments';
import { layoutFor } from '../deployments/three/layouts';
import { createPacketSim } from '../deployments/three/packets';
import { fitDistance, highlightFor, neighbours } from '../deployments/three/spec';

describe('bay data', () => {
  it('has all eight featured projects in order', () => {
    expect(bays.map((b) => b.name)).toEqual([
      'NURA AI',
      'Royals ScoutIQ',
      '2D Metaverse',
      'CyberDome',
      'EvoCity Nexus',
      'CyberShield-X',
      'AI Fitness Tracker',
      'SmartWrite',
    ]);
  });

  it('gives every project a valid directed architecture with unique node ids', () => {
    for (const bay of bays) {
      const ids = new Set(bay.architecture.nodes.map((n) => n.id));
      expect(ids.size).toBe(bay.architecture.nodes.length);
      expect(bay.architecture.edges.length).toBeGreaterThan(0);
      for (const e of bay.architecture.edges) {
        expect(ids.has(e.from)).toBe(true);
        expect(ids.has(e.to)).toBe(true);
      }
    }
  });
});

describe.each([false, true])('layouts (portrait=%s)', (portrait) => {
  it.each(bays.map((b) => b.id))('%s: every route joins two drawn nodes and ids are unique', (id) => {
    const bay = bays.find((b) => b.id === id)!;
    const spec = layoutFor(bay, portrait);
    const ids = new Set(spec.nodes.map((n) => n.id));
    expect(ids.size).toBe(spec.nodes.length);
    for (const r of spec.routes) {
      expect(ids.has(r.from)).toBe(true);
      expect(ids.has(r.to)).toBe(true);
      expect(r.points.length).toBeGreaterThanOrEqual(2);
    }
    expect(new Set(spec.routes.map((r) => r.id)).size).toBe(spec.routes.length);
    expect(spec.extent.maxX).toBeGreaterThan(spec.extent.minX);
  });

  it('draws every architecture node', () => {
    for (const bay of bays) {
      const spec = layoutFor(bay, portrait);
      const drawn = new Set(spec.nodes.map((n) => n.id));
      for (const n of bay.architecture.nodes) expect(drawn.has(n.id), `${bay.id}:${n.id}`).toBe(true);
    }
  });

  it('is deterministic', () => {
    for (const bay of bays) {
      expect(layoutFor(bay, portrait).nodes.map((n) => n.scatter)).toEqual(layoutFor(bay, portrait).nodes.map((n) => n.scatter));
    }
  });
});

describe('scene helpers', () => {
  const nura = layoutFor(bays[0]!, false);

  it('lights a node, its neighbours and the links between them', () => {
    const lit = highlightFor(nura, 'ocr');
    expect(lit.nodes.has('ocr')).toBe(true);
    expect(lit.nodes.has('api')).toBe(true);
    expect(lit.nodes.has('ml')).toBe(true);
    expect(neighbours(nura, 'ocr')).toContain('ML Risk Engine');
  });

  it('fits a wider canvas with a nearer camera than a narrow one', () => {
    const { extent, rot } = nura;
    expect(fitDistance(extent, rot, 30, 2.4)).toBeLessThan(fitDistance(extent, rot, 30, 0.8));
  });

  it('runs packets deterministically and keeps them on their routes', () => {
    const spec = layoutFor(bays[1]!, false);
    const a = createPacketSim(spec.routes, 8, spec.startIds);
    const b = createPacketSim(spec.routes, 8, spec.startIds);
    for (let i = 0; i < 200; i += 1) {
      a.step(0.05, () => undefined);
      b.step(0.05, () => undefined);
    }
    expect(a.packets).toEqual(b.packets);
    const out: [number, number, number] = [0, 0, 0];
    a.positionOf(0, 0, out);
    expect(out.every(Number.isFinite)).toBe(true);
  });
});

describe('Deployments section', () => {
  it('renders eight labelled bays with status, figures and a keyboard-reachable component index', () => {
    render(<Deployments />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.replace(/\d{2}$/, ''))).toEqual([
      'NURA AI',
      'Royals ScoutIQ',
      '2D Metaverse',
      'CyberDome',
      'EvoCity Nexus',
      'CyberShield-X',
      'AI Fitness Tracker',
      'SmartWrite',
    ]);
    const nav = screen.getByRole('group', { name: 'Featured projects' });
    expect(within(nav).getAllByRole('button')).toHaveLength(8);
    // Roving tabindex: one tab stop per bay.
    const toolbars = screen.getAllByRole('toolbar');
    expect(toolbars).toHaveLength(8);
    for (const t of toolbars) {
      const stops = within(t).getAllByRole('button').filter((b) => b.getAttribute('tabindex') === '0');
      expect(stops).toHaveLength(1);
    }
  });

  it('pins a part on click and describes what it connects to', () => {
    render(<Deployments />);
    const chip = screen.getAllByRole('button', { name: 'OCR Engine' })[0]!;
    fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Extracts lab values and text from uploaded medical reports/)).toBeInTheDocument();
    fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'false');
  });
});
