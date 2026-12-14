'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { affiliations, profile } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import styles from './Contact.module.css';

const FORMSPREE_ID = 'mjgjrayo';

export default function Contact() {
  const sectionRef = useRef(null);
  const submitRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-contact="reveal"]', {
          y: 24,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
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
          message: 'Note sent. Thank you, I will reply soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: 'Could not send your note right now. Please email ikbaarrizky@gmail.com directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again or email ikbaarrizky@gmail.com directly.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className="container">
        {/* Real Affiliations Tape Strip */}
        <div className={styles.affiliationsBlock} data-contact="reveal">
          <p className={`scriptNote ${styles.affScript}`}>affiliated &amp; worked with</p>
          <ul className={styles.affList}>
            {affiliations.map((item) => (
              <li key={item.name} className={`${styles.affTape} ${styles[`tone_${item.tone}`]}`}>
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Vector Box */}
        <div className={styles.contactHeader} data-contact="reveal">
          <p className="scriptNote">say hi</p>
          <div className={styles.vectorBox}>
            <span className={`${styles.handle} ${styles.handleTL}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleTR}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleBL}`} aria-hidden="true" />
            <span className={`${styles.handle} ${styles.handleBR}`} aria-hidden="true" />
            <h2 className={`pixelTitle ${styles.contactTitle}`}>CONTACT</h2>
          </div>
        </div>

        {/* Yellow Post-it Note flanked by Polaroids */}
        <div className={styles.deskSpread}>
          <figure className={styles.sidePolaroidLeft} data-contact="reveal">
            <span className={styles.sideTape} aria-hidden="true" />
            <div className={styles.sidePhoto}>
              <Image
                src="/china1.jpg"
                alt="Guangdong student exchange moment"
                fill
                sizes="190px"
                className={styles.sideImg}
              />
            </div>
            <figcaption className={styles.sideCaption}>guangdong &apos;25</figcaption>
          </figure>

          <div className={styles.postitCard} data-contact="reveal">
            <span className={styles.postitTape} aria-hidden="true" />
            <p className={styles.postitPrompt}>WRITE A QUICK NOTE</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="note-name" className={styles.label}>
                    Your Name
                  </label>
                  <input
                    id="note-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="note-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="note-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className={styles.input}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="note-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="note-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Drop your message here..."
                  className={styles.textarea}
                  rows={4}
                  required
                />
              </div>

              <button
                ref={submitRef}
                type="submit"
                className={styles.sendBtn}
                disabled={isLoading}
              >
                {isLoading ? 'SENDING NOTE...' : 'SEND IT!'}
              </button>

              {status.message && (
                <p
                  role="status"
                  className={`${styles.statusBox} ${
                    status.type === 'success' ? styles.statusSuccess : styles.statusError
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>

          <figure className={styles.sidePolaroidRight} data-contact="reveal">
            <span className={styles.sideTape} aria-hidden="true" />
            <div className={styles.sidePhoto}>
              <Image
                src="/gy3.1.JPG"
                alt="Sahabat Berbagi charity gathering"
                fill
                sizes="190px"
                className={styles.sideImg}
              />
            </div>
            <figcaption className={styles.sideCaption}>bogor crew</figcaption>
          </figure>
        </div>

        {/* Direct Links */}
        <div className={styles.directRow} data-contact="reveal">
          <p className={styles.directNote}>↳ Open to internship roles and freelance web builds</p>
          <a href={`mailto:${profile.email}`} className={styles.emailLink}>
            {profile.email}
          </a>
          <div className={styles.socialTiles}>
            {profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialTile}
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
