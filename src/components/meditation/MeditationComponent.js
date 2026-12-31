import { useEffect, useState } from 'react';
import useTranslation from 'next-translate/useTranslation';
import { FiArrowRight, FiCheck, FiExternalLink } from 'react-icons/fi';
import styles from './MeditationComponent.module.css';
import { Accordion, Block, Pali, Ref, Section } from './parts';
import { FactorChart, ReachChart, RouteChart } from './Charts';
import PracticeGuides from './PracticeGuides';
import * as data from '../../data/meditation';

const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${data.SAMATHA_PLAYLIST_ID}`;

const guideTitle = (id) => data.guides.find((g) => g.id === id).title;

// Opens each way with what it is and the steps inside it.
function PathIntro({ id }) {
  const path = data.paths[id];
  return (
    <header className={`${styles.pathIntro} ${styles[id]}`}>
      <div className={styles.container}>
        <h2>{path.title} <Pali>{path.pali}</Pali></h2>
        <p className={styles.lead}>{path.lead}</p>
        <ol className={styles.pathSteps}>
          {path.steps.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>)}
          <li><a href="#stages">Join the shared path</a></li>
        </ol>
        <Ref>{path.ref}</Ref>
      </div>
    </header>
  );
}

function Begin() {
  return (
    <Section
      id="begin"
      eyebrow="Begin here"
      title="Two ways to practise, one path"
      lead="You can make the mind calm first and then develop insight, or begin with insight directly. The texts teach both. They separate early and meet again."
    >
      <div className={styles.twoCols}>
        {Object.entries(data.paths).map(([id, p]) => (
          <article key={id} className={`${styles.trainingCard} ${styles[id]}`}>
            <h3>{p.title}</h3>
            <Pali>{p.pali}</Pali>
            <p>{p.aim}</p>
            <dl>
              <div><dt>Start with</dt><dd>{p.start}</dd></div>
              <div><dt>Steadied by</dt><dd>{p.concentration}</dd></div>
              <div><dt>The simile</dt><dd>{p.image}</dd></div>
            </dl>
            <a href={`#${id}`}>{p.cta} <FiArrowRight aria-hidden="true" /></a>
          </article>
        ))}
      </div>

      <Block title="Where the two ways part and meet">
        <RouteChart />
      </Block>

      <Block title="Which way is yours?">
        <div className={styles.twoCols}>
          {data.whichWay.map((w) => (
            <div key={w.title} className={styles.which}>
              <h4>{w.title}</h4>
              <ul>{w.items.map((x) => <li key={x}><FiCheck aria-hidden="true" /> <span>{x}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <p className={styles.note}>{data.whichWayNote}</p>
        <p className={styles.note}>{data.crossingNote} <Ref>{data.crossingRef}</Ref></p>
        <Accordion title="Other differences between the two" sub="Concentration, signs, common mistakes and results">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th scope="col">Point</th><th scope="col">Calm first</th><th scope="col">Insight directly</th></tr></thead>
              <tbody>
                {data.differences.map(([point, calm, insight]) => (
                  <tr key={point}><th scope="row">{point}</th><td>{calm}</td><td>{insight}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <Ref>{data.differencesRef}</Ref>
        </Accordion>
      </Block>

      <Block title="Lay the ground" intro="This is the same for both ways.">
        <ul className={styles.foundations}>
          {data.foundations.map((f) => (
            <li key={f.title}><h4>{f.title}</h4><p>{f.body}</p><Ref>{f.ref}</Ref></li>
          ))}
        </ul>
        <Accordion title="The ten impediments" sub="Check what is holding you before a retreat">
          <dl className={styles.impediments}>
            {data.impediments.map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}
          </dl>
          <Ref>Vism III.29–56; Vism-ṭ</Ref>
        </Accordion>
      </Block>

      <Block title="A complete sitting, step by step">
        <ol className={styles.session}>
          {data.session.map((s) => (
            <li key={s.title}><h4>{s.title}</h4><p>{s.body}</p><Ref>{s.ref}</Ref></li>
          ))}
        </ol>
        <p className={styles.note}>{data.sessionNote}</p>
      </Block>
    </Section>
  );
}

function Choose({ onOpenGuide }) {
  const [key, setKey] = useState(data.temperaments[0].key);
  const temperament = data.temperaments.find((x) => x.key === key);

  return (
    <Section
      id="choose"
      alt
      eyebrow="Calm first: step 1"
      title="Find a subject that suits you"
      lead="Goodwill and mindfulness of death help everyone. For your main subject, look at what most often disturbs or moves your mind."
    >
      <div className={styles.finder}>
        <div className={styles.finderChoices} role="group" aria-label="What is strongest in you?">
          <h3>What is strongest in you?</h3>
          {data.temperaments.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={x.key === key}
              className={x.key === key ? styles.choiceActive : ''}
              onClick={() => setKey(x.key)}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className={styles.finderResult} aria-live="polite">
          <p className={styles.finderPali}><Pali>{temperament.pali}</Pali></p>
          <h4>How it often shows</h4>
          <p>{temperament.signs}</p>
          <h4>Subjects recommended for it</h4>
          <ul>{temperament.subjects.map((s) => <li key={s}><FiCheck aria-hidden="true" /> {s}</li>)}</ul>
          <div className={styles.finderLinks}>
            {temperament.guides.map((id) => (
              <button key={id} type="button" className="peace-btn peace-btn-gold" onClick={() => onOpenGuide(id)}>
                {guideTitle(id)} <FiArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.note}>{data.temperamentNote} <Ref>{data.temperamentRef}</Ref></p>

      <Block
        title="How far each of the forty subjects leads"
        intro="The gold bar shows the depth of concentration each subject can support. Select a name to open its guide."
      >
        <ReachChart onOpenGuide={onOpenGuide} />
      </Block>
    </Section>
  );
}

function Deepen() {
  return (
    <Section
      id="deepen"
      alt
      eyebrow="Calm first: step 3"
      title="From first effort to absorption"
      lead="Once the mind stays with its object, the work changes. You protect what has arisen and make it steady."
    >
      <Block title="How concentration develops" intro="This is the sequence with a kasiṇa, the model for the subjects that have a sign.">
        <ol className={styles.signs}>
          {data.signs.map((s) => (
            <li key={s.title}>
              <h4>{s.title}</h4>
              <Pali>{s.pali}</Pali>
              <p>{s.body}</p>
              <span className={styles.signLevel}>{s.level}</span>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{data.signsNote} <Ref>{data.signsRef}</Ref></p>
      </Block>

      <Block title="What falls away as jhāna deepens">
        <FactorChart />
      </Block>

      <Block title="Five masteries before moving on">
        <ol className={styles.masteries}>
          {data.masteries.map(([name, body]) => <li key={name}><h4>{name}</h4><p>{body}</p></li>)}
        </ol>
        <p className={styles.note}>{data.masteriesNote} <Ref>{data.masteriesRef}</Ref></p>
      </Block>
    </Section>
  );
}

function Turn() {
  return (
    <Section
      id="turn"
      eyebrow="Calm first: step 4"
      title="Turn the calm mind to insight"
      lead="Calm alone holds the defilements down. To see through them, come out of the concentration and look at what it was made of."
    >
      <ol className={`${styles.steps} ${styles.turning}`}>
        {data.turning.map((s) => (
          <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p><Ref>{s.ref}</Ref></li>
        ))}
      </ol>
      <div className={`${styles.twoCols} ${styles.turnNotes}`}>
        <div><h3>If your subject is the breath</h3><p>{data.turningBreath}</p><Ref>{data.turningBreathRef}</Ref></div>
        <div><h3>Or begin from the elements</h3><p>{data.turningElements}</p><Ref>{data.turningElementsRef}</Ref></div>
      </div>
      <p className={styles.onward}><a href="#stages">Continue with the shared path <FiArrowRight aria-hidden="true" /></a></p>
    </Section>
  );
}

function Ground() {
  return (
    <Section
      id="ground"
      eyebrow="Insight directly: step 1"
      title="Know what to look for"
      lead="Without a calm subject to rest on, you need to recognise mind and matter when you meet them. Learn this before you sit."
    >
      <Block title="From names to what is there" intro="Everyday words cover several different states. Practise taking them apart.">
        <div className={styles.tableWrap}>
          <table className={`${styles.table} ${styles.mindMatter}`}>
            <thead><tr><th scope="col">What we say</th><th scope="col">Matter</th><th scope="col">Mind</th></tr></thead>
            <tbody>
              {data.mindMatter.map(([say, matter, mind]) => <tr key={say}><th scope="row">{say}</th><td>{matter}</td><td>{mind}</td></tr>)}
            </tbody>
          </table>
        </div>
        <Ref>{data.mindMatterRef}</Ref>
      </Block>

      <Block title="Learn, reflect, then develop">
        <ol className={styles.masteries}>
          {data.insightReady.map((s) => <li key={s.title}><h4>{s.title}</h4><p>{s.body}</p></li>)}
        </ol>
        <Ref>{data.insightReadyRef}</Ref>
      </Block>
    </Section>
  );
}

function Steady() {
  return (
    <Section
      id="steady"
      eyebrow="Insight directly: step 3"
      title="Let concentration grow while you look"
      lead="On this way concentration is not a separate practice. It becomes strong through unbroken attention to changing states."
    >
      <ol className={`${styles.signs} ${styles.signsInsight}`}>
        {data.momentary.map((s) => (
          <li key={s.title}>
            <h4>{s.title}</h4>
            <Pali>{s.pali}</Pali>
            <p>{s.body}</p>
            <span className={styles.signLevel}>{s.level}</span>
          </li>
        ))}
      </ol>
      <p className={styles.note}>{data.momentaryNote} <Ref>{data.momentaryRef}</Ref></p>

      <Block title="How to keep it steady">
        <ul className={styles.foundations}>
          {data.steadyAdvice.map((s) => <li key={s.title}><h4>{s.title}</h4><p>{s.body}</p></li>)}
        </ul>
        <Ref>{data.steadyAdviceRef}</Ref>
      </Block>
      <p className={styles.onward}><a href="#stages">Continue with the shared path <FiArrowRight aria-hidden="true" /></a></p>
    </Section>
  );
}

function Stages() {
  return (
    <Section
      id="stages"
      alt
      eyebrow="Shared path"
      title="The two ways become one"
      lead="Once mind and matter are clear, both meditators do the same work: find the conditions, see the three characteristics and let insight ripen."
    >
      <Block title="The seven purifications" intro="Each stage supports the next. In stages 2 and 3, follow the instructions for your way.">
        <ol className={styles.path}>
          {data.purifications.map((p) => (
            <li key={p.n}>
              <span className={styles.pathNumber} aria-hidden="true">{p.n}</span>
              <Accordion title={p.title} sub={p.short} open={p.n === 3}>
                <Pali>{p.pali}</Pali>
                {p.practise ? (
                  <>
                    <h4>What to do</h4>
                    <ul>{p.practise.map((x) => <li key={x}>{x}</li>)}</ul>
                  </>
                ) : (
                  <div className={styles.stageWays}>
                    <div className={styles.calm}><h4>Calm first</h4><ul>{p.calm.map((x) => <li key={x}>{x}</li>)}</ul></div>
                    <div className={styles.insight}><h4>Insight directly</h4><ul>{p.direct.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  </div>
                )}
                <h4>What becomes clear</h4>
                <p>{p.see}</p>
                {p.knowledges && (
                  <>
                    <h4>Knowledge belonging here</h4>
                    <p>{p.knowledges.join(', ')}</p>
                  </>
                )}
                {p.ladder && (
                  <>
                    <h4>The nine knowledges, in order</h4>
                    <ol className={styles.ladder}>
                      {p.ladder.map(([name, pali, body]) => (
                        <li key={name}><strong>{name}</strong> <Pali>{pali}</Pali><span>{body}</span></li>
                      ))}
                    </ol>
                  </>
                )}
                <Ref>{p.ref}</Ref>
              </Accordion>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Why we miss the three characteristics">
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th scope="col">Characteristic</th><th scope="col">What hides it</th><th scope="col">How to uncover it</th></tr></thead>
            <tbody>
              {data.characteristics.map((c) => (
                <tr key={c.title}><th scope="row">{c.title} <Pali>{c.pali}</Pali></th><td>{c.hidden}</td><td>{c.reveal}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Ref>{data.characteristicsRef}</Ref>
      </Block>

      <Block title="Ten experiences that are not the path">
        <div className={styles.imperfections}>
          <ol>
            {data.imperfections.map(([name, pali]) => <li key={pali}>{name} <Pali>{pali}</Pali></li>)}
          </ol>
          <div>
            <p>{data.imperfectionsBody}</p>
            <h4>What to do</h4>
            <p>{data.imperfectionsDo}</p>
            <h4>On the calm-first way</h4>
            <p>{data.imperfectionsCalm}</p>
            <Ref>{data.imperfectionsRef}</Ref>
          </div>
        </div>
      </Block>
    </Section>
  );
}

function Difficulties() {
  const [key, setKey] = useState('slack');
  const state = data.balance.find((b) => b.key === key);

  return (
    <Section
      id="difficulties"
      alt
      eyebrow="Difficulties"
      title="When practice becomes difficult"
      lead="This help is for both ways. Name the difficulty, apply the opposite quality, then return to your practice."
    >
      <Block title="How is the mind now?" intro="Choose the state you recognise. The remedy for one makes another worse, so look before you act.">
        <div className={styles.balance}>
          <div className={styles.balanceTabs} role="group" aria-label="State of mind">
            {data.balance.map((b) => (
              <button key={b.key} type="button" aria-pressed={b.key === key} className={b.key === key ? styles.choiceActive : ''} onClick={() => setKey(b.key)}>
                {b.label}
              </button>
            ))}
          </div>
          <div className={styles.balanceBody} aria-live="polite">
            <div>
              <p className={styles.balanceFeels}>{state.feels}</p>
              <h4>{state.does}</h4>
              <ul>{state.how.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <aside>
              <h5>Develop</h5>
              <p>{state.factors}</p>
              <h5>Keep in mind</h5>
              <p>{state.image}</p>
              <Ref>{state.ref}</Ref>
            </aside>
          </div>
        </div>

        <h4 className={styles.subTitle}>Pairs to keep level</h4>
        <div className={styles.scales}>
          {data.faculties.map((f) => (
            <div key={f.left} className={styles.scale}>
              <div><strong>{f.left}</strong><span>Too much: {f.leftExcess.toLowerCase()}</span></div>
              <span className={styles.scaleBeam} aria-hidden="true" />
              <div><strong>{f.right}</strong><span>Too much: {f.rightExcess.toLowerCase()}</span></div>
            </div>
          ))}
        </div>
        <p className={styles.note}>{data.facultiesNote} <Ref>{data.facultiesRef}</Ref></p>
      </Block>

      <Block title="Seven things to get right" intro="The Visuddhimagga gives these for guarding the sign in calm practice, and again for sharpening the faculties in insight.">
        <dl className={styles.suitables}>
          {data.suitables.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}
        </dl>
        <Ref>{data.suitablesRef}</Ref>
      </Block>

      <Block title="What disturbs the mind, and its opposite">
        <div className={styles.accordionList}>
          {data.hindrances.map((h, i) => (
            <Accordion key={h.title} title={<>{h.title} <Pali>{h.pali}</Pali></>} sub={`Opposite: ${h.opposite.toLowerCase()}`} open={i === 0}>
              <dl className={styles.hindrance}>
                <div><dt>You may notice</dt><dd>{h.signs}</dd></div>
                <div><dt>In the sitting</dt><dd>{h.now}</dd></div>
                <div><dt>In daily life</dt><dd>{h.daily}</dd></div>
              </dl>
            </Accordion>
          ))}
        </div>
        <Ref>{data.hindrancesRef}</Ref>
      </Block>

      <Block title="Eighteen obstacles in mindfulness of breathing" intro="For those who practise calm with the breath. The Paṭisambhidāmagga lists these in three sets of six.">
        <div className={styles.obstacles}>
          {data.obstacles.map((o, i) => (
            <div key={o.title}>
              <h4>{o.title}</h4>
              <table className={styles.table}>
                <thead><tr><th scope="col">The mind is</th><th scope="col">{i === 2 ? 'Remedy' : 'Result'}</th></tr></thead>
                <tbody>{o.items.map(([a, b]) => <tr key={a + b}><td>{a}</td><td>{b}</td></tr>)}</tbody>
              </table>
              <p>{o.remedy}</p>
            </div>
          ))}
        </div>
        <Ref>{data.obstaclesRef}</Ref>
      </Block>

      <Block title="Questions meditators ask">
        <div className={styles.accordionList}>
          {data.faqs.map((f) => (
            <Accordion key={f.q} title={f.q}><p>{f.a}</p><Ref>{f.ref}</Ref></Accordion>
          ))}
        </div>
      </Block>
    </Section>
  );
}

function Learn() {
  return (
    <Section id="learn" eyebrow="Videos & sources" title="Continue learning" lead="Lessons on calm meditation from the institute, and the texts behind this guide.">
      <div className={styles.learn}>
        <div>
          <div className={styles.video}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${data.SAMATHA_PLAYLIST_ID}&rel=0`}
              title="Samatha meditation video lessons"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <a className={styles.playlist} href={PLAYLIST_URL} target="_blank" rel="noreferrer">
            Open the full playlist on YouTube <FiExternalLink aria-hidden="true" />
          </a>
        </div>
        <ul className={styles.sources}>
          {data.sources.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p className={styles.sourceBy}>{s.by}</p><p>{s.note}</p></li>
          ))}
        </ul>
      </div>
      <p className={styles.note}>
        References give chapter and paragraph for the Visuddhimagga (Vism), and volume and page for the Paṭisambhidāmagga (Paṭis).
        Vism-ṭ is the Visuddhimagga’s Ṭīkā. “Practical advice” marks points that are ours and not taken from the texts.
      </p>
    </Section>
  );
}

export default function MeditationComponent() {
  const { t, lang } = useTranslation('meditation-page');
  const [active, setActive] = useState(data.NAV[0].id);
  const [calmGuide, setCalmGuide] = useState('breathing');
  const [insightGuide, setInsightGuide] = useState('elements');

  useEffect(() => {
    const onScroll = () => {
      let current = data.NAV[0].id;
      data.NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 94) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the active tab visible when the sub-nav overflows on small screens.
  useEffect(() => {
    const link = document.getElementById(`nav-${active}`);
    if (link) link.parentElement.scrollLeft = link.offsetLeft - 24;
  }, [active]);

  const openGuide = (id) => {
    setCalmGuide(id);
    const el = document.getElementById('guide-calm');
    el.scrollIntoView();
    el.focus({ preventScroll: true });
  };

  return (
    <div className={styles.page}>
      {lang !== 'en-US' && <p className={styles.languageNote}>{t('english_only_note')}</p>}
      <div lang="en">
        <nav className={styles.subnav} aria-label="On this page">
          <div className={styles.subnavInner}>
            {data.NAV.map(({ id, label }) => (
              <a
                key={id}
                id={`nav-${id}`}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`${styles.subnavLink} ${active === id ? styles.subnavLinkActive : ''}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
        <Begin />

        <div id="calm" className={styles.pathWrap}>
          <PathIntro id="calm" />
          <Choose onOpenGuide={openGuide} />
          <Section
            id="practise"
            eyebrow="Calm first: step 2"
            title="Practise your calm subject"
            lead="Choose one subject and stay with it. Each guide gives the order of work, what to expect and what to do when it goes wrong."
          >
            <PracticeGuides path="calm" guideId={calmGuide} onSelect={setCalmGuide} />
          </Section>
          <Deepen />
          <Turn />
        </div>

        <div id="insight" className={styles.pathWrap}>
          <PathIntro id="insight" />
          <Ground />
          <Section
            id="look"
            alt
            eyebrow="Insight directly: step 2"
            title="Practise insight from the start"
            lead="Take these in order: matter first, then mind. Walking supports both, and carries the practice through the day."
          >
            <PracticeGuides path="insight" guideId={insightGuide} onSelect={setInsightGuide} />
          </Section>
          <Steady />
        </div>

        <Stages />
        <Difficulties />
        <Learn />
      </div>
    </div>
  );
}
