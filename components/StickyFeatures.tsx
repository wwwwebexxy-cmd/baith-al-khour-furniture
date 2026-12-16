"use client";

import styles from "./StickyFeatures.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

const features = [
  {
    id: 1,
    title: "Carpets",
    description: "Warm textures for every room.",
    image: "/services/carpets.png"
  },
  {
    id: 2,
    title: "Interior Design",
    description: "Spaces designed around you.",
    image: "/services/interior-design.png"
  },
  {
    id: 3,
    title: "Sofas",
    description: "Comfort in every curve.",
    image: "/services/sofas.png"
  },
  {
    id: 4,
    title: "Upholstery",
    description: "Renewed with care.",
    image: "/services/upholstery.png"
  },
  {
    id: 5,
    title: "Curtains",
    description: "The finishing touch.",
    image: "/services/curtains.png"
  }
];

export default function StickyFeatures() {
  return (
    <section id="features" className={styles.sectionContainer}>
      <div className="container">

        {/* Top Split Layout */}
        <div className={styles.splitLayout}>
          <div className={styles.textContent}>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="section-title text-gradient" style={{ textAlign: 'left', margin: 0 }}>Our Service Area</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.3}>
              <p className={styles.description}>
                Visit our showroom in Louloulia, Sharjah, and explore our furniture and interior work.
              </p>
            </ScrollReveal>
          </div>
          <div className={styles.imageContent}>
            <ScrollReveal direction="left" delay={0.2}>
              <video className={styles.mainVideo} autoPlay muted loop playsInline preload="metadata" aria-label="Baith Al Khour Furniture interior work">
                <source src="/videos/baith.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </ScrollReveal>
          </div>
        </div>

        {/* Movement Carts (Horizontal Slider) */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className={styles.sliderContainer}>
          <div className={styles.sliderTrack}>
            {features.concat(features).map((feature, index) => (
              <div key={`${feature.id}-${index}`} className={styles.slideCard} aria-hidden={index >= features.length}>
                <Image src={feature.image} alt={index >= features.length ? "" : feature.title} width={350} height={200} sizes="(max-width: 768px) 280px, 350px" className={styles.slideImage} />
                <div className={styles.slideContent}>
                  <h3 className={styles.slideTitle}>{feature.title}</h3>
                  <p className={styles.slideDesc}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
