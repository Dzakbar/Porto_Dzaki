'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiPandas,
  SiScikitlearn,
  SiPostgresql,
  SiQgis,
  SiExpress,
  SiLaravel,
  SiDocker,
  SiGitlab,
  SiFigma,
  SiVitest,
} from 'react-icons/si';
import { FaChartBar, FaVial } from 'react-icons/fa';
import { career, profile, skillStickers, toolGroups } from '@/data/portfolio';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './AboutCareer.module.css';

const iconMap = {
  powerbi: FaChartBar,
  python: SiPython,
  pandas: SiPandas,
  scikitlearn: SiScikitlearn,
  postgresql: SiPostgresql,
  qgis: SiQgis,
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  express: SiExpress,
  laravel: SiLaravel,
  tailwind: SiTailwindcss,
  docker: SiDocker,
  playwright: FaVial,
  vitest: SiVitest,
  gitlab: SiGitlab,
  figma: SiFigma,
};

const totalTools = toolGroups.reduce((sum, group) => sum + group.items.length, 0);

function SkillIcon({ type }) {
  if (type === 'code') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (type === 'layers') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }
  if (type === 'chart') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l7.07 17 2.51-7.39L21 11.07 4 4z" />
    </svg>
  );
}

export default function AboutCareer() {
  const sectionRef = useRef(null);
  const ledgerRef = useRef(null);
  const spineRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-about="reveal"]', { y: 24, autoAlpha: 0 });
        ScrollTrigger.batch('[data-about="reveal"]', {
          start: 'top 86%',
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

        if (spineRef.current && ledgerRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: ledgerRef.current,
                start: 'top 76%',
                end: 'bottom 80%',
                scrub: 0.35,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.wavyDivider} aria-hidden="true">
          <span className={`scriptNote ${styles.dividerScript}`}>about me!</span>
          <svg className={styles.wavyLine} viewBox="0 0 900 20" fill="none" preserveAspectRatio="none">
            <path
              d="M0 10 Q 15 2, 30 10 T 60 10 T 90 10 T 120 10 T 150 10 T 180 10 T 210 10 T 240 10 T 270 10 T 300 10 T 330 10 T 360 10 T 390 10 T 420 10 T 450 10 T 480 10 T 510 10 T 540 10 T 570 10 T 600 10 T 630 10 T 660 10 T 690 10 T 720 10 T 750 10 T 780 10 T 810 10 T 840 10 T 870 10 T 900 10"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="5 5"
            />
          </svg>
        </div>

        <div className={styles.whatsUpSpread}>
          <figure className={styles.polaroidLeft} data-about="reveal">
            <span className={styles.tapeTop} aria-hidden="true" />
            <div className={styles.polaroidFrame}>
              <Image
                src={profile.photo}
                alt={profile.fullName}
                fill
                sizes="(max-width: 900px) 70vw, 240px"
                priority
                fetchPriority="high"
                className={styles.polaroidImg}
              />
            </div>
            <figcaption className={styles.polaroidCaption}>dzaki, bogor :)</figcaption>
          </figure>

          <div className={styles.bioCenter} data-about="reveal">
            <div className={styles.whatsUpBox}>
              <h2 className={styles.whatsUpTitle}>what&apos;s up</h2>
            </div>

            <p className={styles.handLead}>{profile.aboutLead}</p>
            <p className={styles.bodyCopy}>{profile.aboutBody}</p>

            <div className={styles.stickerGrid}>
              {skillStickers.map((item) => (
                <div key={item.label} className={styles.stickerItem}>
                  <span className={`${styles.stickerIcon} ${styles[`tone_${item.tone}`]}`}>
                    <SkillIcon type={item.icon} />
                  </span>
                  <span className={styles.stickerLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.indexCardRight} data-about="reveal">
            <span className={styles.tapeTopRight} aria-hidden="true" />
            <p className={styles.cardStamp}>ACADEMIC RECORD</p>
            <h3 className={styles.eduSchool}>{profile.education.institution}</h3>
            <p className={styles.eduProgram}>{profile.education.program}</p>
            <div className={styles.eduMeta}>
              <span>{profile.education.period}</span>
              <span>{profile.education.highlight}</span>
            </div>
          </aside>
        </div>

        {/* Career Ledger */}
        <div id="career" className={styles.careerBlock}>
          <div className={styles.careerHeader} data-about="reveal">
            <div>
              <p className="scriptNote">where I have worked</p>
              <h2 className={`pixelTitle ${styles.careerHeading}`}>WORK &amp; INTERNSHIP</h2>
            </div>
            <a
              href="https://www.linkedin.com/in/dzakiikbaar"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinBtn}
            >
              LINKEDIN PROFILE ↗
            </a>
          </div>

          <div ref={ledgerRef} className={styles.ledgerWrap}>
            <div className={styles.spineTrack} aria-hidden="true">
              <div ref={spineRef} className={styles.spineFill} />
            </div>

            <ol className={styles.ledgerList}>
              {career.map((item, idx) => (
                <li key={item.id} className={styles.ledgerRow} data-about="reveal">
                  <div className={styles.ledgerDate}>
                    <span className={styles.ledgerIndex}>0{idx + 1}</span>
                    <span className={styles.ledgerPeriod}>{item.period}</span>
                    <span className={styles.ledgerLoc}>
                      {item.location} · {item.workMode}
                    </span>
                  </div>

                  <div className={styles.ledgerCard}>
                    <div className={styles.ledgerTop}>
                      <div>
                        <h3 className={styles.ledgerRole}>{item.role}</h3>
                        <p className={styles.ledgerCompany}>{item.company}</p>
                      </div>
                      <div className={styles.ledgerBadges}>
                        <span
                          className={`${styles.typeTag} ${
                            item.type === 'Freelance' ? styles.typeFreelance : styles.typeIntern
                          }`}
                        >
                          {item.type}
                        </span>
                        {item.current && <span className={styles.currentTag}>Active</span>}
                      </div>
                    </div>

                    <p className={styles.ledgerSummary}>{item.summary}</p>

                    <div className={styles.skillRow}>
                      {item.skills.map((skill) => (
                        <span key={skill} className={styles.skillTag}>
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

        {/* Compact Tool Stack Strip */}
        <div className={styles.stackStrip} data-about="reveal">
          <div className={styles.stackHeader}>
            <h3 className={styles.stackTitle}>TOOLBOX IN DAILY USE</h3>
            <span className={styles.stackCount}>{totalTools} tools</span>
          </div>

          <div className={styles.stackGroups}>
            {toolGroups.map((group) => (
              <div key={group.label} className={styles.stackGroup}>
                <p className={styles.stackGroupLabel}>{group.label}</p>
                <div className={styles.toolChips}>
                  {group.items.map((tool) => {
                    const Icon = iconMap[tool.id];
                    return (
                      <span key={tool.id} className={styles.toolChip}>
                        {Icon && <Icon size={15} aria-hidden="true" />}
                        <span>{tool.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
