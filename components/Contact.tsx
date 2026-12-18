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
              <div className={styles.phoneNumbers}>
                <a className={styles.infoText} href="tel:+971566608622">+971 56 660 8622</a>
                <a className={styles.infoText} href="tel:+971545026916">+971 54 502 6916</a>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.2}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaMapMarkerAlt /></span>
              <div className={styles.infoText}>
                <span>Khorfakkan Main Street, Louloulia, Sharjah, UAE</span>
                <span className={styles.arabicAddress} lang="ar" dir="rtl">خورفكان، الشارع العام، لولولية، الشارقة، الإمارات العربية المتحدة</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Map */}
        <div className={styles.mapColumn}>
          <iframe
            src="https://www.google.com/maps?q=Khorfakkan%20Main%20Street%2C%20Louloulia%2C%20Sharjah%2C%20UAE&output=embed"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Map of Khorfakkan Main Street, Louloulia, Sharjah"
            className={styles.mapIframe}
          />
        </div>

      </div>
    </section>
  );
}
