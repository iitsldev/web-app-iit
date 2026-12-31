import styles from './MeditationComponent.module.css';

export function Section({ id, eyebrow, title, lead, alt = false, children }) {
  return (
    <section id={id} className={`${styles.section} ${alt ? styles.sectionAlt : ''}`} aria-labelledby={`${id}-title`}>
      <div className={styles.container}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
          {lead && <p className={styles.lead}>{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Block({ title, intro, children }) {
  return (
    <div className={styles.block}>
      <h3 className={styles.blockTitle}>{title}</h3>
      {intro && <p className={styles.blockIntro}>{intro}</p>}
      {children}
    </div>
  );
}

export function Ref({ children }) {
  return <cite className={styles.ref}>{children}</cite>;
}

export function Pali({ children }) {
  return <i lang="pi" className={styles.pali}>{children}</i>;
}

export function Accordion({ title, sub, children, open = false }) {
  return (
    <details className={styles.accordion} open={open}>
      <summary>
        <span className={styles.accordionTitle}>{title}</span>
        {sub && <span className={styles.accordionSub}>{sub}</span>}
      </summary>
      <div className={styles.accordionBody}>{children}</div>
    </details>
  );
}
