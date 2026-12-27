import React from "react";
import { Container, Accordion } from "react-bootstrap";
import useTranslation from 'next-translate/useTranslation';
import styles from './GeneralFaqSection.module.css';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const GeneralFAQ = ({ faqs }) => {
  const { t } = useTranslation('home-page');
  const list = Array.isArray(faqs) ? faqs.slice(0, 6) : [];
  if (!list.length) return null;
  return (
    <section className={styles.section}>
      <Container className={styles.wrap}>
        <SectionHeading center eyebrow={t('faq_eyebrow')} title={t('faq_title')} lead={t('faq_lead')} />
        <Reveal delay={100}>
          <Accordion flush className={styles.acc}>
            {list.map((card, index) => (
              <Accordion.Item eventKey={index.toString()} key={index} className={styles.item}>
                <Accordion.Header><span className={styles.q}>{String(index + 1).padStart(2, '0')}</span><span className={styles.header}>{card.question}</span></Accordion.Header>
                <Accordion.Body><div className={styles.body}>{card.answer}</div></Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
};

export default GeneralFAQ;
