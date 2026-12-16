"use client";

import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import styles from "./Contact.module.css";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.container}`}>

        {/* Left Column: Info Blocks */}
        <div className={styles.infoColumn}>
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaPhoneAlt /></span>
              <a className={styles.infoText} href="tel:+971566608622">+971 56 660 8622</a>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.2}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaMapMarkerAlt /></span>
              <div className={styles.infoText}>
                <span>Louloulia, Sharjah, UAE</span>
                <span className={styles.arabicAddress} lang="ar" dir="rtl">اللولية، الشارقة، الإمارات العربية المتحدة</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Map */}
        <div className={styles.mapColumn}>
          <ScrollReveal direction="left" delay={0.2} style={{ width: '100%', height: '100%' }}>
            <iframe
              src="https://www.google.com/maps?q=Louloulia%2C%20Sharjah%2C%20UAE&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Map of Louloulia, Sharjah"
              className={styles.mapIframe}
            ></iframe>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
