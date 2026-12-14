'use client';

import { useRef } from 'react';
import { profile } from '@/data/portfolio';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import styles from './Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const contactBtnRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let split;
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('[data-hero="note"]', {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          clearProps: 'transform,opacity,visibility',
        });

        tl.from(
          '[data-hero="box"]',
          {
            scale: 0.96,
            autoAlpha: 0,
            duration: 0.6,
            clearProps: 'transform,opacity,visibility',
          },
          0.1
        );

        if (nameRef.current) {
          split = SplitText.create(nameRef.current, {
            type: 'chars',
            mask: 'chars',
          });
          tl.from(
            split.chars,
            {
              yPercent: 105,
              autoAlpha: 0,
              duration: 0.65,
              stagger: 0.03,
              ease: 'power4.out',
              clearProps: 'transform,opacity,visibility',
            },
            0.16
          );
        }

        const connectors = heroRef.current?.querySelectorAll('[data-hero="draw"]');
        if (connectors?.length) {
          connectors.forEach((path) => {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          });
          tl.to(
            connectors,
            {
              strokeDashoffset: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power2.out',
            },
            0.25
          );
        }

        tl.from(
          '[data-hero="tail"]',
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'transform,opacity,visibility',
          },
          0.32
        );

        const btn = contactBtnRef.current;
        if (btn) {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });

          const onMove = contextSafe((e) => {
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
            const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
            xTo(gsap.utils.clamp(-5, 5, relX * 5));
            yTo(gsap.utils.clamp(-5, 5, relY * 5));
          });

          const onLeave = contextSafe(() => {
            xTo(0);
            yTo(0);
          });

          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);

          return () => {
            btn.removeEventListener('mousemove', onMove);
            btn.removeEventListener('mouseleave', onLeave);
            if (split) split.revert();
          };
        }

        return () => {
          if (split) split.revert();
        };
      });
    },
    { scope: heroRef }
  );

  const scrollToContact = (e) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    const target = document.querySelector('#contact');
    if (!target) return;
    e.preventDefault();
    gsap.to(window, {
      duration: 0.9,
      scrollTo: { y: target, offsetY: 52 },
      ease: 'power3.inOut',
    });
  };

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      <div className="container">
        <div className={styles.centerStage}>
          <div className={styles.topCallouts}>
            <div className={styles.calloutLeft} data-hero="note">
              <span className={`${styles.highlighterTag} ${styles.tagMint}`}>
                {profile.heroNoteLeft}
              </span>
              <svg className={styles.connectorLeft} width="72" height="36" viewBox="0 0 72 36" fill="none" aria-hidden="true">
                <path
                  data-hero="draw"
                  d="M4 6 C 28 8, 46 16, 66 32"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  data-hero="draw"
                  d="M58 31 L 67 33 L 64 24"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className={`scriptNote ${styles.introScript}`} data-hero="note">
              my name is
            </p>

            <div className={styles.calloutRight} data-hero="note">
              <svg className={styles.connectorRight} width="72" height="36" viewBox="0 0 72 36" fill="none" aria-hidden="true">
                <path
                  data-hero="draw"
                  d="M68 6 C 44 8, 26 16, 6 32"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  data-hero="draw"
                  d="M14 31 L 5 33 L 8 24"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={`${styles.highlighterTag} ${styles.tagActive}`}>
                {profile.heroNoteRight}
              </span>
            </div>
          </div>

          <div className={styles.vectorBox} data-hero="box">
            <span className={`${styles.handle} ${styles.handleTL}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleTR}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleBL}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleBR}`} aria-hidden="true" />
            <span className={styles.boxDim} aria-hidden="true">
              1120 × AUTO
            </span>

            <h1 ref={nameRef} className={`pixelTitle ${styles.displayName}`}>
              {profile.displayName}
            </h1>
          </div>

          <div className={styles.metaCluster} data-hero="tail">
            <span className={`${styles.highlighterTag} ${styles.tagActive}`}>
              {profile.roleLeft}
            </span>

            <p className={styles.statusLine}>
              <span className={styles.statusDot} aria-hidden="true" />
              {profile.statusLine}
            </p>

            <span className={`${styles.highlighterTag} ${styles.tagMint}`}>
              {profile.locationRight}
            </span>
          </div>

          <p className={styles.valueProp} data-hero="tail">
            <span>
              {profile.valuePropLine1}{' '}
              <svg className={styles.inlineSticker} width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="12" fill="#65C99F" stroke="#191512" strokeWidth="1.6" />
                <circle cx="14" cy="14" r="7" fill="#F5F5F3" stroke="#191512" strokeWidth="1.4" />
                <circle cx="14" cy="14" r="2.8" fill="#191512" />
              </svg>
            </span>
            <br />
            <span>
              {profile.valuePropLine2}{' '}
              <svg className={styles.inlineSticker} width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 2l2.6 7.4L24 9l-5.6 5.2L20.2 22 14 17.8 7.8 22l1.8-7.8L4 9l7.4.4L14 2Z"
                  fill="#F5C2D5"
                  stroke="#191512"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </p>

          <div className={styles.actions} data-hero="tail">
            <a
              ref={contactBtnRef}
              href="#contact"
              className={styles.btnPrimary}
              onClick={scrollToContact}
            >
              <span className={styles.btnSquare} aria-hidden="true" />
              CONTACT ME
            </a>
            <a href={profile.cvUrl} download className={styles.btnSecondary}>
              DOWNLOAD CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
