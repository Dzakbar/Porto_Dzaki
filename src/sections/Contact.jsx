'use client';

import { useRef, useState } from 'react';
import { profile } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import styles from './Contact.module.css';

const FORMSPREE_ID = 'mjgjrayo';

export default function Contact() {
  const sectionRef = useRef(null);
  const submitBtnRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-contact="col"]', {
          y: 26,
          autoAlpha: 0,
          duration: 0.68,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        const btn = submitBtnRef.current;
        if (btn) {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });

          const onMove = contextSafe((e) => {
            if (btn.disabled) return;
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
            const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
            xTo(gsap.utils.clamp(-4, 4, relX * 4));
            yTo(gsap.utils.clamp(-4, 4, relY * 4));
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
          };
        }
      });
    },
    { scope: sectionRef }
  );

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message sent. Thank you—I will get back to you shortly.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: 'Could not send message right now. Please email me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again or email me directly.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.infoCol} data-contact="col">
            <span className="sectionEyebrow">05 / Contact</span>
            <h2 className="sectionHeading">Let&apos;s build something clear and useful.</h2>
            <p className="sectionLead">
              Open to software engineering internships, front-end AI projects, freelance web builds, or speaking invitations.
            </p>

            <div className={styles.channels}>
              <a href={`mailto:${profile.email}`} className={styles.channelCard}>
                <span className={styles.channelLabel}>Email</span>
                <span className={styles.channelValue}>{profile.email}</span>
              </a>
              <a href="tel:+6282114352721" className={styles.channelCard}>
                <span className={styles.channelLabel}>Phone / WhatsApp</span>
                <span className={styles.channelValue}>{profile.phone}</span>
              </a>
            </div>

            <div className={styles.socialRow}>
              {profile.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  {social.name}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.formCard} data-contact="col">
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={styles.input}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration or role inquiry"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share a brief overview of your project, timeline, or role..."
                  className={styles.textarea}
                  rows={5}
                  required
                />
              </div>

              <button
                ref={submitBtnRef}
                type="submit"
                className={styles.submitBtn}
                disabled={isLoading}
              >
                {isLoading ? 'Sending message...' : 'Send Message'}
              </button>

              {status.message && (
                <p
                  role="status"
                  className={`${styles.status} ${
                    status.type === 'success' ? styles.statusSuccess : styles.statusError
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
