'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/app/ThemeContext';
import { navLinks, profile } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import styles from './Header.module.css';

const ACCENT_SWATCHES = [
  { id: 'marigold', label: 'Marigold highlighter', color: '#F1CD8B' },
  { id: 'mint', label: 'Mint highlighter', color: '#65C99F' },
  { id: 'cobalt', label: 'Cobalt highlighter', color: '#7AA2F7' },
];

function NavIcon({ id }) {
  if (id === 'home') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2 7.5L8 2.5l6 5V14H9.8v-3.5H6.2V14H2V7.5Z" />
      </svg>
    );
  }
  if (id === 'about') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="8" cy="5.5" r="2.5" />
        <path d="M3 13.5c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5" />
      </svg>
    );
  }
  if (id === 'projects') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2 4.5h4.2l1.4 1.5H14v7H2v-8.5Z" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2.5" y="2.5" width="4.5" height="4.5" />
      <rect x="9" y="2.5" width="4.5" height="4.5" />
      <rect x="2.5" y="9" width="4.5" height="4.5" />
      <rect x="9" y="9" width="4.5" height="4.5" />
    </svg>
  );
}

export default function Header() {
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, accent, toggleTheme, setAccent } = useTheme();

  useGSAP(
    () => {
      if (!progressRef.current) return;
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      );
    },
    { scope: headerRef }
  );

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), 'contact'];
    const handleScroll = () => {
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 130) {
            setActiveSection(ids[i]);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, href) => {
    setMenuOpen(false);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: target, offsetY: 52 },
      ease: 'power3.inOut',
    });
  };

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.strip}>
        <nav className={styles.navCells} aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`${styles.navCell} ${isActive ? styles.navCellActive : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <NavIcon id={link.id} />
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        <a
          href="#home"
          className={styles.mobileBrand}
          onClick={(e) => handleNavClick(e, '#home')}
        >
          {profile.displayName}
        </a>

        <div className={styles.rightCluster}>
          <div className={styles.swatchGroup} role="group" aria-label="Highlighter swatch color">
            {ACCENT_SWATCHES.map((swatch) => {
              const isSelected = accent === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={`${styles.swatchBtn} ${isSelected ? styles.swatchBtnActive : ''}`}
                  onClick={() => setAccent(swatch.id)}
                  aria-label={swatch.label}
                  aria-pressed={isSelected}
                  title={swatch.label}
                  suppressHydrationWarning
                >
                  <span
                    className={styles.swatchDot}
                    style={{ backgroundColor: swatch.color }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={styles.themeCell}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'night desk' : 'light paper'} mode`}
            title={`Switch to ${theme === 'light' ? 'night desk' : 'light paper'} mode`}
            suppressHydrationWarning
          >
            {theme === 'light' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className={`${styles.contactCell} ${activeSection === 'contact' ? styles.navCellActive : ''}`}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            CONTACT
          </a>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      <div ref={progressRef} className={styles.scrollProgress} aria-hidden="true" />

      {menuOpen && (
        <>
          <div
            className={styles.mobileBackdrop}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  <NavIcon id={link.id} />
                  <span>{link.name}</span>
                </a>
              );
            })}
            <a
              href="#contact"
              className={`${styles.mobileLink} ${activeSection === 'contact' ? styles.mobileLinkActive : ''}`}
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              <span>CONTACT</span>
            </a>

            <div className={styles.mobileSwatches}>
              <span className={styles.mobileSwatchLabel}>Highlighter:</span>
              <div className={styles.mobileSwatchRow}>
                {ACCENT_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`${styles.swatchBtn} ${accent === swatch.id ? styles.swatchBtnActive : ''}`}
                    onClick={() => setAccent(swatch.id)}
                    aria-label={swatch.label}
                    aria-pressed={accent === swatch.id}
                  >
                    <span
                      className={styles.swatchDot}
                      style={{ backgroundColor: swatch.color }}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
