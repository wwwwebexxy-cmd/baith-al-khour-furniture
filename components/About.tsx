import styles from "./About.module.css";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.imageWrapper}>
          <ScrollReveal direction="right" className={styles.imageMain}>
            <img 
              src="/services/interior-design.png"
              alt="Beautifully designed living room" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.3} className={styles.imageOverlap}>
            <img 
              src="/services/sofas.png"
              alt="Interior design detail" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </ScrollReveal>
        </div>
        <div className={styles.textContent}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="section-title text-gradient" style={{ textAlign: 'left', margin: 0 }}>About Us</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h3 className={styles.heading}>FURNITURE AND INTERIORS IN LOULOULIA, SHARJAH</h3>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <p className={styles.paragraph}>
              Baith Al Khour Furniture creates inviting spaces with carefully chosen materials, comfortable seating, tailored curtains, and distinctive carpets.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.4}>
            <p className={styles.paragraph}>
              Whether you are choosing a new sofa, refreshing an existing piece, or planning a complete room, our team can help bring the details together.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
