'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { otherActivities, playgroundItems } from '@/data/portfolio';
import { Draggable, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './Experience.module.css';

const GROUPS = ['All', 'Guangdong China', 'Sahabat Berbagi'];

export default function Experience() {
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const lightboxRef = useRef(null);
  const lastFocusRef = useRef(null);
  const draggedIdsRef = useRef(new Set());

  const [activeGroup, setActiveGroup] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const visibleItems =
    activeGroup === 'All'
      ? playgroundItems
      : playgroundItems.filter((item) => item.group === activeGroup);

  // GSAP Draggable on desktop + reveal animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-play="card"]', { y: 24, autoAlpha: 0 });
        ScrollTrigger.batch('[data-play="card"]', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.58,
              stagger: 0.06,
              ease: 'power3.out',
              clearProps: 'opacity,visibility',
            }),
        });
      });

      // Enable desktop-only Draggable so touch scrolling stays natural on phones
      mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        if (!boardRef.current) return undefined;
        const cards = boardRef.current.querySelectorAll('[data-play="card"]');
        const instances = Draggable.create(cards, {
          bounds: boardRef.current,
          type: 'x,y',
          zIndexBoost: true,
          cursor: 'grab',
          activeCursor: 'grabbing',
          onDragStart() {
            const id = this.target.getAttribute('data-item-id');
            if (id) draggedIdsRef.current.add(id);
          },
        });

        return () => {
          instances.forEach((inst) => inst.kill());
        };
      });
    },
    { scope: sectionRef, dependencies: [activeGroup] }
  );

  // Lightbox entrance
  useGSAP(
    () => {
      if (!selectedItem || !lightboxRef.current) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.fromTo(
        lightboxRef.current,
        { scale: 0.96, y: 16, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.3,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        }
      );
    },
    { dependencies: [selectedItem] }
  );

  useEffect(() => {
    if (!selectedItem) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        lastFocusRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem]);

  const handleResetDesk = () => {
    const cards = boardRef.current?.querySelectorAll('[data-play="card"]');
    if (!cards?.length) return;
    gsap.to(cards, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'power3.out',
      stagger: 0.03,
    });
  };

  const handleCardClick = (item, e) => {
    if (draggedIdsRef.current.has(item.id)) {
      draggedIdsRef.current.delete(item.id);
      return;
    }
    lastFocusRef.current = e.currentTarget;
    setSelectedItem(item);
  };

  const closeLightbox = () => {
    setSelectedItem(null);
    lastFocusRef.current?.focus();
  };

  return (
    <section id="playground" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <p className="scriptNote">playground &amp; field notes</p>
            <h2 className={`pixelTitle ${styles.heading}`}>BEYOND THE CODE</h2>
            <p className={styles.subtitle}>
              Drag Polaroids around the desk on desktop, or select any photo to read the full story.
            </p>
          </div>

          <div className={styles.controls}>
            <div className={styles.filterGroup} role="group" aria-label="Filter playground moments">
              {GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  aria-pressed={activeGroup === group}
                  className={`${styles.controlBtn} ${activeGroup === group ? styles.controlBtnActive : ''}`}
                  onClick={() => setActiveGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>

            <button type="button" className={styles.resetBtn} onClick={handleResetDesk}>
              RESET DESK
            </button>
          </div>
        </div>

        <div ref={boardRef} className={styles.polaroidBoard}>
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-play="card"
              data-item-id={item.id}
              className={styles.polaroidCard}
              style={{ '--tilt': `${item.rotate}deg` }}
              onClick={(e) => handleCardClick(item, e)}
              aria-label={`Read story: ${item.title}`}
            >
              <span className={`${styles.tapeTag} ${styles[`tape_${item.tapeTone}`]}`}>
                {item.tag}
              </span>
              <div className={styles.photoBox}>
                <Image
                  src={item.photo}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 260px"
                  className={styles.photoImg}
                />
              </div>
              <span className={styles.caption}>{item.caption}</span>
            </button>
          ))}
        </div>

        {/* Leadership & Stage Notes */}
        <div className={styles.notesGrid}>
          {otherActivities.map((note) => (
            <article key={note.org} className={styles.noteCard}>
              <div className={styles.noteTop}>
                <h3 className={styles.noteOrg}>{note.org}</h3>
                <span className={styles.notePeriod}>{note.period}</span>
              </div>
              <p className={styles.noteRole}>{note.role}</p>
              <p className={styles.noteDetail}>{note.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="playground-modal-title"
          onClick={closeLightbox}
        >
          <div
            ref={lightboxRef}
            className={styles.lightboxPanel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lightboxBar}>
              <span className={styles.lightboxMeta}>
                {selectedItem.period} · {selectedItem.location}
              </span>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={closeLightbox}
                aria-label="Close photo story"
              >
                ESC ✕
              </button>
            </div>

            <div className={styles.lightboxMedia}>
              <Image
                src={selectedItem.photo}
                alt={selectedItem.title}
                fill
                sizes="(max-width: 900px) 92vw, 760px"
                className={styles.lightboxImg}
              />
            </div>

            <div className={styles.lightboxBody}>
              <h3 id="playground-modal-title" className={styles.lightboxTitle}>
                {selectedItem.title}
              </h3>
              <p className={styles.lightboxStory}>{selectedItem.story}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
