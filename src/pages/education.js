import Head from 'next/head';
import Link from 'next/link';
import useTranslation from 'next-translate/useTranslation';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import MainLayoutSection from '../components/maincommonlayout/MainCommonLayoutSection';
import Slider from '../components/slider/slider';
import OurFocusCardComponent from '../components/ourFocusCardComponent/ourFocusCardComponent';
import Reveal from '../components/ui/Reveal';
import styles from '../components/education/Programs.module.css';
import lecturesStyles from '../styles/education.module.css';
import React, { useRef } from 'react';
import {
  FiBookOpen,
  FiShield,
  FiFeather,
  FiGlobe,
  FiSun,
  FiHeart,
  FiArrowRight,
  FiAward,
  FiLayers,
} from 'react-icons/fi';

const STUDY_AREAS = [
  { key: 'area_abhidhamma', icon: FiBookOpen },
  { key: 'area_vinaya', icon: FiShield },
  { key: 'area_suttanta', icon: FiFeather },
  { key: 'area_pali', icon: FiGlobe },
  { key: 'area_meditation', icon: FiSun },
  { key: 'area_practice', icon: FiHeart },
];

export default function Education({ latestCourses = [] }) {
  const { t } = useTranslation('education-page');

  // Create an array for card components to view in card slider
  const cards = latestCourses.map((course, index) => {
    const details = [
      course.channel,
      Number(course.videoCount) > 0 ? `${course.videoCount} ${t('lessons')}` : null,
    ]
      .filter(Boolean)
      .join(' · ');

    return (
      <OurFocusCardComponent
        key={course.id || course.playlistId || index}
        cardData={{
          image: course.thumbnail,
          title: course.title,
          body: details,
          href: `/education/courses?course=${encodeURIComponent(course.playlistId)}`,
        }}
      />
    );
  });

  // Reference to the Slider component
  const sliderRef = useRef();

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.slideLeft();
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.slideRight();
    }
  };

  return (
    <div className="skeleton">
      <Head>
        <title>{t('page_title')}</title>
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={t('page_description')} />
      </Head>

      <div className="navbarCarouselWrapper contact">
        <Header />
      </div>

      <MainLayoutSection
        title={t('main_layout_title')}
        description={t('main_layout_description')}
        photo="/EducationSangha.png"
        backgroundImg="url(/Ellipse-6.svg)"
      />

      {/* ---------------- University-style programme catalogue ---------------- */}
      <div className={styles.hub}>
        <section id="courses-conducted" className={styles.section}>
          <div className={styles.container}>
            <Reveal className={styles.head}>
              <span className={styles.eyebrow}>{t('programmes_eyebrow')}</span>
              <h2 className={styles.title}>{t('programmes_title')}</h2>
              <p className={styles.lead}>
                {t('programmes_lead')}
              </p>
            </Reveal>

            <Reveal className={styles.grid}>
              {/* Featured NMC */}
              <div className={styles.feature}>
                <span className={styles.featureTag}>{t('nmc_tag')}</span>
                <h3 className={styles.featureTitle}>
                  {t('nmc_title')} <span>{t('nmc_title_accent')}</span>
                </h3>
                <p className={styles.featureDesc}>
                  {t('nmc_description')}
                </p>
                <div className={styles.featureStats}>
                  <div className={styles.featureStat}>
                    <div className={styles.featureStatNum}>6</div>
                    <div className={styles.featureStatLabel}>{t('stat_years')}</div>
                  </div>
                  <div className={styles.featureStat}>
                    <div className={styles.featureStatNum}>168</div>
                    <div className={styles.featureStatLabel}>{t('stat_academic_credits')}</div>
                  </div>
                  <div className={styles.featureStat}>
                    <div className={styles.featureStatNum}>256</div>
                    <div className={styles.featureStatLabel}>{t('stat_total_credits')}</div>
                  </div>
                </div>
                <div className={styles.featureActions}>
                  <Link href="/education/nissayamuttaka">
                    <a className={`${styles.btn} ${styles.btnGold}`}>
                      {t('explore_curriculum')}{' '}<FiArrowRight />
                    </a>
                  </Link>
                  <Link href="/nmcmain">
                    <a className={`${styles.btn} ${styles.btnLight}`}>{t('apply')}</a>
                  </Link>
                </div>
              </div>

              {/* Side programmes */}
              <div className={styles.side}>
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardTag}>{t('puc_tag')}</span>
                    <span className={styles.cardIcon}>
                      <FiAward />
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{t('puc_title')}</h3>
                  <p className={styles.cardDesc}>
                    {t('puc_description')}
                  </p>
                  <div className={styles.cardMeta}>
                    <span className={styles.metaPill}>{t('puc_duration')}</span>
                    <span className={styles.metaPill}>{t('puc_thesis')}</span>
                  </div>
                </div>

                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardTag}>{t('bstc_tag')}</span>
                    <span className={styles.cardIcon}>
                      <FiLayers />
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{t('bstc_title')}</h3>
                  <p className={styles.cardDesc}>
                    {t('bstc_description')}
                  </p>
                  <div className={styles.cardMeta}>
                    <span className={styles.metaPill}>{t('bstc_duration')}</span>
                    <span className={styles.metaPill}>{t('bstc_research')}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className={styles.standalone}>
              <div>
                <h3>{t('standalone_title')}</h3>
                <p>
                  {t('standalone_description')}
                </p>
              </div>
            </Reveal>

            <Reveal className={styles.fieldsBlock}>
              <span className={styles.eyebrow}>{t('fields_eyebrow')}</span>
              <h2 className={styles.title} style={{ marginBottom: 18 }}>
                {t('fields_title')}
              </h2>
              <div className={styles.subjectStrip}>
                {STUDY_AREAS.map((a) => {
                  const Icon = a.icon;
                  return (
                    <span className={styles.subjectChip} key={a.key}>
                      <Icon /> {t(a.key)}
                    </span>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      {/* ---------------- Dhamma lectures ---------------- */}
      <div className={lecturesStyles.rootContainer}>
        <div className={lecturesStyles.ourFocusContainer}>
          <div className={lecturesStyles.ourFocusInnerContainer}>
            <div className={lecturesStyles.ourFocusHeader}></div>
            <div className={lecturesStyles.ourFocusSubHeader}>
              <div className={lecturesStyles.subHeaderText}>
                {t('dhamma_lectures_and_sermons')}
              </div>
              <Link href="/education/courses">
                <a className={lecturesStyles.browseCourses}>
                  {t('browse_courses')} <FiArrowRight />
                </a>
              </Link>
              <div className={lecturesStyles.sliderButtonContainer}>
                <div className={lecturesStyles.sliderButton} onClick={slideRight} role="button" tabIndex={0} aria-label={t('previous_courses')} onKeyDown={(e) => e.key === 'Enter' && slideRight()}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className={`bi bi-chevron-left ${lecturesStyles.buttonLeftImage}`}
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
                    />
                  </svg>
                </div>
                <div className={lecturesStyles.sliderButton} onClick={slideLeft} role="button" tabIndex={0} aria-label={t('next_courses')} onKeyDown={(e) => e.key === 'Enter' && slideLeft()}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className={`bi bi-chevron-right ${lecturesStyles.buttonRightImage}`}
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className={lecturesStyles.focusCards}>
            <Slider cardInfo={cards} ref={sliderRef} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export async function getServerSideProps(context) {
  try {
    const { getCourses } = await import('../models/db');
    let courses = await getCourses(context.locale);
    // No courses in this language yet: show the English ones instead of an empty row.
    if (!courses.length && context.locale !== context.defaultLocale) {
      courses = await getCourses(context.defaultLocale);
    }
    const latestCourses = [...courses]
      .sort((a, b) => {
        const orderDifference =
          (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0);
        if (orderDifference !== 0) return orderDifference;
        return (Number(a.id) || 0) - (Number(b.id) || 0);
      })
      .slice(0, 6);

    return {
      props: {
        latestCourses,
      },
    };
  } catch (error) {
    console.error('Failed to load latest courses:', error.message);
    return {
      props: {
        latestCourses: [],
      },
    };
  }
}
