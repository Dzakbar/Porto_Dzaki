'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { activities, otherActivities } from '@/data/portfolio';
import { Flip, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './Experience.module.css';

export default function Experience() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const tabGroupRef = useRef(null);
  const tabFlipRef = useRef(null);
  const lightboxRef = useRef(null);

  const [activeId, setActiveId] = useState(activities[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const activeActivity = activities.find((a) => a.id === activeId) || activities[0];

  // Animate Flip active tab indicator + choreographed story swap
  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (tabFlipRef.current && !reducedMotion) {
        Flip.from(tabFlipRef.current, {
          duration: 0.35,
          ease: 'power3.inOut',
        });
      }
      tabFlipRef.current = null;

      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '[data-story="copy"]',
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.48,
          clearProps: 'transform,opacity,visibility',
        }
      ).fromTo(
        '[data-story="photo"]',
        { y: 20, scale: 0.98, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.52,
          stagger: 0.06,
          clearProps: 'transform,opacity,visibility',
        },
        '<0.08'
      );
    },
    { scope: sectionRef, dependencies: [activeId] }
  );

  // Credits strip scroll reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-credit="card"]', { y: 22, autoAlpha: 0 });
        ScrollTrigger.batch('[data-credit="card"]', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }),
        });
      });
    },
    { scope: sectionRef }
  );

  // Lightbox entrance
  useGSAP(
    () => {
      if (!lightboxPhoto || !lightboxRef.current) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;
      gsap.fromTo(
        lightboxRef.current,
        { scale: 0.95, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.3,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );
    },
    { dependencies: [lightboxPhoto] }
  );

  useEffect(() => {
    if (!lightboxPhoto) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxPhoto]);

  const handleTabSwitch = (nextId) => {
    if (nextId === activeId) return;
    const indicator = tabGroupRef.current?.querySelector('[data-flip-id="activity-tab-pill"]');
    if (indicator) {
      tabFlipRef.current = Flip.getState(indicator);
    }
    setActiveId(nextId);
  };

  return (
    <section id="experience" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <span className="sectionEyebrow">04 / Activities &amp; Mobility</span>
            <h2 className="sectionHeading">International exchange, volunteering, and stage leadership.</h2>
            <p className="sectionLead">
              Experiences outside the IDE that shaped my cross-cultural communication, team leadership, and public speaking.
            </p>
          </div>

          <div
            ref={tabGroupRef}
            className={styles.tabGroup}
            role="tablist"
            aria-label="Activity chapters"
          >
            {activities.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                  onClick={() => handleTabSwitch(item.id)}
                >
                  {isActive && (
                    <span
                      className={styles.tabActiveBg}
                      data-flip-id="activity-tab-pill"
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.tabLabel}>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={stageRef} className={styles.storyStage}>
          <div className={styles.storyCopy} data-story="copy">
            <div>
              <div className={styles.storyMeta}>
                <span className={styles.badge}>{activeActivity.badge}</span>
                <span className={styles.metaText}>
                  {activeActivity.period} · {activeActivity.location}
                </span>
              </div>

              <h3 className={styles.storyTitle}>{activeActivity.title}</h3>
              <p className={styles.storyDesc}>{activeActivity.description}</p>

              <ul className={styles.highlights}>
                {activeActivity.highlights.map((point) => (
                  <li key={point} className={styles.highlightItem}>
                    <span className={styles.bullet} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.tagRow}>
              {activeActivity.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.photoGrid}>
            {activeActivity.photos.map((photo, idx) => (
              <button
                key={photo}
                type="button"
                data-story="photo"
                className={`${styles.photoTile} ${idx === 0 ? styles.photoTileLead : ''}`}
                onClick={() =>
                  setLightboxPhoto({
                    src: photo,
                    alt: `${activeActivity.title} — photo ${idx + 1}`,
                  })
                }
                aria-label={`Open full photo ${idx + 1} from ${activeActivity.shortLabel}`}
              >
                <Image
                  src={photo}
                  alt={`${activeActivity.title} — photo ${idx + 1}`}
                  fill
                  sizes={idx === 0 ? '(max-width: 900px) 100vw, 560px' : '(max-width: 900px) 50vw, 280px'}
                  className={styles.photoImg}
                />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.creditsStrip}>
          {otherActivities.map((item) => (
            <div key={item.org} className={styles.creditCard} data-credit="card">
              <div className={styles.creditTop}>
                <h4 className={styles.creditOrg}>{item.org}</h4>
                <span className={styles.creditPeriod}>{item.period}</span>
              </div>
              <p className={styles.creditRole}>{item.role}</p>
              <p className={styles.creditDetail}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {lightboxPhoto && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            ref={lightboxRef}
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <div className={styles.lightboxFrame}>
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                sizes="92vw"
                className={styles.lightboxImg}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
