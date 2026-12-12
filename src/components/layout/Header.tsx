"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, utilityNav, consultationCta } from "@/config/navigation";
import { realtor } from "@/config/realtor";
import Button from "@/components/ui/Button";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.wordmark} onClick={() => setMenuOpen(false)}>
          {realtor.fullName}
          <span className={styles.wordmarkSub}>California Real Estate</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${pathname === item.href ? styles.navLinkActive : ""}`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          {utilityNav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.contactLink}>
              {item.label}
            </Link>
          ))}
          <Button href={consultationCta.href} variant="primary">
            {consultationCta.label}
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={styles.menuBar}
            style={{ transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }}
          />
          <span className={styles.menuBar} style={{ opacity: menuOpen ? 0 : 1 }} />
          <span
            className={styles.menuBar}
            style={{ transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }}
          />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className={styles.mobilePanel} aria-label="Mobile">
          {[...primaryNav, ...utilityNav].map((item) => (
            <Link key={item.href} href={item.href} className={styles.mobileNavLink}>
              {item.label}
            </Link>
          ))}
          <Button href={consultationCta.href} variant="primary" className={styles.mobileCta}>
            {consultationCta.label}
          </Button>
        </nav>
      )}
    </header>
  );
}
