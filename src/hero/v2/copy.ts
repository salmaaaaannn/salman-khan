import { content } from '../../data/content';
import type { StreamLine } from './stream';

/** Hero-only strings. Everything numeric is read from content.ts so the figures on screen are the real ones. */
export const TAGLINE_A = 'AI-powered.';
export const TAGLINE_B = 'Full-stack engineered.';
export const CAPTION = '8 AI & FULL-STACK PROJECTS · 3x HACKATHON 1ST-RANK WINNER';
export const SERVICE_COUNT = 8;
export const AGENT_COUNT = 3;

const [firstName, lastName] = content.meta.name.split(' ');
export { firstName, lastName };

/** The eyebrow without the lead-in: the hero states the role & location. */
export const EYEBROW = content.hero.eyebrow;

const stage = (id: string) => content.howIWork.stages.find((s) => s.id === id);
const num = (id: string, i = 0) => stage(id)?.numbers[i]?.value ?? '';

/** The agent console: research folds in here, then the pipeline runs through to deploy. */
export const CONSOLE_LINES: readonly StreamLine[] = [
  { tag: 'research', text: `${num('research')} AI & full-stack systems` },
  { tag: 'scope', text: `NURA AI: ${num('prd')} diseases screened` },
  { tag: 'rag', text: 'Royals ScoutIQ: SQL + pgvector + Gemini' },
  { tag: 'realtime', text: '2D Metaverse: Phaser 3 + Colyseus + WebRTC' },
  { tag: 'qa', text: 'Postman API & ML model evaluation', ok: true },
  { tag: 'deploy', text: `${num('deploy', 1)}x 1st-rank hackathon winner`, ok: true },
];

/** The DEPLOY pane (stage 07 of 07): verified projects and milestones. */
export const DEPLOY_LINES: readonly StreamLine[] = [
  { tag: 'nura-ai', text: 'healthcare OCR + ML', ok: true },
  { tag: 'scoutiq', text: 'hybrid RAG + Gemini', ok: true },
  { tag: 'metaverse', text: 'Phaser + Colyseus + WebRTC', ok: true },
  { tag: 'cyberdome', text: 'XGBoost + Isolation Forest', ok: true },
  { tag: 'evocity', text: 'R3F + CesiumJS + PostGIS', ok: true },
  { tag: 'shield-x', text: 'attack graph + UEBA' },
  { tag: 'fitness', text: '1st Rank KC College 2026', ok: true },
  { tag: 'smartwrite', text: 'LLM writing assistant', ok: true },
  { tag: 'nk-impex', text: 'Next.js B2C + Razorpay', ok: true },
  { tag: 'entwicklera', text: 'React + Node + MongoDB', ok: true },
  { tag: 'mca', text: 'K J Somaiya (expected 2028)' },
];

/** The same lines as plain text for assistive tech: the animated rows are aria-hidden. */
export const lineToText = (l: StreamLine): string => `${l.tag}: ${l.text}${l.ok ? ', passed' : ''}`;

export const SATELLITES = ['FASTAPI', 'PGVECTOR', 'GEMINI AI'] as const;
