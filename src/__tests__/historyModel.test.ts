import { describe, expect, it } from 'vitest';
import { content } from '../data/content';
import { buildModel, monthIndexOf, monthLabel, parseMonth, parseRange } from '../history/timelineModel';

const NOW = new Date(2026, 9, 29);

describe('history timeline model', () => {
  it('reads months and ranges out of the copy', () => {
    expect(parseMonth('Apr 2026')).toBe(2026 * 12 + 3);
    expect(parseRange('Jul 2025 — Mar 2026', NOW)).toEqual({ start: 2025 * 12 + 6, end: 2026 * 12 + 3 });
    const live = parseRange('Apr 2026 — present', NOW);
    expect(live?.start).toBe(2026 * 12 + 3);
    expect(live?.end).toBeCloseTo(monthIndexOf(NOW), 5);
    expect(parseMonth('no date here')).toBeNull();
  });

  it('keeps every employer, newest first, with its span in the copy words', () => {
    const model = buildModel(content.history.entries, NOW);
    expect(model.stations).toHaveLength(content.history.entries.length);
    const starts = model.stations.map((s) => s.start);
    expect([...starts].sort((a, b) => b - a)).toEqual(starts);
    expect(model.stations[0]?.short).toBe('NK IMPEX');
    expect(model.stations[0]?.dates).toBe('Aug 2026 — Oct 2026');
    expect(model.stations[0]?.current).toBe(false);
    expect(model.stations[1]?.short).toBe('Entwicklera');
    expect(model.stations[1]?.dates).toBe('Apr 2025 — Jun 2025');
  });

  it('labels year marks inside the span', () => {
    const model = buildModel(content.history.entries, NOW);
    expect(model.years.map((y) => y.year)).toEqual([2026]);
    expect(monthLabel(2026 * 12 + 3)).toBe('APR 2026');
  });
});
