import type { CareikoConfig, CareikoEvent, CareikoResponse } from "./types";

/**
 * Browser client for the Careiko public API (ZA-CHAT-004 §3).
 *
 * The website is a static export, so all turns are fetched at runtime from
 * the Platform-hosted gateway. NEXT_PUBLIC_CAREIKO_API_BASE_URL points at
 * that service; empty means same-origin (production reverse proxy).
 * Nothing sensitive is persisted: no localStorage, no cookies-as-identity.
 */

const API_BASE = (process.env.NEXT_PUBLIC_CAREIKO_API_BASE_URL ?? "").replace(/\/+$/, "");
const API_PREFIX = "/api/public/careiko/v1";
const CLIENT_VERSION = "web-1.0.0";
const TIMEOUT_MS = 8000;

export class CareikoUnavailableError extends Error {
  constructor(message = "Careiko service unavailable") {
    super(message);
    this.name = "CareikoUnavailableError";
  }
}

let sessionId: string | null = null;

function getSessionId(): string {
  if (!sessionId) {
    sessionId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
  return sessionId;
}

export function detectLocale(): string {
  try {
    const lang = navigator.language || "en";
    return /^[a-z]{2}(-[A-Z]{2})?$/.test(lang) ? lang : "en";
  } catch {
    return "en";
  }
}

function detectPageContext(): string {
  try {
    const first = window.location.pathname.split("/").filter(Boolean)[0] ?? "home";
    const cleaned = first.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    return /^[a-z0-9][a-z0-9_-]{0,63}$/.test(cleaned) ? cleaned : "home";
  } catch {
    return "home";
  }
}

async function fetchJson<T>(path: string, init: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE}${API_PREFIX}${path}`, {
      ...init,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
    if (!response.ok) {
      throw new CareikoUnavailableError(`Careiko API ${response.status}`);
    }
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof CareikoUnavailableError) throw error;
    throw new CareikoUnavailableError();
  } finally {
    clearTimeout(timer);
  }
}

function basePayload(): Record<string, string> {
  return {
    session_id: getSessionId(),
    locale: detectLocale(),
    page_context: detectPageContext(),
    consent_state: "notice_shown",
    client_version: CLIENT_VERSION,
  };
}

export function fetchCareikoConfig(): Promise<CareikoConfig> {
  return fetchJson<CareikoConfig>("/config", { method: "GET" });
}

export function sendIntent(intentId: string): Promise<CareikoResponse> {
  return fetchJson<CareikoResponse>("/messages", {
    method: "POST",
    body: JSON.stringify({ ...basePayload(), selected_intent: intentId }),
  });
}

export function sendQuestion(question: string): Promise<CareikoResponse> {
  return fetchJson<CareikoResponse>("/messages", {
    method: "POST",
    body: JSON.stringify({ ...basePayload(), question }),
  });
}

/**
 * Aggregate telemetry only (ZA-CHAT-004 §9.2 allowlist). Fire-and-forget:
 * failures are swallowed by design and never contain question text.
 */
export function sendCareikoEvent(event: CareikoEvent): void {
  void fetch(`${API_BASE}${API_PREFIX}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...event, locale: detectLocale(), client_version: CLIENT_VERSION }),
  }).catch(() => undefined);
}
