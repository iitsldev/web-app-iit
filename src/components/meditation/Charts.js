import styles from './MeditationComponent.module.css';
import { Pali, Ref } from './parts';
import {
  REACH_LEVELS, reach, reachNote, reachRef,
  factorColumns, factors, factorsNote, factorsRef,
  routes, routesRef,
} from '../../data/meditation';

// How far each of the forty subjects can take the mind.
export function ReachChart({ onOpenGuide }) {
  return (
    <figure className={styles.chart}>
      <div className={styles.chartScroll} tabIndex={0} role="region" aria-label="Chart: how far each subject leads">
        <table className={styles.reachTable}>
          <thead>
            <tr>
              <th scope="col">Subject</th>
              {REACH_LEVELS.map((level) => <th scope="col" key={level} className={styles.levelHead}>{level}</th>)}
              <th scope="col">Counterpart sign</th>
            </tr>
          </thead>
          <tbody>
            {reach.map((row) => (
              <tr key={row.name}>
                <th scope="row">
                  <span className={styles.reachName}>
                    {row.guide ? (
                      <button type="button" className={styles.textButton} onClick={() => onOpenGuide(row.guide)}>{row.name}</button>
                    ) : row.name}
                    <span className={styles.count} title={`Counts as ${row.count} of the 40`}>{row.count}</span>
                  </span>
                  <span className={styles.reachDetail}>{row.detail}</span>
                </th>
                {REACH_LEVELS.map((level, i) => {
                  const on = row.levels.includes(i);
                  const first = on && !row.levels.includes(i - 1);
                  const last = on && !row.levels.includes(i + 1);
                  return (
                    <td key={level} className={styles.levelCell} title={`${row.name}: ${level} – ${on ? 'yes' : 'no'}`}>
                      <span className={`${styles.bar} ${on ? styles.barOn : ''} ${first ? styles.barFirst : ''} ${last ? styles.barLast : ''}`} />
                      <span className={styles.srOnly}>{on ? 'Yes' : 'No'}</span>
                    </td>
                  );
                })}
                <td className={styles.signCell}>{row.sign ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>
        <p>{reachNote}</p>
        <Ref>{reachRef}</Ref>
      </figcaption>
    </figure>
  );
}

// Which factors are present in each jhāna.
export function FactorChart() {
  return (
    <figure className={styles.chart}>
      <div className={styles.chartScroll} tabIndex={0} role="region" aria-label="Chart: factors of the four jhānas">
        <table className={styles.factorTable}>
          <thead>
            <tr>
              <th scope="col">Factor</th>
              <th scope="col">What it does</th>
              <th scope="col">Hindrance it opposes</th>
              {factorColumns.map((c) => <th scope="col" key={c} className={styles.levelHead}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {factors.map((f) => (
              <tr key={f.name}>
                <th scope="row">{f.name} <Pali>{f.pali}</Pali></th>
                <td>{f.does}</td>
                <td>{f.counters || <span aria-label="None">–</span>}</td>
                {factorColumns.map((c, i) => {
                  const on = f.in.includes(i);
                  return (
                    <td key={c} className={styles.dotCell} title={`${f.name}: ${on ? 'present' : 'absent'} in the ${c}`}>
                      <span className={on ? styles.dotOn : styles.dotOff} />
                      <span className={styles.srOnly}>{on ? 'Present' : 'Absent'}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.legend} aria-hidden="true">
        <span><i className={styles.dotOn} /> Present</span>
        <span><i className={styles.dotOff} /> Left behind, or not yet present</span>
      </div>
      <figcaption>
        <p>{factorsNote}</p>
        <Ref>{factorsRef}</Ref>
      </figcaption>
    </figure>
  );
}

// The seven purifications for each way: separate at stages 2 and 3, shared everywhere else.
export function RouteChart() {
  return (
    <figure className={styles.chart}>
      <table className={styles.routeTable}>
        <thead>
          <tr>
            <th scope="col">Purification</th>
            <th scope="col">Calm first</th>
            <th scope="col">Insight directly</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((r) => (
            <tr key={r.n}>
              <th scope="row"><span className={styles.routeNumber}>{r.n}</span>{r.stage}</th>
              {r.both ? (
                <td colSpan={2} className={styles.routeBoth}><span className={styles.routeTag}>Both ways</span>{r.both}</td>
              ) : (
                <>
                  <td className={styles.routeCalm}><span className={styles.routeTag}>Calm first</span>{r.calm}</td>
                  <td className={styles.routeInsight}><span className={styles.routeTag}>Insight directly</span>{r.insight}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        <p>The two ways differ only in how the mind is purified and where discernment begins. From the fourth purification they are one path.</p>
        <Ref>{routesRef}</Ref>
      </figcaption>
    </figure>
  );
}
