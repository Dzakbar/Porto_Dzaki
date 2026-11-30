import { navLinks, profile } from '@/data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <span className={styles.brandMark}>{profile.initials}</span>
              <span className={styles.brandName}>{profile.fullName}</span>
            </div>
            <p className={styles.tagline}>
              Software Engineer · Front-End AI Engineer · Software Engineering at IPB University.
            </p>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.linkList}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={styles.link}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Connect</h3>
            <ul className={styles.linkList}>
              {profile.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {social.name}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className={styles.link}>
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.meta}>
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
          <p className={styles.meta}>Bogor, Indonesia · Built with Next.js &amp; GSAP</p>
        </div>
      </div>
    </footer>
  );
}
