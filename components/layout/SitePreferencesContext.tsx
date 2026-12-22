"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const CARE_LOCATIONS = [
  "United States",
  "United Kingdom",
  "Canada",
  "European Union",
  "Australia",
  "India",
  "Other / not listed",
] as const;

export const SITE_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "hi", label: "हिन्दी" },
] as const;

interface SitePreferencesContextValue {
  location: string;
  setLocation: (location: string) => void;
  language: string;
  setLanguage: (language: string) => void;
}

const SitePreferencesContext =
  createContext<SitePreferencesContextValue | null>(null);

const LOCATION_STORAGE_KEY = "zoiko-access-location";
const LANGUAGE_STORAGE_KEY = "zoiko-access-language";
const PREFERENCES_EVENT = "zoiko-preferences-change";

function subscribePreferences(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFERENCES_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFERENCES_EVENT, callback);
  };
}

function readStoredLocation() {
  try {
    return window.localStorage.getItem(LOCATION_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function readStoredLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SITE_LANGUAGES.some((item) => item.label === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return "English";
}

/** Provides shared care-location and language preferences across header, footer, and page selectors. */
export function SitePreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const location = useSyncExternalStore(
    subscribePreferences,
    readStoredLocation,
    () => ""
  );
  const language = useSyncExternalStore(
    subscribePreferences,
    readStoredLanguage,
    () => "English"
  );

  useEffect(() => {
    const match = SITE_LANGUAGES.find((item) => item.label === language);
    if (match) {
      document.documentElement.lang = match.code;
    }
  }, [language]);

  const setLocation = (nextLocation: string) => {
    try {
      if (nextLocation) {
        window.localStorage.setItem(LOCATION_STORAGE_KEY, nextLocation);
      } else {
        window.localStorage.removeItem(LOCATION_STORAGE_KEY);
      }
      window.dispatchEvent(new Event(PREFERENCES_EVENT));
    } catch {
      // Ignore storage access errors.
    }
  };

  const setLanguage = (nextLanguage: string) => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
      window.dispatchEvent(new Event(PREFERENCES_EVENT));
    } catch {
      // Ignore storage access errors.
    }
  };

  return (
    <SitePreferencesContext.Provider
      value={{ location, setLocation, language, setLanguage }}
    >
      {children}
    </SitePreferencesContext.Provider>
  );
}

/** Returns the shared site location and language preference state. */
export function useSitePreferences() {
  const ctx = useContext(SitePreferencesContext);
  if (!ctx) {
    throw new Error(
      "useSitePreferences must be used within SitePreferencesProvider"
    );
  }
  return ctx;
}
