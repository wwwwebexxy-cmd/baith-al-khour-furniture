"use client";

import { useEffect, useRef } from "react";
import styles from "./StickyFeatures.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

type GalleryItem = { title: string; category: string; image: string; product?: boolean };

const gallery: GalleryItem[] = [
  { title: "Round Coffee Table Set", category: "Wood Furniture", image: "/gallery/round-coffee-table-stools.jpeg", product: true },
  { title: "Modular Coffee Table", category: "Wood Furniture", image: "/gallery/modular-wood-coffee-table.jpeg", product: true },
  { title: "Modular Coffee Table Detail", category: "Wood Furniture", image: "/gallery/modular-wood-coffee-table-angle.jpeg", product: true },
  { title: "Wooden Side Table", category: "Wood Furniture", image: "/gallery/wood-side-table-shelf.jpeg", product: true },
  { title: "Round Wooden Side Table", category: "Wood Furniture", image: "/gallery/round-wood-side-table.jpeg", product: true },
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

const videos = [
  { src: "/videos/baith.mp4", label: "Baith Al Khour Furniture interior work" },
  // { src: "/videos/miniature-bed-showcase.mp4", label: "Upholstered bed design showcase" },
  // { src: "/videos/lounge-chair-showcase.mp4", label: "Lounge chair furniture showcase" },
  { src: "/videos/WhatsApp Video 2026-12-28 at 9.26.30 PM.mp4", label: "Baith Al Khour Furniture video 1" },
  { src: "/videos/WhatsApp Video 2026-12-28 at 9.26.31 PM.mp4", label: "Baith Al Khour Furniture video 2" },
  { src: "/videos/furniture-project-showcase.mp4", label: "Baith Al Khour Furniture project video" },
];

function AutoPlayVideo({ src, label }: (typeof videos)[number]) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryToPlay = () => {
      if (!video.paused) return;
      video.muted = true;
      void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) tryToPlay();
      },
      { threshold: 0.25 }
    );
    const resumeWhenVisible = () => {
      if (!document.hidden) tryToPlay();
    };

    observer.observe(video);
    video.addEventListener("canplay", tryToPlay);
    document.addEventListener("visibilitychange", resumeWhenVisible);

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", tryToPlay);
      document.removeEventListener("visibilitychange", resumeWhenVisible);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={styles.mainVideo}
      width={478}
      height={850}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  );
}

export default function StickyFeatures() {
  return (
    <section id="features" className={styles.sectionContainer}>
      <div className="container">
        <div className={styles.serviceIntro}>
          <ScrollReveal direction="up" delay={0.1}>
            <p className={styles.arabicEyebrow} lang="ar" dir="rtl">خدماتنا في الشارقة</p>
            <h2 className={styles.serviceTitle}>Our Service Area</h2>
            <p className={styles.description}>
              Visit our showroom in Lulayyah, Sharjah, and explore our furniture and interior work.
            </p>
          </ScrollReveal>
        </div>

        <div className={styles.serviceImages}>
          <ScrollReveal direction="up" delay={0.2}>
            <figure className={styles.serviceImageCard}>
              <Image
                src="/service-area/arabic-majlis.webp"
                alt="Contemporary Arabic majlis with cream upholstered seating, curtains, and carved wood details"
                width={1536}
                height={1024}
                sizes="(max-width: 700px) 100vw, 50vw"
                className={styles.serviceImage}
              />
              <figcaption className={styles.serviceCaption}>
                <span>Majlis &amp; Upholstery</span>
                <span lang="ar" dir="rtl">مجالس وتنجيد</span>
              </figcaption>
            </figure>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <figure className={styles.serviceImageCard}>
              <Image
                src="/service-area/arabic-interior.webp"
                alt="Arabic inspired interior with upholstered armchair, tailored drapery, and woven carpet"
                width={1536}
                height={1024}
                sizes="(max-width: 700px) 100vw, 50vw"
                className={styles.serviceImage}
              />
              <figcaption className={styles.serviceCaption}>
                <span>Interiors &amp; Curtains</span>
                <span lang="ar" dir="rtl">ديكور وستائر</span>
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up" delay={0.2}>
          <div className={styles.sliderContainer} role="region" aria-label="Furniture and interior gallery" tabIndex={0}>
            <div className={styles.sliderTrack}>
              {[...gallery, ...gallery].map((item, index) => {
                const duplicate = index >= gallery.length;
                return (
                  <article key={`${item.image}-${index}`} className={`${styles.slideCard} ${duplicate ? styles.duplicateCard : ""}`} aria-hidden={duplicate}>
                    <Image
                      src={item.image}
                      alt={duplicate ? "" : item.title}
                      width={350}
                      height={280}
                      sizes="(max-width: 768px) 280px, 350px"
                      className={`${styles.slideImage} ${item.product ? styles.productImage : ""}`}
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

        <div className={styles.videoSection} role="region" aria-label="Furniture videos">
          {videos.map((video, index) => (
            <ScrollReveal key={video.src} direction="up" delay={0.1 + index * 0.1} className={styles.videoCard}>
              <AutoPlayVideo src={video.src} label={video.label} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
