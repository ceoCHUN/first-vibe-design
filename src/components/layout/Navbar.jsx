import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND, NAV } from "../../constants";
import Button from "../ui/Button";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}>◉</span>
          {BRAND.name}
        </a>

        {/* Desktop nav */}
        <nav className={styles.nav}>
          {NAV.links.map((link) => (
            <a key={link.id} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className={styles.actions}>
          <Button variant="primary" size="sm" href={BRAND.appStoreUrl}>
            {NAV.cta}
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {NAV.links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={styles.drawerLink}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="primary"
              size="md"
              href={BRAND.appStoreUrl}
              style={{ width: "100%", justifyContent: "center" }}
            >
              {NAV.cta}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
