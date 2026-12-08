import { describe, expect, it } from 'vitest';
import { content } from '../data/content';

const ALLOWED_STATUS = ['Built', 'In development', 'Prototype delivered', 'Scoping'];
const EXPECTED_PROJECTS = [
  'NURA AI',
  'Royals ScoutIQ',
  '2D Metaverse',
  'CyberDome',
  'EvoCity Nexus',
  'CyberShield-X',
  'AI Fitness Tracker',
  'SmartWrite',
];

describe('content integrity', () => {
  it('lists all eight featured projects in order', () => {
    expect(content.deployments.items.map((d) => d.name)).toEqual(EXPECTED_PROJECTS);
  });

  it('uses only the allowed status values', () => {
    for (const d of content.deployments.items) expect(ALLOWED_STATUS).toContain(d.status);
  });

  it('has unique deployment ids', () => {
    const ids = content.deployments.items.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has three first-rank hackathon achievements', () => {
    expect(content.recognition.quotes.map((q) => q.author)).toEqual([
      '1st Rank — Jai Hind College Hackathon 2026',
      '1st Rank — KC College Hackathon 2026',
      '1st Rank — Kirti College Hackathon 2026',
    ]);
  });

  it('contains no leaked secrets or phone numbers inside achievement quotes', () => {
    for (const q of content.recognition.quotes) {
      const text = [q.attribution, q.context, ...q.text, q.pull ?? '', ...(q.bullets ?? [])].join(' ');
      expect(text).not.toMatch(/@|\+?\d[\d\s-]{8,}\d/);
    }
  });

  it('has seven pipeline stages with sequential indexes', () => {
    expect(content.howIWork.stages.map((s) => s.index)).toEqual([0, 1, 2, 3, 4, 5, 6].map((i) => content.howIWork.stages[0].index + i));
    expect(content.howIWork.stages).toHaveLength(7);
  });
});
