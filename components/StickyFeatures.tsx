"use client";

import styles from "./StickyFeatures.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

const gallery = [
  { title: "Curved Sofa", category: "Sofas", image: "/gallery/burgundy-curved-sofa.jpg" },
  { title: "Lounge Chairs", category: "Sofas", image: "/gallery/white-lounge-chairs.jpg" },
  { title: "Modular Sofa", category: "Sofas", image: "/gallery/white-modular-sofa.jpg" },
  { title: "Flower Lounge Chair", category: "Upholstery", image: "/gallery/flower-lounge-chair.jpg" },
  { title: "Soft Upholstery", category: "Upholstery", image: "/gallery/cream-sofa-detail.jpg" },
  { title: "Tufted Ottoman", category: "Upholstery", image: "/gallery/tufted-ottoman.jpg" },
  { title: "Sectional Sofa", category: "Sofas", image: "/gallery/grey-sectional-sofa.jpg" },
  { title: "Textured Sofa", category: "Sofas", image: "/gallery/textured-cream-sofa.jpg" },
  { title: "Rounded Lounge Chair", category: "Upholstery", image: "/gallery/rounded-lounge-chair.jpg" },
  { title: "Curved Seating", category: "Sofas", image: "/gallery/white-curved-sofa.jpg" },
  { title: "Bed Frame", category: "Upholstery", image: "/gallery/upholstered-bed-frame.jpg" },
  { title: "Contemporary Sofa", category: "Sofas", image: "/gallery/white-sectional-sofa.jpg" },
  { title: "Living Room", category: "Interior Design", image: "/gallery/warm-sofa-interior.jpg" },
  { title: "Wood TV Wall", category: "Interior Design", image: "/gallery/wood-tv-wall.jpg" },
  { title: "Bedroom Design", category: "Interior Design", image: "/gallery/upholstered-bedroom.jpg" },
  { title: "Upholstered Bed", category: "Upholstery", image: "/gallery/cream-upholstered-bed.jpg" },
  { title: "Modern TV Wall", category: "Interior Design", image: "/gallery/modern-tv-wall.jpg" },
  { title: "Charcoal Bed", category: "Upholstery", image: "/gallery/charcoal-bed.jpg" },
  { title: "Cream Bedroom", category: "Interior Design", image: "/gallery/cream-bedroom.jpg" },
  { title: "Ivory Bedroom", category: "Interior Design", image: "/gallery/ivory-bedroom.jpg" },
  { title: "Wood Shelving", category: "Interior Design", image: "/gallery/lit-wood-shelving.jpg" },
  { title: "Living Room Interior", category: "Interior Design", image: "/gallery/living-room-interior.jpg" },
  { title: "Custom Storage", category: "Interior Design", image: "/gallery/custom-wood-storage.jpg" },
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
              <video className={styles.mainVideo} width={478} height={850} autoPlay muted loop playsInline preload="metadata" aria-label="Baith Al Khour Furniture interior work">
                <source src="/videos/baith.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal direction="up" delay={0.4}>
          <div className={styles.sliderContainer} role="region" aria-label="Furniture and interior gallery" tabIndex={0}>
            <div className={styles.sliderTrack}>
              {[...gallery, ...gallery].map((item, index) => {
                const duplicate = index >= gallery.length;
                return (
                  <article key={`${item.image}-${index}`} className={styles.slideCard} aria-hidden={duplicate}>
                    <Image
                      src={item.image}
                      alt={duplicate ? "" : item.title}
                      width={350}
                      height={200}
                      sizes="(max-width: 768px) 280px, 350px"
                      className={styles.slideImage}
                    />
                    <div className={styles.slideContent}>
                      <h3 className={styles.slideTitle}>{item.title}</h3>
                      <p className={styles.slideDesc}>{item.category}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
