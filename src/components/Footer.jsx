import { navLinks, profile } from '@/data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.signOff}>
          <svg
            className={styles.smiley}
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="29" fill="#EDC34B" stroke="#191512" strokeWidth="2.4" />
            <circle cx="22" cy="25" r="3" fill="#191512" />
            <circle cx="42" cy="25" r="3" fill="#191512" />
            <path
              d="M19 37 C 23 46, 41 46, 45 37"
              stroke="#191512"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <h2 className={`pixelTitle ${styles.ctaHeading}`}>LET&apos;S TALK</h2>
          <p className={`scriptNote ${styles.ctaCopy}`}>
            Got a project, an internship role, or just want to say hi? Send a note above. I read every message.
          </p>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.meta}>
            © {new Date().getFullYear()} {profile.fullName} · Bogor, Indonesia
          </p>

          <nav className={styles.footerNav} aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={link.href} className={styles.footerLink}>
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
