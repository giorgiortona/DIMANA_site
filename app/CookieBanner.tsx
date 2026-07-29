"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { EASE_CSS } from "./motion-config";
import {
  CONSENT_EVENT,
  OPEN_PREFERENCES_EVENT,
  parseConsent,
  readRawConsent,
  saveConsent,
} from "./cookie-consent";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  // Un'altra scheda dello stesso sito può cambiare la scelta.
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Banner di consenso ai cookie.
 *
 * Compare solo se una scelta non è ancora stata salvata e resta richiamabile
 * dal footer. Accettare e rifiutare costano un clic ciascuno: nessuna delle
 * due strade è privilegiata, e chiudere senza scegliere non equivale a un sì.
 */
export function CookieBanner() {
  const raw = useSyncExternalStore(subscribe, readRawConsent, () => null);
  const consent = useMemo(() => parseConsent(raw), [raw]);
  // La scelta salvata si legge solo nel browser: senza questo il banner
  // finirebbe nell'HTML del server anche per chi ha già risposto.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  const [statistiche, setStatistiche] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const reopen = () => {
      setStatistiche(parseConsent(readRawConsent())?.statistiche ?? false);
      setDetails(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
  }, []);

  const decide = useCallback((choice: { statistiche: boolean }) => {
    saveConsent(choice);
    setStatistiche(choice.statistiche);
    setReopened(false);
    setDetails(false);
  }, []);

  const open = hydrated && (reopened || consent === null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cookie-banner"
          className="cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          // Il ritardo evita un lampo del banner in idratazione a chi ha già
          // scelto: la scelta salvata si legge solo nel browser.
          transition={{ duration: 0.45, delay: reopened ? 0 : 0.25, ease: EASE_CSS }}
        >
          <div className="cookie-banner-copy">
            <h2 id="cookie-banner-title">Cookie, in breve</h2>
            <p>
              Questo sito usa solo strumenti tecnici necessari a farlo
              funzionare. Vorremmo poter misurare, in forma anonima, quali
              pagine sono utili: succede solo se ci dai il consenso, e puoi
              cambiare idea quando vuoi.{" "}
              <Link href="/cookie-policy">Cookie policy</Link> ·{" "}
              <Link href="/privacy">Privacy</Link>
            </p>

            {details && (
              <div className="cookie-options">
                <div className="cookie-option">
                  <div>
                    <strong>Necessari</strong>
                    <span>
                      Tengono in piedi il sito e ricordano questa scelta. Non
                      possono essere disattivati.
                    </span>
                  </div>
                  <span className="cookie-always">Sempre attivi</span>
                </div>
                <label className="cookie-option">
                  <div>
                    <strong>Statistiche</strong>
                    <span>
                      Misure aggregate e anonime sulle pagine visitate. Oggi non
                      sono attive: questa scelta vale per quando lo saranno.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={statistiche}
                    onChange={(event) => setStatistiche(event.target.checked)}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="cookie-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => decide({ statistiche: true })}
            >
              Accetta tutto
            </button>
            <button
              type="button"
              className="button button-ghost"
              onClick={() => decide({ statistiche: false })}
            >
              Rifiuta
            </button>
            {details ? (
              <button
                type="button"
                className="button button-ghost"
                onClick={() => decide({ statistiche })}
              >
                Salva le scelte
              </button>
            ) : (
              <button
                type="button"
                className="cookie-link"
                onClick={() => setDetails(true)}
              >
                Personalizza
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Link del footer: riapre il banner sulle preferenze, con la scelta attuale. */
export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      className="cookie-preferences"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
    >
      Preferenze cookie
    </button>
  );
}
