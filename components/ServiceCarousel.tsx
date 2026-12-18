"use client";

import { useEffect, useRef } from "react";
import styles from "./ServiceCarousel.module.css";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

const services = [
  { title: "Carpets", arabic: "سجاد", image: "/services/carpets.png" },
  { title: "Interior Design", arabic: "ديكور داخلي", image: "/services/interior-design.png" },
  { title: "New & Old Sofas", arabic: "كنبات جديدة وقديمة", image: "/services/sofas.png" },
  { title: "Upholstery", arabic: "تجديد المفروشات", image: "/services/upholstery.png" },
  { title: "Curtain Works", arabic: "ستائر", image: "/services/curtains.png" },
];

export default function ServiceCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = carousel?.firstElementChild as HTMLElement | null;
    if (!carousel || !track) return;

    const mobile = window.matchMedia("(max-width: 650px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;

    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };

    const advance = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      const end = carousel.scrollWidth - carousel.clientWidth;
      if (end <= 0) return;

      carousel.scrollTo({
        left: carousel.scrollLeft >= end - 2 ? 0 : Math.min(carousel.scrollLeft + step, end),
        behavior: "smooth",
      });
    };

    const start = () => {
      stop();
      if (visible && mobile.matches && !reducedMotion.matches && document.visibilityState === "visible") {
        timer = setInterval(advance, 3500);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    }, { threshold: 0.35 });

    observer.observe(carousel);
    carousel.addEventListener("pointerdown", stop);
    carousel.addEventListener("pointerup", start);
    carousel.addEventListener("pointercancel", start);
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", start);
    mobile.addEventListener("change", start);
    reducedMotion.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);

    return () => {
      stop();
      observer.disconnect();
      carousel.removeEventListener("pointerdown", stop);
      carousel.removeEventListener("pointerup", start);
      carousel.removeEventListener("pointercancel", start);
      carousel.removeEventListener("focusin", stop);
      carousel.removeEventListener("focusout", start);
      mobile.removeEventListener("change", start);
      reducedMotion.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <section className="py-20 overflow-hidden" id="services">
      <div className="container mb-12">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="section-title text-gradient text-center">Our Services &amp; Work</h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="section-subtitle text-center mx-auto">
            Furniture, fabrics, and interiors made for the way you live.
          </p>
        </ScrollReveal>
      </div>

      <div ref={carouselRef} className={styles.gridContainer} role="region" aria-label="Services carousel" tabIndex={0}>
        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.title} className={styles.card}>
              <Image src={service.image} alt={service.title} fill sizes="(max-width: 650px) 72vw, (max-width: 1100px) 33vw, 20vw" className={styles.cardImage} />
              <div className={styles.overlay}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardArabic} lang="ar" dir="rtl">{service.arabic}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
