"use client";

import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DURATION, EASE_CSS } from "./motion-config";

type MobileMenuItem = {
  href: string;
  label: string;
};

export function MobileMenu({
  items,
  instagramUrl,
}: {
  items: MobileMenuItem[];
  instagramUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 980) setOpen(false);
    };

    document.body.classList.add("mobile-menu-open");
    const focusFrame = window.requestAnimationFrame(() => firstLinkRef.current?.focus());
    document.addEventListener("keydown", handleKeyboard);
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.classList.remove("mobile-menu-open");
      document.removeEventListener("keydown", handleKeyboard);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const menu = (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-menu-layer"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_CSS }}
        >
          <motion.button
            className="mobile-menu-backdrop"
            type="button"
            aria-label="Chiudi il menu"
            onClick={closeMenu}
          />

          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            className="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 28, scale: 0.975, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: 24, scale: 0.985, filter: "blur(6px)" }}
            transition={{ duration: DURATION.medium, ease: EASE_CSS }}
          >
            <div className="mobile-menu-top">
              <div>
                <span className="mobile-menu-kicker">
                  <Sparkles size={13} aria-hidden="true" />
                  DIMANA
                </span>
                <p id="mobile-menu-title">Dove vuoi andare?</p>
              </div>
              <button
                className="mobile-menu-close"
                type="button"
                aria-label="Chiudi menu"
                onClick={closeMenu}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-menu-links" aria-label="Navigazione mobile">
              {items.map((item, index) => (
                <motion.a
                  ref={index === 0 ? firstLinkRef : undefined}
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.08 + index * 0.055,
                    duration: DURATION.medium,
                    ease: EASE_CSS,
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>

            <motion.a
              className="mobile-menu-contact"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reducedMotion ? 0 : 0.24,
                duration: DURATION.medium,
                ease: EASE_CSS,
              }}
              onClick={closeMenu}
            >
              <span>Raccontaci la tua idea</span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </motion.a>

            <div className="mobile-menu-footer">
              <span>Digital creations</span>
              <span>Puglia · Italia</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="mobile-menu-root">
      <button
        ref={triggerRef}
        className={`menu-button${open ? " is-open" : ""}`}
        type="button"
        aria-label={open ? "Chiudi menu" : "Apri menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="menu-button-lines" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      {typeof document !== "undefined" ? createPortal(menu, document.body) : null}
    </div>
  );
}
