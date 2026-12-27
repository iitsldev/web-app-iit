import Head from 'next/head';
import Link from 'next/link';
import useTranslation from 'next-translate/useTranslation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import MainLayoutSection from '../../components/maincommonlayout/MainCommonLayoutSection';
import Reveal from '../../components/ui/Reveal';
import styles from '../../components/education/Nmc.module.css';
import * as nmc from '../../data/nmc';
import { localizeNmc } from '../../data/localizeNmc';
import {
  FiBookOpen,
  FiShield,
  FiFeather,
  FiGlobe,
  FiSun,
  FiHome,
  FiHeart,
  FiSearch,
  FiAward,
  FiArrowRight,
  FiX,
} from 'react-icons/fi';

const AREA_ICONS = {
  abhidhamma: FiBookOpen,
  vinaya: FiShield,
  suttanta: FiFeather,
  pali: FiGlobe,
  meditation: FiSun,
  history: FiHome,
  practice: FiHeart,
};

const NAV = [
  { id: 'overview', labelKey: 'nav_overview' },
  { id: 'curriculum', labelKey: 'nav_curriculum' },
  { id: 'subjects', labelKey: 'nav_subjects' },
  { id: 'catalogue', labelKey: 'nav_catalogue' },
  { id: 'assessment', labelKey: 'nav_assessment' },
  { id: 'admissions', labelKey: 'nav_admissions' },
];

export default function NissayamuttakaPage({ dictionary = null }) {
  const { t } = useTranslation('nissayamuttaka-page');
  const {
    program,
    creditDistribution,
    semesters,
    subjectProgression,
    courseOutlines,
    examinations,
    gradingScale,
    awardClassification,
    gradingNote,
    vacation,
    admissions,
  } = useMemo(() => localizeNmc(nmc, dictionary), [dictionary]);
  const [active, setActive] = useState('overview');
  const [phase, setPhase] = useState('Basic');
  const [semId, setSemId] = useState('b1s1');
  const [query, setQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const activeSem = semesters.find((s) => s.id === semId) || semesters[0];
  const phaseSemesters = semesters.filter((s) => s.phase === phase);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 132;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    const onScroll = () => {
      let current = NAV[0].id;
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 170) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!selected && !selectedSubject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setSelectedSubject(null);
      }
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected, selectedSubject]);

  const selectPhase = (p) => {
    setPhase(p);
    const first = semesters.find((s) => s.phase === p);
    if (first) setSemId(first.id);
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courseOutlines.filter((c) => {
      if (areaFilter !== 'all' && c.areaKey !== areaFilter) return false;
      if (!q) return true;
      return c.searchText.includes(q);
    });
  }, [query, areaFilter, courseOutlines]);

  const areas = [
    { key: 'all', label: t('area_all') },
    { key: 'abhidhamma', label: t('area_abhidhamma') },
    { key: 'vinaya', label: t('area_vinaya') },
    { key: 'suttanta', label: t('area_suttanta') },
    { key: 'pali', label: t('area_pali') },
    { key: 'meditation', label: t('area_meditation') },
    { key: 'practice', label: t('area_practice') },
  ];

  return (
    <div className={styles.page}>
      <Head>
        <title>{t('page_title')}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content={t('page_description')}
        />
      </Head>

      <Header />

      {/* ---------------- HERO ---------------- */}
      <MainLayoutSection
        title={t('hero_title')}
        description={program.subtitle}
        photo="/EducationSangha_2.png"
        backgroundImg="url(/Ellipse-6.svg)"
      />

      {/* ---------------- SUB NAV ---------------- */}
      <nav className={styles.subnav} aria-label={t('nav_label')}>
        <div className={styles.subnavInner}>
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`${styles.subnavLink} ${active === item.id ? styles.subnavLinkActive : ''}`}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>
      </nav>

      {/* ---------------- OVERVIEW ---------------- */}
      <section id="overview" className={styles.section}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('overview_eyebrow')}</span>
            <h2 className={styles.title}>{t('overview_title')}</h2>
            <p className={styles.lead}>
              {t('overview_lead')}
            </p>
          </Reveal>
          <div className={styles.overviewGrid}>
            <Reveal>
              <div className={styles.outcomeGrid}>
                {program.outcomes.map((o) => (
                  <div className={styles.outcomeItem} key={o}>
                    <span className={styles.outcomeCheck}>✓</span>
                    <span>{o}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className={styles.creditCard}>
                <h3 className={styles.creditCardTitle}>{t('credit_title')}</h3>
                <p className={styles.creditCardSub}>{t('credit_sub')}</p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>{t('programme')}</th>
                        <th className={styles.numCol}>{t('academic')}</th>
                        <th className={styles.numCol}>{t('practical')}</th>
                        <th className={styles.numCol}>{t('total')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {creditDistribution.map((row) => (
                        <tr key={row.program} className={row.totalRow ? styles.totalRow : undefined}>
                          <td>
                            {row.program}
                            <div style={{ fontSize: 12, color: 'var(--peace-muted)', marginTop: 2 }}>
                              {row.duration}
                            </div>
                          </td>
                          <td className={styles.numCol}>{row.academic}</td>
                          <td className={styles.numCol}>{row.practical}</td>
                          <td className={styles.numCol}>{row.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {program.medium.map((m) => (
                    <span key={m} className={styles.creditBadge}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className={styles.phaseGrid}>
            <Reveal className={`${styles.phaseCard} ${styles.phaseCardGold}`}>
              <span className={styles.phaseTag}>{t('phase_1')}</span>
              <h3>{t('phase_1_title')}</h3>
              <p>
                {t('phase_1_text')}
              </p>
              <div className={styles.phaseFacts}>
                <div className={styles.phaseFact}>
                  <b>2</b> {t('years')}
                </div>
                <div className={styles.phaseFact}>
                  <b>56</b> {t('academic_credits')}
                </div>
                <div className={styles.phaseFact}>
                  <b>24</b> {t('practical_credits')}
                </div>
              </div>
            </Reveal>
            <Reveal delay={120} className={`${styles.phaseCard} ${styles.phaseCardBlue}`}>
              <span className={styles.phaseTag}>{t('phase_2')}</span>
              <h3>{t('phase_2_title')}</h3>
              <p>
                {t('phase_2_text')}
              </p>
              <div className={styles.phaseFacts}>
                <div className={styles.phaseFact}>
                  <b>4</b> {t('years')}
                </div>
                <div className={styles.phaseFact}>
                  <b>112</b> {t('academic_credits')}
                </div>
                <div className={styles.phaseFact}>
                  <b>64</b> {t('practical_credits')}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CURRICULUM ---------------- */}
      <section id="curriculum" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('curriculum_eyebrow')}</span>
            <h2 className={styles.title}>{t('curriculum_title')}</h2>
            <p className={styles.lead}>
              {t('curriculum_lead')}
            </p>
          </Reveal>

          <div className={styles.toolbar}>
            <div className={styles.tabs} role="tablist" aria-label={t('phase_label')}>
              {['Basic', 'Advanced'].map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={phase === p}
                  className={`${styles.tab} ${phase === p ? styles.tabActive : ''}`}
                  onClick={() => selectPhase(p)}
                >
                  {t(p === 'Basic' ? 'phase_basic' : 'phase_advanced')}
                  <span className={styles.tabCount}>
                    {t('semester_count', { count: semesters.filter((s) => s.phase === p).length })}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.semRow}>
            {phaseSemesters.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`${styles.semPill} ${semId === s.id ? styles.semPillActive : ''}`}
                onClick={() => setSemId(s.id)}
              >
                {t('year_semester', { year: s.year, semester: s.semester })}
              </button>
            ))}
          </div>

          <div className={styles.semPanel}>
            <div className={styles.semPanelHead}>
              <h3 className={styles.semPanelTitle}>{activeSem.label}</h3>
              <div className={styles.semCredits}>
                <span className={styles.creditBadge}>
                  {t('academic')} <b>{activeSem.academicCredits}</b>
                </span>
                <span className={styles.creditBadge}>
                  {t('practical')} <b>{activeSem.practicalCredits}</b>
                </span>
              </div>
            </div>

            <div className={styles.groupLabel}>{t('academic_courses')}</div>
            <div className={styles.tableWrap}>
              <table className={styles.semTable}>
                <thead>
                  <tr>
                    <th style={{ width: 44 }}>#</th>
                    <th>{t('course')}</th>
                    <th>{t('code')}</th>
                    <th className={styles.numCol}>{t('credits')}</th>
                    <th className={styles.numCol}>{t('lectures')}</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSem.academic.map((c, i) => (
                    <tr key={`${c.code}-${i}`}>
                      <td className={styles.numCol}>{i + 1}</td>
                      <td>{c.name}</td>
                      <td>
                        <span className={styles.courseCode}>{c.code}</span>
                      </td>
                      <td className={styles.numCol}>{c.credits}</td>
                      <td className={styles.numCol}>{c.lectures}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.groupLabel}>{t('practical_courses')}</div>
            <div className={styles.tableWrap}>
              <table className={styles.semTable}>
                <thead>
                  <tr>
                    <th style={{ width: 44 }}>#</th>
                    <th>{t('course')}</th>
                    <th>{t('code')}</th>
                    <th className={styles.numCol}>{t('credits')}</th>
                    <th className={styles.numCol}>{t('hours')}</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSem.practical.map((c, i) => (
                    <tr key={`${c.code}-${i}`}>
                      <td className={styles.numCol}>{i + 1}</td>
                      <td>{c.name}</td>
                      <td>
                        <span className={styles.courseCode}>{c.code}</span>
                      </td>
                      <td className={styles.numCol}>{c.credits}</td>
                      <td className={styles.numCol}>{c.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- BY SUBJECT ---------------- */}
      <section id="subjects" className={styles.section}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('subject_eyebrow')}</span>
            <h2 className={styles.title}>{t('subject_title')}</h2>
            <p className={styles.lead}>
              {t('subject_lead')}
            </p>
          </Reveal>
          <div className={styles.subjectGrid}>
            {subjectProgression.map((s) => {
              const Icon = AREA_ICONS[s.key] || FiBookOpen;
              const stages = s.basic.length + s.advanced.length;
              return (
                <Reveal key={s.area}>
                  <button
                    type="button"
                    className={styles.subjectCard}
                    onClick={() => {
                      setSelected(null);
                      setSelectedSubject(s);
                    }}
                    aria-haspopup="dialog"
                  >
                    <div className={styles.subjectHead}>
                      <span className={styles.subjectIcon}>
                        <Icon />
                      </span>
                      <h4>{s.area}</h4>
                    </div>
                    <p className={styles.subjectSummary}>
                      {t('subject_stages', { count: stages })}
                    </p>
                    <span className={styles.subjectCta}>
                      {t('view_progression')} <FiArrowRight />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- COURSE CATALOGUE ---------------- */}
      <section id="catalogue" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('catalogue_eyebrow')}</span>
            <h2 className={styles.title}>{t('catalogue_title')}</h2>
            <p className={styles.lead}>
              {t('catalogue_lead', { count: courseOutlines.length })}
            </p>
          </Reveal>

          <div className={styles.courseToolbar}>
            <div className={styles.searchWrap}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="search"
                className={styles.search}
                placeholder={t('search_placeholder')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t('search_label')}
              />
            </div>
            <div className={styles.chips}>
              {areas.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  className={`${styles.chip} ${areaFilter === a.key ? styles.chipActive : ''}`}
                  onClick={() => setAreaFilter(a.key)}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.resultCount}>
            {t('courses_shown', { count: filteredCourses.length })}
            {areaFilter !== 'all' ? ` · ${areas.find((a) => a.key === areaFilter)?.label}` : ''}
            <span className={styles.resultHint}> · {t('select_hint')}</span>
          </p>

          <div className={styles.catScroll}>
            <div className={styles.catTileGrid}>
              {filteredCourses.map((c) => (
                <button
                  key={`${c.name}-${c.code}`}
                  type="button"
                  className={styles.catTile}
                  onClick={() => {
                    setSelectedSubject(null);
                    setSelected(c);
                  }}
                  aria-haspopup="dialog"
                >
                  <span className={styles.catTileArea}>{c.area}</span>
                  <span className={styles.catTileName}>{c.name}</span>
                  <span className={styles.catTileMeta}>
                    <span className={styles.courseCode}>{c.code}</span>
                    <span>{t('credit_count', { count: c.credit })}</span>
                  </span>
                  <span className={styles.catTileCta}>
                    {t('view_details')} <FiArrowRight />
                  </span>
                </button>
              ))}
              {filteredCourses.length === 0 && (
                <div className={styles.empty}>
                  {t('no_results')}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- ASSESSMENT ---------------- */}
      <section id="assessment" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('assessment_eyebrow')}</span>
            <h2 className={styles.title}>{t('assessment_title')}</h2>
            <p className={styles.lead}>{examinations.intro}</p>
          </Reveal>

          <div className={styles.assessGrid}>
            {examinations.papers.map((p) => (
              <Reveal key={p.title} className={styles.assessCard}>
                <h4>{p.title}</h4>
                <div className={styles.assessTime}>
                  {p.duration} · {p.time}
                </div>
                <ul>
                  {p.format.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <span className={styles.assessMarks}>{p.marks}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.noteBox}>{examinations.practical}</Reveal>

          <div className={styles.gradeGrid} style={{ marginTop: 34 }}>
            <Reveal className={styles.gradeTableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{t('percentage')}</th>
                    <th className={styles.numCol}>{t('grade')}</th>
                    <th className={styles.numCol}>{t('grade_point')}</th>
                    <th>{t('status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {gradingScale.map((g) => (
                    <tr key={g.grade}>
                      <td>{g.range}</td>
                      <td className={styles.numCol}>
                        <b>{g.grade}</b>
                      </td>
                      <td className={styles.numCol}>{g.points}</td>
                      <td>{g.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal delay={100}>
              <h3 className={styles.creditCardTitle} style={{ marginBottom: 14 }}>
                {t('award_title')}
              </h3>
              <div className={styles.awardList}>
                {awardClassification.map((a) => (
                  <div className={styles.awardItem} key={a.classification}>
                    <b>{a.classification}</b>
                    <span>GPA {a.gpa}</span>
                  </div>
                ))}
              </div>
              <p className={styles.courseText} style={{ marginTop: 18 }}>
                {gradingNote}
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.noteBox} style={{ marginTop: 26 }}>
            <strong>{t('vacation')}</strong> {vacation.intro}{' '}
            {t('vacation_months', {
              first: vacation.months[0].month,
              second: vacation.months[1].month,
            })}{' '}
            {vacation.note}
          </Reveal>
        </div>
      </section>

      {/* ---------------- ADMISSIONS ---------------- */}
      <section id="admissions" className={styles.section}>
        <div className={styles.container}>
          <Reveal className={styles.head}>
            <span className={styles.eyebrow}>{t('admissions_eyebrow')}</span>
            <h2 className={styles.title}>{t('admissions_title')}</h2>
            <p className={styles.lead}>{admissions.intro}</p>
          </Reveal>

          <div className={styles.admissionGrid}>
            <Reveal className={styles.admissionCard}>
              <h3>
                <FiAward style={{ verticalAlign: '-3px', marginRight: 8, color: 'var(--peace-gold)' }} />
                {t('eligibility')}
              </h3>
              <ul className={styles.checkList}>
                {admissions.eligibility.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className={styles.admissionCard}>
              <h3>
                <FiGlobe style={{ verticalAlign: '-3px', marginRight: 8, color: 'var(--peace-gold)' }} />
                {t('language_proficiency')}
              </h3>
              <ul className={styles.checkList}>
                {admissions.language.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className={styles.noteBox} style={{ marginTop: 24 }}>
            <strong>{t('foundation')}</strong> {admissions.foundation}
          </Reveal>
          <Reveal className={styles.noteBox} style={{ marginTop: 12 }}>
            <strong>{t('free')}</strong> {admissions.cost.join(' ')}
          </Reveal>

          <Reveal className={styles.ctaBand}>
            <div>
              <h3>{t('cta_title')}</h3>
              <p>
                {t('cta_text')}
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a
                className={`${styles.btn} ${styles.btnGold}`}
                href="https://forms.gle/XBmpoPwBV2gt3ngb7"
                target="_blank"
                rel="noreferrer"
              >
                {t('get_registered')} <FiArrowRight />
              </a>
              <Link href="/nmcmain">
                <a className={`${styles.btn} ${styles.btnLight}`}>{t('application_details')}</a>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- COURSE DETAIL MODAL ---------------- */}
      {selected && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className={styles.modal}>
            <div className={styles.modalHead}>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setSelected(null)}
                aria-label={t('close_course')}
              >
                <FiX />
              </button>
              <span className={styles.modalArea}>{selected.area}</span>
              <h3 id="course-modal-title" className={styles.modalTitle}>
                {selected.name}
              </h3>
              <div className={styles.modalMeta}>
                <span className={styles.courseCode}>{selected.code}</span>
                <span>{selected.level}</span>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalFacts}>
                <div className={styles.factBox}>
                  <span>{t('credit_hours')}</span>
                  <b>{selected.credit}</b>
                </div>
                <div className={styles.factBox}>
                  <span>{t('contact_hours')}</span>
                  <b>{selected.contact}</b>
                </div>
              </div>

              {selected.description && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('course_description')}</p>
                  <p className={styles.courseText}>{selected.description}</p>
                </div>
              )}
              {selected.outcomes && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('learning_outcomes')}</p>
                  <p className={styles.courseText}>{selected.outcomes}</p>
                </div>
              )}
              {selected.topics && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('topics_covered')}</p>
                  <p className={styles.courseText}>{selected.topics}</p>
                </div>
              )}
              {selected.methods && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('teaching_learning')}</p>
                  <p className={styles.courseText}>{selected.methods}</p>
                </div>
              )}
              {selected.assessment && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('assessment')}</p>
                  <p className={styles.courseText}>{selected.assessment}</p>
                </div>
              )}
              {selected.references && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('reading_materials')}</p>
                  <p className={styles.courseText}>{selected.references}</p>
                </div>
              )}
            </div>

            <div className={styles.modalFoot}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnGold}`}
                onClick={() => setSelected(null)}
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- SUBJECT PROGRESSION MODAL ---------------- */}
      {selectedSubject && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="subject-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSubject(null);
          }}
        >
          <div className={styles.modal}>
            <div className={styles.modalHead}>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setSelectedSubject(null)}
                aria-label={t('close_subject')}
              >
                <FiX />
              </button>
              <span className={styles.modalArea}>{t('subject_eyebrow')}</span>
              <h3 id="subject-modal-title" className={styles.modalTitle}>
                {selectedSubject.area}
              </h3>
              <div className={styles.modalMeta}>
                <span>
                  {t('progression_count', {
                    count: selectedSubject.basic.length + selectedSubject.advanced.length,
                  })}
                </span>
              </div>
            </div>

            <div className={styles.modalBody}>
              {selectedSubject.basic.length > 0 && (
                <div className={styles.courseSection}>
                  <p className={styles.courseLabel}>{t('basic_years')}</p>
                  {selectedSubject.basic.map((r) => (
                    <div className={styles.modalRow} key={`b-${r.when}`}>
                      <span className={styles.progWhen}>{r.when}</span>
                      <span className={styles.progCourses}>{r.courses.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className={styles.courseSection}>
                <p className={styles.courseLabel}>{t('advanced_years')}</p>
                {selectedSubject.advanced.map((r) => (
                  <div className={styles.modalRow} key={`a-${r.when}`}>
                    <span className={styles.progWhen}>{r.when}</span>
                    <span className={styles.progCourses}>{r.courses.join(' · ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.modalFoot}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnGold}`}
                onClick={() => setSelectedSubject(null)}
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export async function getStaticProps({ locale }) {
  // Only the visitor's language is sent to the browser; English needs no dictionary.
  const dictionaries = {
    'si-LK': () => import('../../data/nmc-i18n/si-LK.json'),
    'vi-VN': () => import('../../data/nmc-i18n/vi-VN.json'),
  };
  const load = dictionaries[locale];
  return { props: { dictionary: load ? (await load()).default : null } };
}
