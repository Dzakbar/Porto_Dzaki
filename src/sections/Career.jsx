'use client';

import { useRef } from 'react';
import { career } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import styles from './Career.module.css';

export default function Career() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const spineRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (spineRef.current && timelineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 74%',
                end: 'bottom 78%',
                scrub: 0.35,
              },
            }
          );
        }

        const rows = gsap.utils.toArray('[data-career="row"]');
        rows.forEach((row) => {
          const period = row.querySelector('[data-career="period"]');
          const node = row.querySelector('[data-career="node"]');
          const card = row.querySelector('[data-career="card"]');

          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: row,
              start: 'top 84%',
              once: true,
            },
          });

          if (period) {
            tl.from(period, {
              x: -16,
              autoAlpha: 0,
              duration: 0.55,
              clearProps: 'transform,opacity,visibility',
            });
          }

          if (node) {
            tl.from(
              node,
              {
                scale: 0,
                duration: 0.4,
                ease: 'back.out(1.7)',
                clearProps: 'transform',
              },
              '<0.05'
            );
          }

          if (card) {
            tl.from(
              card,
              {
                y: 24,
                autoAlpha: 0,
                duration: 0.65,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.05'
            );
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="career" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <span className="sectionEyebrow">02 / Work &amp; Internship</span>
            <h2 className="sectionHeading">Industry experience across internships &amp; freelance.</h2>
            <p className="sectionLead">
              Hands-on software infrastructure, front-end AI engineering, and freelance product delivery.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/dzakiikbaar"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkedinLink}
          >
            View on LinkedIn
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        <div ref={timelineRef} className={styles.timelineWrap}>
          <div className={styles.spineTrack} aria-hidden="true">
            <div ref={spineRef} className={styles.spineFill} />
          </div>

          <ol className={styles.timeline}>
            {career.map((item, idx) => (
              <li key={item.id} className={styles.row} data-career="row">
                <div className={styles.periodCol} data-career="period">
                  <span className={styles.period}>{item.period}</span>
                  <span className={styles.location}>
                    {item.location} · {item.workMode}
                  </span>
                </div>

                <div className={styles.nodeCol} aria-hidden="true">
                  <span
                    className={`${styles.nodeDot} ${item.current ? styles.nodeDotActive : ''}`}
                    data-career="node"
                  />
                </div>

                <div className={styles.card} data-career="card">
                  <div className={styles.cardTop}>
                    <div>
                      <span className={styles.indexNum}>0{idx + 1}</span>
                      <h3 className={styles.role}>{item.role}</h3>
                      <p className={styles.company}>{item.company}</p>
                    </div>

                    <div className={styles.badges}>
                      <span className={`${styles.typeBadge} ${item.type === 'Freelance' ? styles.typeFreelance : ''}`}>
                        {item.type}
                      </span>
                      {item.current && (
                        <span className={styles.currentBadge}>
                          <span className={styles.currentDot} aria-hidden="true" />
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <p className={styles.summary}>{item.summary}</p>

                  <div className={styles.skills}>
                    {item.skills.map((skill) => (
                      <span key={skill} className={styles.skillChip}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
