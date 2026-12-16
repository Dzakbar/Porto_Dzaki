'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { projectCategories, projects } from '@/data/portfolio';
import { Flip, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './Projects.module.css';

export default function Projects() {
  const sectionRef = useRef(null);
  const deckRef = useRef(null);
  const sheetRef = useRef(null);
  const flipStateRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const [viewMode, setViewMode] = useState('stacked');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-folder="item"]', { y: 32, autoAlpha: 0 });
        ScrollTrigger.batch('[data-folder="item"]', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }),
        });
      });
    },
    { scope: sectionRef }
  );

  // GSAP Flip on viewMode (stacked <-> 2-col grid) or filter change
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
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.42,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            }
          ),
      });
    },
    { scope: deckRef, dependencies: [viewMode, activeFilter] }
  );

  // Case Study Sheet entrance
  useGSAP(
    () => {
      if (!selectedProject || !sheetRef.current) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.fromTo(
        sheetRef.current,
        { y: 24, scale: 0.97, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.36,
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
      if (e.key === 'Escape') {
        setSelectedProject(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const captureFlip = () => {
    const items = deckRef.current?.querySelectorAll('[data-folder="item"]');
    if (items?.length) {
      flipStateRef.current = Flip.getState(items);
    }
  };

  const handleModeSwitch = (nextMode) => {
    if (nextMode === viewMode) return;
    captureFlip();
    setViewMode(nextMode);
  };

  const handleFilterClick = (category) => {
    if (category === activeFilter) return;
    captureFlip();
    setActiveFilter(category);
  };

  const openProject = (project, e) => {
    lastTriggerRef.current = e.currentTarget;
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section id="projects" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <p className="scriptNote">explore my work!</p>
            <h2 className={`pixelTitle ${styles.heading}`}>FEATURED WORKS</h2>
          </div>

          <div className={styles.controls}>
            <div className={styles.filterGroup} role="group" aria-label="Filter projects by category">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeFilter === cat}
                  className={`${styles.controlBtn} ${activeFilter === cat ? styles.controlBtnActive : ''}`}
                  onClick={() => handleFilterClick(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={styles.modeGroup} role="group" aria-label="Folder layout mode">
              <button
                type="button"
                aria-pressed={viewMode === 'stacked'}
                className={`${styles.controlBtn} ${viewMode === 'stacked' ? styles.controlBtnActive : ''}`}
                onClick={() => handleModeSwitch('stacked')}
              >
                STACKED
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                className={`${styles.controlBtn} ${viewMode === 'grid' ? styles.controlBtnActive : ''}`}
                onClick={() => handleModeSwitch('grid')}
              >
                2-COL GRID
              </button>
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className={styles.emptyState} role="status">
            <p className={styles.emptyText}>No project folders match this category yet.</p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => handleFilterClick('All')}
            >
              SHOW ALL FOLDERS
            </button>
          </div>
        ) : (
          <div
            ref={deckRef}
            className={viewMode === 'stacked' ? styles.stackedDeck : styles.gridDeck}
          >
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                data-folder="item"
                data-flip-id={project.id}
                className={`${styles.folderWrap} ${styles[`theme_${project.folderTheme}`]}`}
                style={{ '--folder-index': idx }}
              >
                <div className={styles.folderTab}>
                  <span className={styles.tabCode}>{project.code}</span>
                  <span className={styles.tabSep}>·</span>
                  <span>{project.year}</span>
                </div>

                <button
                  type="button"
                  className={styles.folderBody}
                  onClick={(e) => openProject(project, e)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className={styles.folderCopy}>
                    <span className={styles.folderCategory}>{project.category}</span>
                    <h3 className={styles.folderTitle}>{project.title}</h3>
                    <p className={styles.folderSubtitle}>{project.subtitle}</p>
                    <p className={styles.folderSummary}>{project.summary}</p>

                    <div className={styles.folderFooter}>
                      <div className={styles.folderStack}>
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span key={tech} className={styles.folderChip}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className={styles.viewCue}>VIEW PROJECT →</span>
                    </div>
                  </div>

                  <div className={styles.folderMedia}>
                    <div className={styles.tapedShot}>
                      <span className={styles.shotTape} aria-hidden="true" />
                      <div className={styles.shotFrame}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 900px) 92vw, 440px"
                          className={styles.shotImg}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Sheet Overlay */}
      {selectedProject && (
        <div
          className={styles.sheetBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={closeProject}
        >
          <div
            ref={sheetRef}
            className={styles.sheetPanel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.sheetTopBar}>
              <button type="button" className={styles.sheetBackBtn} onClick={closeProject}>
                ← BACK TO WORKS
              </button>
              <span className={styles.sheetCode}>
                {selectedProject.code} · {selectedProject.year}
              </span>
              <button
                type="button"
                className={styles.sheetCloseBtn}
                onClick={closeProject}
                aria-label="Close case study"
              >
                ESC ✕
              </button>
            </div>

            <div className={styles.sheetContent}>
              <div className={styles.sheetHeaderGrid}>
                <div>
                  <h3 id="case-study-title" className={`pixelTitle ${styles.sheetTitle}`}>
                    {selectedProject.title}
                  </h3>
                  <p className={styles.sheetLead}>{selectedProject.summary}</p>
                  <div className={styles.sheetTags}>
                    <span className={styles.sheetTag}>{selectedProject.category}</span>
                    <span className={styles.sheetTag}>{selectedProject.year}</span>
                    {selectedProject.affiliation && (
                      <span className={styles.sheetTag}>{selectedProject.affiliation}</span>
                    )}
                  </div>
                  {selectedProject.url && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.sheetLinkBtn}
                    >
                      {selectedProject.urlLabel || 'VISIT PROJECT'} ↗
                    </a>
                  )}
                </div>

                <dl className={styles.swatchMetaGrid}>
                  <div className={`${styles.swatchCard} ${styles.swatch_marigold}`}>
                    <dt>ROLE</dt>
                    <dd>{selectedProject.role}</dd>
                  </div>
                  <div className={`${styles.swatchCard} ${styles.swatch_mint}`}>
                    <dt>YEAR</dt>
                    <dd>{selectedProject.year}</dd>
                  </div>
                  <div className={`${styles.swatchCard} ${styles.swatch_cobalt}`}>
                    <dt>CATEGORY</dt>
                    <dd>{selectedProject.category}</dd>
                  </div>
                  <div className={`${styles.swatchCard} ${styles.swatch_blush}`}>
                    <dt>PRIMARY STACK</dt>
                    <dd>{selectedProject.techStack.slice(0, 3).join(', ')}</dd>
                  </div>
                </dl>
              </div>

              <div className={styles.sheetHeroShot}>
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 900px) 94vw, 880px"
                  className={styles.sheetHeroImg}
                />
              </div>

              <div className={styles.sheetNarrative}>
                <h4 className={styles.sheetSubhead}>Project Overview</h4>
                <p className={styles.sheetProse}>{selectedProject.description}</p>
              </div>

              <div className={styles.sheetOutcomes}>
                <h4 className={styles.sheetSubhead}>Key Outcomes</h4>
                <div className={styles.outcomePatches}>
                  {selectedProject.outcomes.map((item) => (
                    <div
                      key={item.label}
                      className={`${styles.outcomePatch} ${styles[`swatch_${item.tone}`]}`}
                    >
                      <span className={styles.outcomeLabel}>{item.label}</span>
                      <p className={styles.outcomeDetail}>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.sheetStackBlock}>
                <h4 className={styles.sheetSubhead}>Technologies Used</h4>
                <div className={styles.sheetStackRow}>
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className={styles.sheetStackChip}>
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
