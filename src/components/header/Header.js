import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import styles from './CustomHeader.module.css';
import useTranslation from 'next-translate/useTranslation';
import Link from 'next/link';

function Header() {
  const router = useRouter();
  const { t, lang } = useTranslation('header');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const languages = [
    { code: 'en-US', short: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'si-LK', short: 'සිං', name: 'සිංහල', flag: '🇱🇰' },
    { code: 'vi-VN', short: 'VI', name: 'Tiếng Việt', flag: '🇻🇳' },
  ];

  const currentLanguage = languages.find((l) => l.code === lang) || languages[0];
  const links = [
    { href: '/aboutus', label: t('about_us') },
    { href: '/institute', label: t('institute') },
    { href: '/education', label: t('education') },
    { href: '/meditation', label: t('meditation') },
    { href: '/newsandevents', label: t('news_and_events') },
    { href: '/contactus', label: t('contact_us') },
  ];
  const isActive = (href) => {
    const path = router.asPath.split(/[?#]/)[0];
    return path === href || path.startsWith(href + '/');
  };

  // Next.js reads this cookie to open the site in the same language next time.
  const rememberLanguage = (code) => {
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <div className={`${styles.navBarContainer} ${scrolled ? styles.scrolled : ''}`}>
      <Navbar collapseOnSelect expand="xl" className={styles.navBarTop} aria-label={t('main_navigation')}>
        <Container fluid className={styles.inner}>
          <Link href="/" passHref>
            <Navbar.Brand className={styles.custBrand}>
              <div className={styles.headerContainer}>
                <div className={styles.logoWrap}>
                  <img src="/IIT-1.png" className={styles.bannerImage} alt="IIT" />
                </div>
                <div className={styles.bannerText}>
                  <div className={styles.title}>{t('institute_name')}</div>
                  <div className={styles.subtitle}>{t('location')}</div>
                </div>
              </div>
            </Navbar.Brand>
          </Link>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" className={styles.navToggle}>
            <span className={styles.burger} />
          </Navbar.Toggle>

          <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
            <Nav className={styles.navItems}>
              {links.map((l) => (
                <Link href={l.href} passHref key={l.href}>
                  <Nav.Link
                    active={false}
                    aria-current={isActive(l.href) ? 'page' : undefined}
                    className={`${styles.navLink} ${isActive(l.href) ? styles.active : ''}`}
                  >
                    {l.label}
                  </Nav.Link>
                </Link>
              ))}
              <Link href="/howtosupport" passHref>
                <Nav.Link active={false} className={styles.supportWrap}>
                  <span className={styles.supportButton}>{t('how_to_support')} →</span>
                </Nav.Link>
              </Link>
              <NavDropdown
                align="end"
                title={
                  <span className={styles.langLabel}>
                    <span aria-hidden="true">{currentLanguage.flag}</span> {currentLanguage.short}
                  </span>
                }
                aria-label={t('choose_language')}
                id="collasible-nav-dropdown"
                className={styles.lang}
              >
                {languages.map((language) => (
                  <Link href={router.asPath} locale={language.code} scroll={false} key={language.code} passHref>
                    <NavDropdown.Item
                      lang={language.code}
                      active={language.code === currentLanguage.code}
                      className={styles.langItem}
                      onClick={() => rememberLanguage(language.code)}
                    >
                      <span aria-hidden="true">{language.flag}</span> {language.name}
                    </NavDropdown.Item>
                  </Link>
                ))}
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;
