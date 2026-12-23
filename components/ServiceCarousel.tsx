"use client";

import styles from "./ServiceCarousel.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

type Service = {
  title: string;
  arabic: string;
  image: string;
  imageAlt?: string;
};

const services: Service[] = [
  { title: "Carpets", arabic: "سجاد", image: "/services/carpets.png" },
  { title: "Interior Design", arabic: "ديكور داخلي", image: "/services/interior-design.png" },
  { title: "New & Old Sofas", arabic: "كنبات جديدة وقديمة", image: "/services/sofas.png" },
  { title: "Upholstery", arabic: "تجديد المفروشات", image: "/services/upholstery.png" },
  { title: "Curtain Works", arabic: "ستائر", image: "/services/curtains.png" },
  {
    title: "Antibacterial Materials",
    arabic: "مواد مضادة للبكتيريا",
    image: "/services/antibacterial-materials.png",
    imageAlt: "Ivory sofa upholstery with a subtle antibacterial protective barrier",
  },
  {
    title: "Antifungal Materials",
    arabic: "مواد مضادة للفطريات",
    image: "/services/antifungal-materials.png",
    imageAlt: "Pale green upholstery fabric with a subtle antifungal protective barrier",
  },
  {
    title: "Fire-Retardant Materials",
    arabic: "مواد مقاومة للحريق",
    image: "/services/fire-retardant-materials.png",
    imageAlt: "Upholstery fabric in a controlled fire-retardant materials test",
  },
];

export default function ServiceCarousel() {
  return (
    <section className="py-20 overflow-hidden" id="services">
      <div className="container mb-12">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="section-title text-gradient text-center">Our Services &amp; Work</h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="section-subtitle text-center mx-auto">
            Furniture, fabrics, interiors, and protective material treatments made for the way you live.
          </p>
        </ScrollReveal>
      </div>

      <div className={styles.gridContainer} role="region" aria-label="Services carousel">
        <div className={styles.grid}>
          {[...services, ...services].map((service, index) => {
            const duplicate = index >= services.length;
            return (
              <article
                key={`${service.title}-${index}`}
                className={`${styles.card} ${duplicate ? styles.duplicateCard : ""}`}
                aria-hidden={duplicate}
              >
                <Image
                  src={service.image}
                  alt={duplicate ? "" : service.imageAlt ?? service.title}
                  fill
                  sizes="(max-width: 768px) min(72vw, 280px), (max-width: 1100px) 33vw, 25vw"
                  className={styles.cardImage}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardArabic} lang="ar" dir="rtl">{service.arabic}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
