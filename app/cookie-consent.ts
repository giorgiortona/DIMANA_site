"use client";

/**
 * Stato del consenso ai cookie.
 *
 * Oggi il sito non carica niente di non necessario: la scelta viene salvata
 * per non richiederla a ogni visita e per fare da interruttore quando in
 * futuro si aggiungeranno statistiche o strumenti di terze parti.
 * Finché non c'è consenso, `hasConsent` risponde false: chi aggiunge uno
 * script deve chiedere qui prima di caricarlo.
 */

export const STORAGE_KEY = "dimana:consenso-cookie";
/** Cambiando versione si richiede di nuovo il consenso a tutti. */
const VERSION = 1;

export type ConsentCategory = "statistiche";

export type Consent = {
  version: number;
  /** ISO, per poter dimostrare quando è stata data la scelta. */
  date: string;
  statistiche: boolean;
};

/** Cambio di scelta in questa scheda. */
export const CONSENT_EVENT = "dimana:consenso-cookie";
/** Richiesta di riaprire il banner (link "Preferenze cookie"). */
export const OPEN_PREFERENCES_EVENT = "dimana:apri-preferenze-cookie";

/** Scelta tenuta in memoria quando il browser non permette di salvarla. */
let unsaved: string | null = null;

/** Valore grezzo salvato: serve a `useSyncExternalStore`, che confronta stringhe. */
export function readRawConsent(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? unsaved;
  } catch {
    // localStorage non disponibile (modalità privata, storage pieno).
    return unsaved;
  }
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (parsed.version !== VERSION) return null;
    return {
      version: VERSION,
      date: typeof parsed.date === "string" ? parsed.date : new Date().toISOString(),
      statistiche: parsed.statistiche === true,
    };
  } catch {
    return null;
  }
}

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  return parseConsent(readRawConsent());
}

export function saveConsent(choice: { statistiche: boolean }): Consent {
  const consent: Consent = {
    version: VERSION,
    date: new Date().toISOString(),
    statistiche: choice.statistiche,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Se non possiamo salvare, la scelta vale finché la pagina resta aperta.
    unsaved = JSON.stringify(consent);
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
  return consent;
}

export function clearConsent() {
  unsaved = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nulla da fare: il banner tornerà comunque visibile.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Da chiamare prima di caricare qualsiasi script non necessario. */
export function hasConsent(category: ConsentCategory): boolean {
  return readConsent()?.[category] === true;
}
