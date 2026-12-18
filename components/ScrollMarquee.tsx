"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ScrollMarquee.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ScrollMarquee = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textRef.current || !containerRef.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Animate the text leftwards on scroll
      gsap.to(textRef.current, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom", // when the top of the container hits the bottom of the viewport
          end: "bottom top", // when the bottom of the container hits the top of the viewport
          scrub: 1, // smooth scrubbing with 1 second delay
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={styles.marquee}
    >
      <div
        ref={textRef}
        className={styles.track}
      >
        <span>BAITH AL KHOUR • FURNITURE • SOFAS • CURTAINS • CARPETS • INTERIOR DESIGN • </span>
        <span aria-hidden="true">BAITH AL KHOUR • FURNITURE • SOFAS • CURTAINS • CARPETS • INTERIOR DESIGN • </span>
      </div>
    </div>
  );
};

export default ScrollMarquee;
