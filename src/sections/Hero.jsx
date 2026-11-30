'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { profile } from '@/data/portfolio';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import styles from './Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const portraitImgRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let split;
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(
          '[data-hero="lead"]',
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity,visibility',
          },
          0
        );

        if (headlineRef.current) {
          split = SplitText.create(headlineRef.current, {
            type: 'lines',
            mask: 'lines',
          });

          tl.from(
            split.lines,
            {
              yPercent: 105,
              autoAlpha: 0,
              duration: 0.85,
              stagger: 0.09,
              ease: 'power4.out',
              clearProps: 'transform,opacity,visibility',
            },
            0.08
          );
        }

        tl.from(
          '[data-hero="tail"]',
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.68,
            stagger: 0.08,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.48'
        ).from(
          '[data-hero="portrait"]',
          {
            y: 28,
            scale: 0.96,
            autoAlpha: 0,
            duration: 0.85,
            clearProps: 'transform,opacity,visibility',
          },
          0.16
        );

        // Scrubbed portrait image parallax
        if (portraitImgRef.current) {
          gsap.fromTo(
            portraitImgRef.current,
            { yPercent: -4 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }

        // Subtle magnetic pull on primary CTA
        const btn = primaryBtnRef.current;
        if (btn) {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power3.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power3.out' });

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

  const scrollToCareer = (e) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    const target = document.querySelector('#career');
    if (!target) return;
    e.preventDefault();
    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: target, offsetY: 76 },
      ease: 'power3.inOut',
    });
  };

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copyColumn}>
            <div className={styles.statusRow} data-hero="lead">
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                {profile.availability}
              </span>
            </div>

            <p className={styles.identityLine} data-hero="lead">
              {profile.name} <span className={styles.dotSep}>·</span> {profile.roles.join(' / ')}
            </p>

            <h1 ref={headlineRef} className={styles.headline}>
              {profile.headline}
            </h1>

            <p className={styles.subheadline} data-hero="tail">
              {profile.subheadline}
            </p>

            <div className={styles.actions} data-hero="tail">
              <a
                ref={primaryBtnRef}
                href="#career"
                className={styles.btnPrimary}
                onClick={scrollToCareer}
              >
                Explore Career
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a href={profile.cvUrl} download className={styles.btnSecondary}>
                Download CV
              </a>
              <a href={`mailto:${profile.email}`} className={styles.btnGhost}>
                Email Me
              </a>
            </div>

            <dl className={styles.metaStrip} data-hero="tail">
              <div className={styles.metaItem}>
                <dt>Current</dt>
                <dd>PT Kuantum &amp; FlyRank AI</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>Education</dt>
                <dd>IPB University · SWE</dd>
              </div>
              <div className={styles.metaItem}>
                <dt>Base</dt>
                <dd>Bogor, Indonesia</dd>
              </div>
            </dl>
          </div>

          <div className={styles.mediaColumn} data-hero="portrait">
            <div className={styles.portraitCard}>
              <div className={styles.portraitFrame}>
                <div ref={portraitImgRef} className={styles.portraitParallax}>
                  <Image
                    src={profile.photo}
                    alt={profile.fullName}
                    fill
                    sizes="(max-width: 900px) 90vw, 420px"
                    priority
                    className={styles.portraitImage}
                  />
                </div>
              </div>
              <div className={styles.portraitFooter}>
                <span className={styles.portraitName}>{profile.fullName}</span>
                <span className={styles.portraitCoord}>BOGOR · ID</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
