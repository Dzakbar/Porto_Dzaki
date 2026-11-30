'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { projectCategories, projects } from '@/data/portfolio';
import { Flip, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './Projects.module.css';

export default function Projects() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const modalPanelRef = useRef(null);
  const flipStateRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  // Initial scroll reveal + Featured parallax
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-project="card"]', { y: 28, autoAlpha: 0 });
        ScrollTrigger.batch('[data-project="card"]', {
          start: 'top 86%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.68,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }),
        });

        const featuredFrame = sectionRef.current?.querySelector('[data-project="parallax"]');
        if (featuredFrame) {
          gsap.fromTo(
            featuredFrame,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: featuredFrame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  // GSAP Flip transition on filter change
  useGSAP(
    () => {
      const state = flipStateRef.current;
      if (!state) return;
      flipStateRef.current = null;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      Flip.from(state, {
        duration: 0.55,
        ease: 'power3.inOut',
        stagger: 0.04,
        simple: true,
        nested: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { autoAlpha: 0, y: 18, scale: 0.96 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }
          ),
      });
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  // Modal GSAP entrance
  useGSAP(
    () => {
      if (!selectedProject || !modalPanelRef.current) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.fromTo(
        modalPanelRef.current,
        { scale: 0.96, y: 18, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.35,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );
    },
    { dependencies: [selectedProject] }
  );

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleFilterClick = (category) => {
    if (category === activeFilter) return;
    const cards = gridRef.current?.querySelectorAll('[data-project="card"]');
    if (cards?.length) {
      flipStateRef.current = Flip.getState(cards);
    }
    setActiveFilter(category);
  };

  return (
    <section id="projects" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <span className="sectionEyebrow">03 / Selected Projects</span>
            <h2 className="sectionHeading">Products, dashboards, and interactive systems.</h2>
            <p className="sectionLead">
              A curated set of web platforms, mobile ecosystems, and product design work—ready to expand with upcoming internship and freelance case studies.
            </p>
          </div>

          <div className={styles.filterBar} role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = category === activeFilter;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                  onClick={() => handleFilterClick(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {filteredProjects.map((project, idx) => {
            const isFeatured = activeFilter === 'All' && project.featured;
            const displayIndex = `0${idx + 1}`;

            return (
              <article
                key={project.id}
                data-project="card"
                data-flip-id={project.id}
                className={`${styles.card} ${isFeatured ? styles.featuredCard : ''}`}
              >
                <button
                  type="button"
                  className={styles.cardButton}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect case study: ${project.title}`}
                >
                  <div className={styles.stage}>
                    <div
                      className={styles.browserFrame}
                      data-project={isFeatured ? 'parallax' : undefined}
                    >
                      <div className={styles.browserBar} aria-hidden="true">
                        <span className={styles.windowDots}>
                          <span />
                          <span />
                          <span />
                        </span>
                        <span className={styles.browserLabel}>{project.category}</span>
                      </div>
                      <div className={styles.shotBox}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes={
                            isFeatured
                              ? '(max-width: 960px) 100vw, 560px'
                              : '(max-width: 960px) 100vw, 520px'
                          }
                          className={styles.shotImage}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      <span className={styles.metaIndex}>{displayIndex}</span>
                      <span className={styles.metaPill}>{project.category}</span>
                      <span className={styles.metaYear}>{project.year}</span>
                    </div>

                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardRole}>{project.role}</p>
                    <p className={styles.cardSummary}>{project.summary}</p>

                    {isFeatured && project.highlights?.length > 0 && (
                      <ul className={styles.featuredHighlights}>
                        {project.highlights.map((point) => (
                          <li key={point} className={styles.highlightItem}>
                            <span className={styles.highlightDot} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={styles.cardFooter}>
                      <div className={styles.techRow}>
                        {project.techStack.slice(0, isFeatured ? 5 : 4).map((tech) => (
                          <span key={tech} className={styles.techPill}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className={styles.inspectCue}>
                        {isFeatured ? 'Inspect Case Study' : 'Details'}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            ref={modalPanelRef}
            className={styles.modalPanel}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className={styles.modalStage}>
              <div className={styles.modalFrame}>
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 760px"
                  className={styles.modalImage}
                />
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalMetaRow}>
                <span className={styles.metaPill}>{selectedProject.category}</span>
                <span className={styles.modalMetaItem}>{selectedProject.role}</span>
                <span className={styles.modalYear}>{selectedProject.year}</span>
              </div>

              <h3 id="project-modal-title" className={styles.modalTitle}>
                {selectedProject.title}
              </h3>
              <p className={styles.modalDesc}>{selectedProject.description}</p>

              {selectedProject.highlights?.length > 0 && (
                <div className={styles.modalHighlightsWrap}>
                  <h4 className={styles.modalSectionLabel}>Key Outcomes &amp; Scope</h4>
                  <ul className={styles.modalHighlights}>
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className={styles.highlightItem}>
                        <span className={styles.highlightDot} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.modalStackWrap}>
                <h4 className={styles.modalSectionLabel}>Technologies</h4>
                <div className={styles.techRow}>
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className={styles.techPill}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
