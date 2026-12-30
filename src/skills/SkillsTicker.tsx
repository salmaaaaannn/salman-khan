import { content } from '../data/content';
import './SkillsTicker.css';

const TICKER_SKILLS: readonly string[] = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Node.js',
  'FastAPI',
  'LLMs',
  'RAG',
  'pgvector',
  'ChromaDB',
  'PostgreSQL',
  'MongoDB',
  'Three.js',
  'React Three Fiber',
  'Phaser 3',
  'Colyseus',
  'WebRTC',
  'Scikit-learn',
  'XGBoost',
  'Docker',
  'Git',
  'Claude Code',
  'Cursor',
  'Gemini API',
];

/** Single-line infinite horizontal skills strip between the Hero and About & Workflow. */
export function SkillsTicker() {
  const items = TICKER_SKILLS.length > 0 ? TICKER_SKILLS : content.capabilities.groups.flatMap((g) => g.skills);
  return (
    <div className="skills-ticker" role="region" aria-label="Core technical skills">
      <div className="skills-ticker__track">
        <ul className="skills-ticker__list">
          {items.map((skill) => (
            <li key={skill} className="skills-ticker__item mono-caption">
              <i className="skills-ticker__dot" aria-hidden="true" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
        <ul className="skills-ticker__list" aria-hidden="true">
          {items.map((skill) => (
            <li key={`dup-${skill}`} className="skills-ticker__item mono-caption">
              <i className="skills-ticker__dot" aria-hidden="true" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
