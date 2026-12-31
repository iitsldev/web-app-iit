import styles from './MeditationComponent.module.css';
import { Pali, Ref } from './parts';
import { guides } from '../../data/meditation';

// Guides marked with `paths` belong to those ways; the rest are calm subjects.
const onPath = (guide, path) => (guide.paths || ['calm']).includes(path);
const groupOf = (guide, path) => (path === 'insight' && guide.insightGroup) || guide.group;

export default function PracticeGuides({ path, guideId, onSelect }) {
  const list = guides.filter((g) => onPath(g, path));
  const groups = [...new Set(list.map((g) => groupOf(g, path)))];
  const guide = list.find((g) => g.id === guideId) || list[0];
  const label = path === 'insight' ? 'Insight practice' : 'Meditation subject';

  return (
    <div className={styles.guideLayout}>
      <nav className={styles.guideNav} aria-label={`${label}s`}>
        <label className={styles.guideSelect}>
          <span>{label}</span>
          <select value={guide.id} onChange={(e) => onSelect(e.target.value)}>
            {groups.map((group) => (
              <optgroup key={group} label={group}>
                {list.filter((g) => groupOf(g, path) === group).map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div className={styles.guideList}>
          {groups.map((group) => (
            <div key={group} className={styles.guideGroup}>
              <p>{group}</p>
              {list.filter((g) => groupOf(g, path) === group).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-current={g.id === guide.id ? 'true' : undefined}
                  className={`${styles.guideButton} ${g.id === guide.id ? styles.guideButtonActive : ''}`}
                  onClick={() => onSelect(g.id)}
                >
                  <strong>{g.title}</strong>
                  <span>{g.goodFor}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </nav>

      <article id={`guide-${path}`} className={styles.guide} tabIndex={-1} aria-labelledby={`guide-title-${path}`}>
        <h3 id={`guide-title-${path}`} className={styles.guideTitle}>{guide.title}</h3>
        <p className={styles.guidePali}><Pali>{guide.pali}</Pali></p>
        <p className={styles.guideSummary}>{guide.summary}</p>

        <dl className={styles.facts}>
          <div><dt>Helps with</dt><dd>{guide.goodFor}</dd></div>
          <div><dt>Can lead to</dt><dd>{guide.reaches}</dd></div>
        </dl>

        <div className={styles.before}>
          <h4>Before you begin</h4>
          <p>{guide.before}</p>
        </div>

        {guide.parts && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <caption>The six groups for recitation</caption>
              <tbody>
                {guide.parts.map(([name, parts]) => <tr key={name}><th scope="row">{name}</th><td>{parts}</td></tr>)}
              </tbody>
            </table>
            <Ref>{guide.partsRef}</Ref>
          </div>
        )}

        {guide.table && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr>{guide.table.head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {guide.table.rows.map(([name, ...cells]) => (
                  <tr key={name}><th scope="row">{name}</th>{cells.map((c) => <td key={c}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <Ref>{guide.table.ref}</Ref>
          </div>
        )}

        <h4 className={styles.guideHeading}>How to practise</h4>
        <ol className={styles.steps}>
          {guide.steps.map((s) => (
            <li key={s.title}>
              <h5>{s.title}</h5>
              <p>{s.body}</p>
              <Ref>{s.ref}</Ref>
            </li>
          ))}
        </ol>

        <h4 className={styles.guideHeading}>What to expect</h4>
        <p className={styles.guideText}>{guide.sign}</p>
        <Ref>{guide.signRef}</Ref>

        <h4 className={styles.guideHeading}>When it goes wrong</h4>
        <dl className={styles.fixes}>
          {guide.mistakes.map((m) => (
            <div key={m.problem}>
              <dt>{m.problem}</dt>
              <dd><p>{m.remedy}</p><Ref>{m.ref}</Ref></dd>
            </div>
          ))}
        </dl>

        <h4 className={styles.guideHeading}>{path === 'insight' ? 'What comes next' : 'Turning to insight'}</h4>
        <p className={styles.guideText}>{guide.insight}</p>
        <Ref>{guide.insightRef}</Ref>

        {guide.extra && <p className={styles.guideExtra}>{guide.extra}</p>}
      </article>
    </div>
  );
}
