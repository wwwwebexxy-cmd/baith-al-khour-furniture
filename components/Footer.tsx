import styles from "./Footer.module.css";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Image
              src="/baith-al-khour-logo.png"
              alt="Baith Al Khour Furniture logo"
              width={1254}
              height={1254}
              className={styles.logoImage}
            />
          </div>
          <p className={styles.description}>
            Sofas, upholstery, carpets, curtains, and interiors for spaces that feel like home.
          </p>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Company</h4>
          <a href="#about" className={styles.link}>About</a>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#features" className={styles.link}>Our Work</a>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Visit Us</h4>
          <p className={styles.link}>Khorfakkan Main Street, Louloulia, Sharjah, UAE</p>
          <p className={styles.link} lang="ar" dir="rtl">خورفكان، الشارع العام، لولولية، الشارقة، الإمارات العربية المتحدة</p>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Contact</h4>
          <a href="tel:+971566608622" className={styles.link}>+971 56 660 8622</a>
          <a href="tel:+971545026916" className={styles.link}>+971 54 502 6916</a>
          <a href="https://wa.me/971566608622" className={styles.link} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} Baith Al Khour Furniture. All rights reserved.</p>
      </div>
    </footer>
  );
}
