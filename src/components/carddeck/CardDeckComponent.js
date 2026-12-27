import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Link from 'next/link';
import styles from './CardDeck.module.css';
import sanitizeHtml from 'sanitize-html';
import useTranslation from 'next-translate/useTranslation';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const CardDeckComponent = () => {
  const [cardInfo, setCardInfo] = useState([]);
  const { t, lang } = useTranslation('card-deck');

  useEffect(() => {
    fetch(`/api/cards?lang=${lang}`).then(r => r.json()).then(d => setCardInfo(Array.isArray(d) ? d : [])).catch(() => {});
  }, [lang]);

  return (
    <section className={styles.section}>
      <Container className={styles.container}>
        <SectionHeading
          center
          eyebrow={t('home-page:pillars_eyebrow')}
          title={t('home-page:pillars_title')}
          lead={t('intro')}
        />
        <Row xs={1} sm={2} lg={4} className={styles.grid}>
          {cardInfo.map((card, idx) => (
            <Col key={idx} className={styles.col}>
              <Reveal delay={(idx % 4) * 90} scale>
                <Link href={card.link || '#'}>
                <a className={styles.card}>
                  <span className={styles.iconWrap} style={{ background: `${card.color}18`, borderColor: `${card.color}30` }}>
                    <img src={card.image} alt={card.title} className={styles.icon} loading="lazy" />
                  </span>
                  <h3 className={styles.title}>{card.title}</h3>
                  <div className={styles.text} dangerouslySetInnerHTML={{ __html: sanitizeHtml(card.description || '') }} />
                  <span className={styles.link}>{t('home-page:learn_more')} <i>→</i></span>
                  <span className={styles.bar} style={{ background: card.color }} />
                </a>
                </Link>
              </Reveal>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CardDeckComponent;
