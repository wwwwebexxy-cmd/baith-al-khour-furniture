"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link href="#home" aria-label="Baith Al Khour Furniture home">
            <Image
              src="/baith-al-khour-logo.png"
              alt="Baith Al Khour Furniture logo"
              width={1254}
              height={1254}
              className={styles.logoImage}
            />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        <div className={`${styles.navLinks} ${isOpen ? styles.navLinksOpen : ''}`}>
          <Link href="#home" className={styles.navLink} onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="#about" className={styles.navLink} onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#services" className={styles.navLink} onClick={() => setIsOpen(false)}>Service</Link>
          {/* <Link href="#features" className={styles.navLink} onClick={() => setIsOpen(false)}>Why Choose Us</Link> */}
          <Link href="#contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
