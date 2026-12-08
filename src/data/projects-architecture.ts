/**
 * Interactive 3D architecture models for Salman Khan's 8 featured projects.
 * Each model defines typed nodes (frontend, gateway, service, store, core, pipeline, integration, etc.)
 * and directed edges so BayScene animates data packets along the actual system flow.
 */
import type { BayArchitecture, BayId } from './bay-architecture.types';

export const nuraAiArchitecture: BayArchitecture = {
  id: 'nura-ai',
  fidelity: 'Implemented Next.js + FastAPI + OCR + ML pipeline · proposed components marked',
  groups: [
    { id: 'client', label: 'User Interface', summary: 'Next.js & React frontend for appointment booking, health chat, and report uploads.' },
    { id: 'api', label: 'API & Auth', summary: 'Validated FastAPI REST layer with authentication and request validation.' },
    { id: 'ai', label: 'AI & ML Services', summary: 'AI health chat, medical-report OCR engine, and ML risk assessment across 13–15 diseases.' },
    { id: 'data', label: 'Data & Results', summary: 'Clinical record storage and structured screening results returned to the patient.' },
  ],
  nodes: [
    { id: 'ui', label: 'User Interface', kind: 'frontend', role: 'Next.js & React app for booking, chat, and report upload', group: 'client' },
    { id: 'api', label: 'FastAPI Layer', kind: 'gateway', role: 'Validated REST API connecting frontend to AI/ML services', group: 'api' },
    { id: 'auth', label: 'Auth Gate', kind: 'control', role: 'Session & access validation (proposed RBAC hardening)', group: 'api' },
    { id: 'chat', label: 'AI Health Chat', kind: 'orchestrator', role: 'LLM-assisted symptom triage and patient Q&A', group: 'ai' },
    { id: 'ocr', label: 'OCR Engine', kind: 'pipeline', role: 'Extracts lab values and text from uploaded medical reports', group: 'ai' },
    { id: 'ml', label: 'ML Risk Engine', kind: 'core', role: 'Disease screening & risk scoring across 13–15 conditions', group: 'ai' },
    { id: 'db', label: 'Clinical Store', kind: 'store', role: 'Stores appointments, extracted reports, and screening history', group: 'data' },
    { id: 'results', label: 'Screening Results', kind: 'eval', role: 'Actionable risk summary, appointment confirmation, and guidance', group: 'data' },
  ],
  edges: [
    { from: 'ui', to: 'api', kind: 'call' },
    { from: 'api', to: 'auth', kind: 'control' },
    { from: 'api', to: 'chat', kind: 'flow' },
    { from: 'api', to: 'ocr', kind: 'flow' },
    { from: 'ocr', to: 'ml', kind: 'flow' },
    { from: 'chat', to: 'ml', kind: 'call' },
    { from: 'ml', to: 'db', kind: 'call' },
    { from: 'ml', to: 'results', kind: 'return' },
    { from: 'db', to: 'results', kind: 'return' },
  ],
};

export const royalsScoutIqArchitecture: BayArchitecture = {
  id: 'royals-scoutiq',
  fidelity: 'Implemented Next.js + FastAPI + PostgreSQL/pgvector + Gemini RAG pipeline',
  groups: [
    { id: 'client', label: 'Frontend', summary: 'Next.js & TypeScript scouting console for auction, opposition, and Playing XI analysis.' },
    { id: 'backend', label: 'FastAPI & Ingestion', summary: 'FastAPI backend and player data processing pipeline normalizing match statistics.' },
    { id: 'storage', label: 'PostgreSQL & pgvector', summary: 'Structured SQL player tables paired with pgvector embeddings.' },
    { id: 'rag', label: 'Hybrid RAG & Gemini', summary: 'Hybrid SQL + vector retrieval feeding Gemini AI for evidence-based scouting insights.' },
  ],
  nodes: [
    { id: 'frontend', label: 'Next.js UI', kind: 'frontend', role: 'TypeScript dashboard for auction, comparison, and XI selection', group: 'client' },
    { id: 'fastapi', label: 'FastAPI', kind: 'gateway', role: 'Async Python API orchestrating structured and semantic queries', group: 'backend' },
    { id: 'ingest', label: 'Player Processing', kind: 'pipeline', role: 'Normalizes batting, bowling, matchup, and auction metrics', group: 'backend' },
    { id: 'postgres', label: 'PostgreSQL', kind: 'store', role: 'Structured relational store for player stats and match logs', group: 'storage' },
    { id: 'pgvector', label: 'pgvector', kind: 'store', role: 'Vector index for scouting notes and semantic player profiles', group: 'storage' },
    { id: 'hybrid', label: 'Hybrid Retrieval', kind: 'service', role: 'Combines SQL filters with vector similarity search', group: 'rag' },
    { id: 'rag', label: 'RAG Pipeline', kind: 'orchestrator', role: 'Assembles grounded player context and statistical evidence', group: 'rag' },
    { id: 'gemini', label: 'Gemini AI', kind: 'core', role: 'Generates tactical scouting, Playing XI, and Impact Player briefs', group: 'rag' },
    { id: 'insights', label: 'Scouting Insights', kind: 'eval', role: 'Evidence-backed recommendations delivered to coaching staff', group: 'rag' },
  ],
  edges: [
    { from: 'frontend', to: 'fastapi', kind: 'call' },
    { from: 'fastapi', to: 'ingest', kind: 'flow' },
    { from: 'ingest', to: 'postgres', kind: 'call' },
    { from: 'ingest', to: 'pgvector', kind: 'call' },
    { from: 'postgres', to: 'hybrid', kind: 'flow' },
    { from: 'pgvector', to: 'hybrid', kind: 'flow' },
    { from: 'hybrid', to: 'rag', kind: 'flow' },
    { from: 'rag', to: 'gemini', kind: 'call' },
    { from: 'gemini', to: 'insights', kind: 'return' },
  ],
};

export const metaverse2dArchitecture: BayArchitecture = {
  id: '2d-metaverse',
  fidelity: 'Implemented React + Phaser 3 + Colyseus + WebSockets + WebRTC subsystems',
  groups: [
    { id: 'client', label: 'Client & Engine', summary: 'React UI shell paired with the Phaser 3 2D virtual office renderer.' },
    { id: 'server', label: 'Colyseus & State Sync', summary: 'Authoritative Colyseus room server synchronizing avatars and movement over WebSockets.' },
    { id: 'subsystems', label: 'Connected Subsystems', summary: 'Proximity-based WebRTC video calls and real-time collaborative whiteboard.' },
  ],
  nodes: [
    { id: 'react-ui', label: 'React UI', kind: 'frontend', role: 'HUD, room controls, participant list, and media toggles', group: 'client' },
    { id: 'phaser', label: 'Phaser 3 Engine', kind: 'core', role: '2D tilemap office, avatar sprites, and proximity zone detection', group: 'client' },
    { id: 'colyseus', label: 'Colyseus Server', kind: 'gateway', role: 'Node.js authoritative room server managing WebSocket sessions', group: 'server' },
    { id: 'sync', label: 'State Sync', kind: 'bus', role: 'Server-side delta state broadcast for avatar positions & actions', group: 'server' },
    { id: 'clients', label: 'Multiplayer Clients', kind: 'channel', role: 'Connected peers receiving live world updates at low latency', group: 'server' },
    { id: 'webrtc', label: 'WebRTC Video', kind: 'integration', role: 'Proximity-triggered peer-to-peer audio and video streams', group: 'subsystems' },
    { id: 'whiteboard', label: 'Collab Whiteboard', kind: 'service', role: 'Shared real-time drawing canvas synced across office rooms', group: 'subsystems' },
  ],
  edges: [
    { from: 'react-ui', to: 'phaser', kind: 'call' },
    { from: 'phaser', to: 'colyseus', kind: 'flow' },
    { from: 'colyseus', to: 'sync', kind: 'event' },
    { from: 'sync', to: 'clients', kind: 'flow' },
    { from: 'phaser', to: 'webrtc', kind: 'event' },
    { from: 'colyseus', to: 'whiteboard', kind: 'event' },
    { from: 'webrtc', to: 'clients', kind: 'return' },
    { from: 'whiteboard', to: 'clients', kind: 'return' },
  ],
};

export const cyberDomeArchitecture: BayArchitecture = {
  id: 'cyberdome',
  fidelity: 'Implemented Python ML pipeline (Scikit-learn, XGBoost, Isolation Forest)',
  groups: [
    { id: 'ingest', label: 'Ingestion & Features', summary: 'Telemetry collection, normalization, and feature extraction for network, IoT, UEBA, and phishing.' },
    { id: 'ml', label: 'ML Detection & Anomaly', summary: 'XGBoost supervised classifiers paired with Isolation Forest anomaly detection.' },
    { id: 'output', label: 'Classification & Console', summary: 'Threat classification and security dashboard alerts.' },
  ],
  nodes: [
    { id: 'collect', label: 'Data Collection', kind: 'channel', role: 'Ingests network flows, IoT telemetry, user logs, and URLs', group: 'ingest' },
    { id: 'process', label: 'Data Processing', kind: 'pipeline', role: 'Cleans, normalizes, and encodes multi-source security events', group: 'ingest' },
    { id: 'features', label: 'Feature Extraction', kind: 'service', role: 'Builds behavioral, packet, and lexical feature vectors', group: 'ingest' },
    { id: 'ml-detect', label: 'ML Detection', kind: 'core', role: 'Scikit-learn & XGBoost models for intrusion and phishing', group: 'ml' },
    { id: 'anomaly', label: 'Anomaly Analysis', kind: 'orchestrator', role: 'Isolation Forest scoring for UEBA and IoT deviations', group: 'ml' },
    { id: 'classify', label: 'Threat Classify', kind: 'eval', role: 'Assigns severity and attack category across 4 security modules', group: 'output' },
    { id: 'dashboard', label: 'Security Dashboard', kind: 'frontend', role: 'Displays detected threats, anomaly scores, and alert triage', group: 'output' },
  ],
  edges: [
    { from: 'collect', to: 'process', kind: 'flow' },
    { from: 'process', to: 'features', kind: 'flow' },
    { from: 'features', to: 'ml-detect', kind: 'call' },
    { from: 'features', to: 'anomaly', kind: 'call' },
    { from: 'ml-detect', to: 'classify', kind: 'flow' },
    { from: 'anomaly', to: 'classify', kind: 'flow' },
    { from: 'classify', to: 'dashboard', kind: 'return' },
  ],
};

export const evoCityNexusArchitecture: BayArchitecture = {
  id: 'evocity-nexus',
  fidelity: 'Implemented React + R3F + CesiumJS + Python + PostGIS digital twin',
  groups: [
    { id: 'geo', label: 'Geospatial & PostGIS', summary: 'Urban spatial datasets, traffic feeds, and PostGIS geographic indexing.' },
    { id: 'intel', label: 'Python Intelligence', summary: 'Spatial analysis, risk scoring, evacuation routing, and cost estimation.' },
    { id: 'twin', label: '3D Twin & AI Copilot', summary: 'Three.js / R3F + CesiumJS 3D city rendering, analytics, and AI City Copilot.' },
  ],
  nodes: [
    { id: 'geodata', label: 'Geospatial Data', kind: 'channel', role: 'City parcels, road networks, traffic, and population layers', group: 'geo' },
    { id: 'postgis', label: 'PostGIS', kind: 'store', role: 'Spatial database for geometry queries and density heatmaps', group: 'geo' },
    { id: 'py-engine', label: 'Python Engine', kind: 'core', role: 'Computes risk scores, emergency demand, and cost estimates', group: 'intel' },
    { id: 'spatial', label: 'Spatial Analysis', kind: 'pipeline', role: 'Traffic intelligence and smart evacuation path computation', group: 'intel' },
    { id: 'city-3d', label: '3D City Render', kind: 'frontend', role: 'React Three Fiber + CesiumJS interactive 3D digital twin', group: 'twin' },
    { id: 'analytics', label: 'Analytics HUD', kind: 'eval', role: 'Live heatmaps, risk overlays, and infrastructure metrics', group: 'twin' },
    { id: 'copilot', label: 'AI City Copilot', kind: 'orchestrator', role: 'Natural-language urban planning and emergency query assistant', group: 'twin' },
  ],
  edges: [
    { from: 'geodata', to: 'postgis', kind: 'flow' },
    { from: 'postgis', to: 'py-engine', kind: 'call' },
    { from: 'py-engine', to: 'spatial', kind: 'flow' },
    { from: 'spatial', to: 'city-3d', kind: 'flow' },
    { from: 'spatial', to: 'analytics', kind: 'return' },
    { from: 'city-3d', to: 'copilot', kind: 'event' },
    { from: 'analytics', to: 'copilot', kind: 'call' },
  ],
};

export const cyberShieldXArchitecture: BayArchitecture = {
  id: 'cybershield-x',
  fidelity: 'Architecture reflects implemented detection + attack graph modules; enterprise integrations planned',
  groups: [
    { id: 'ingest', label: 'Network & Processing', summary: 'Network data ingestion and stream normalization.' },
    { id: 'detect', label: 'Detection & Risk', summary: 'Network, IoT, UEBA, and vulnerability analysis modules.' },
    { id: 'graph', label: 'Attack Graph & Intel', summary: 'Attack graph visualization and threat intelligence dashboard.' },
  ],
  nodes: [
    { id: 'net-data', label: 'Network Data', kind: 'channel', role: 'Packet metadata, IoT signals, and host telemetry', group: 'ingest' },
    { id: 'proc-engine', label: 'Processing Engine', kind: 'pipeline', role: 'Parses and correlates multi-layer security events', group: 'ingest' },
    { id: 'detectors', label: 'Detection Modules', kind: 'core', role: 'Network intrusion, IoT security, UEBA, and vuln checks', group: 'detect' },
    { id: 'risk', label: 'Risk Analysis', kind: 'service', role: 'Scores exposure paths and prioritizes active vulnerabilities', group: 'detect' },
    { id: 'attack-graph', label: 'Attack Graph', kind: 'orchestrator', role: 'Maps lateral movement paths and blast radius', group: 'graph' },
    { id: 'intel-ui', label: 'Threat Dashboard', kind: 'frontend', role: 'Security intelligence console (SIEM connectors planned)', group: 'graph' },
  ],
  edges: [
    { from: 'net-data', to: 'proc-engine', kind: 'flow' },
    { from: 'proc-engine', to: 'detectors', kind: 'flow' },
    { from: 'detectors', to: 'risk', kind: 'call' },
    { from: 'risk', to: 'attack-graph', kind: 'flow' },
    { from: 'attack-graph', to: 'intel-ui', kind: 'return' },
  ],
};

export const aiFitnessTrackerArchitecture: BayArchitecture = {
  id: 'ai-fitness-tracker',
  fidelity: 'KC College Hackathon 2026 1st-Rank Winner · workout tracking & AI guidance',
  groups: [
    { id: 'client', label: 'User Interface', summary: 'Interactive workout logging and progress tracking interface.' },
    { id: 'engine', label: 'Processing & AI', summary: 'Fitness data processing and AI-driven workout recommendations.' },
    { id: 'data', label: 'Analytics & Store', summary: 'Progress analytics and persistent workout history.' },
  ],
  nodes: [
    { id: 'ui', label: 'User Interface', kind: 'frontend', role: 'Workout logger, routine view, and progress dashboard', group: 'client' },
    { id: 'tracker', label: 'Workout Tracking', kind: 'service', role: 'Captures sets, reps, duration, and exercise sessions', group: 'client' },
    { id: 'processor', label: 'Fitness Processing', kind: 'pipeline', role: 'Aggregates volume, consistency, and session trends', group: 'engine' },
    { id: 'ai-rec', label: 'AI Recommend', kind: 'core', role: 'Generates tailored workout adjustments and recovery tips', group: 'engine' },
    { id: 'analytics', label: 'Analytics', kind: 'eval', role: 'Visualizes training load and personal progression', group: 'data' },
    { id: 'db', label: 'Database', kind: 'store', role: 'Persists user profiles, workout logs, and history', group: 'data' },
  ],
  edges: [
    { from: 'ui', to: 'tracker', kind: 'call' },
    { from: 'tracker', to: 'processor', kind: 'flow' },
    { from: 'processor', to: 'ai-rec', kind: 'call' },
    { from: 'processor', to: 'db', kind: 'call' },
    { from: 'ai-rec', to: 'analytics', kind: 'return' },
    { from: 'db', to: 'analytics', kind: 'return' },
  ],
};

export const smartWriteArchitecture: BayArchitecture = {
  id: 'smartwrite',
  fidelity: 'AI-powered writing assistance · text processing & API integration',
  groups: [
    { id: 'editor', label: 'Editor & Text Prep', summary: 'Rich text input, prompt framing, and text preprocessing.' },
    { id: 'ai', label: 'API & AI Engine', summary: 'LLM API integration for generation, rewriting, and tone improvements.' },
    { id: 'output', label: 'Improvements', summary: 'Structured suggestions and refined copy returned to the writer.' },
  ],
  nodes: [
    { id: 'ui', label: 'Editor UI', kind: 'frontend', role: 'Document workspace for drafting, selecting, and reviewing text', group: 'editor' },
    { id: 'prep', label: 'Text Processing', kind: 'pipeline', role: 'Sanitizes input, segments context, and builds prompts', group: 'editor' },
    { id: 'api', label: 'API Integration', kind: 'gateway', role: 'Handles authenticated requests and streaming responses', group: 'ai' },
    { id: 'gen', label: 'AI Generation', kind: 'core', role: 'Content generation and contextual drafting', group: 'ai' },
    { id: 'improve', label: 'Writing Refine', kind: 'orchestrator', role: 'Grammar, clarity, and tone improvement passes', group: 'output' },
    { id: 'result', label: 'Draft Output', kind: 'eval', role: 'Diff-ready suggestions applied directly in the editor', group: 'output' },
  ],
  edges: [
    { from: 'ui', to: 'prep', kind: 'call' },
    { from: 'prep', to: 'api', kind: 'flow' },
    { from: 'api', to: 'gen', kind: 'flow' },
    { from: 'gen', to: 'improve', kind: 'flow' },
    { from: 'improve', to: 'result', kind: 'return' },
  ],
};

export const projectArchitectures: Readonly<Record<BayId, BayArchitecture>> = {
  'nura-ai': nuraAiArchitecture,
  'royals-scoutiq': royalsScoutIqArchitecture,
  '2d-metaverse': metaverse2dArchitecture,
  cyberdome: cyberDomeArchitecture,
  'evocity-nexus': evoCityNexusArchitecture,
  'cybershield-x': cyberShieldXArchitecture,
  'ai-fitness-tracker': aiFitnessTrackerArchitecture,
  smartwrite: smartWriteArchitecture,
};
