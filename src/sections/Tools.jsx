'use client';

import { useRef } from 'react';
import {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiPython,
  SiTailwindcss,
  SiBootstrap,
  SiNumpy,
  SiPandas,
  SiUnity,
  SiPostgresql,
  SiFigma,
  SiGithub,
} from 'react-icons/si';
import { FaChartBar } from 'react-icons/fa';
import { bentoCapabilities, profile, toolGroups } from '@/data/portfolio';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import styles from './Tools.module.css';

const iconMap = {
  nextjs: SiNextdotjs,
  react: SiReact,
  javascript: SiJavascript,
  python: SiPython,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  numpy: SiNumpy,
  pandas: SiPandas,
  matplotlib: FaChartBar,
  unity: SiUnity,
  sql: SiPostgresql,
  figma: SiFigma,
  github: SiGithub,
};

export default function Tools() {
  const sectionRef = useRef(null);
  const stackCardRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-bento="card"]', { y: 28, autoAlpha: 0 });

        ScrollTrigger.batch('[data-bento="card"]', {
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

        if (stackCardRef.current) {
          gsap.from('[data-bento="pill"]', {
            y: 12,
            autoAlpha: 0,
            duration: 0.42,
            stagger: { each: 0.03, from: 'start' },
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: stackCardRef.current,
              start: 'top 84%',
              once: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="tools" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="sectionEyebrow">01 / Capabilities &amp; Stack</span>
          <h2 className="sectionHeading">Focused engineering across web, AI, and data.</h2>
          <p className="sectionLead">
            Combining front-end craft, practical backend integration, and analytical thinking to ship clear, maintainable digital products.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {bentoCapabilities.map((item) => (
            <article key={item.index} className={styles.capabilityCard} data-bento="card">
              <span className={styles.cardIndex}>{item.index}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardBody}>{item.description}</p>
            </article>
          ))}

          <article className={styles.educationCard} data-bento="card">
            <span className={styles.cardLabel}>Academic Foundation</span>
            <h3 className={styles.eduTitle}>{profile.education.institution}</h3>
            <p className={styles.eduProgram}>{profile.education.program}</p>
            <div className={styles.eduFooter}>
              <span className={styles.monoChip}>{profile.education.period}</span>
              <span className={styles.monoChip}>GPA {profile.education.gpa}</span>
            </div>
          </article>

          <article ref={stackCardRef} className={styles.stackCard} data-bento="card">
            <div className={styles.stackHeader}>
              <span className={styles.cardLabel}>Core Technologies</span>
              <span className={styles.stackCount}>13 tools in active use</span>
            </div>

            <div className={styles.groups}>
              {toolGroups.map((group) => (
                <div key={group.label} className={styles.group}>
                  <h4 className={styles.groupLabel}>{group.label}</h4>
                  <div className={styles.pillRow}>
                    {group.items.map((tool) => {
                      const Icon = iconMap[tool.id];
                      return (
                        <div key={tool.id} className={styles.toolPill} data-bento="pill">
                          {Icon && <Icon size={16} className={styles.toolIcon} aria-hidden="true" />}
                          <span>{tool.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
