"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  fetchCareikoConfig,
  sendCareikoEvent,
  sendIntent,
  sendQuestion,
} from "./careiko-client";
import type {
  ActionLink,
  CareikoConfig,
  CareikoResponse,
  SafetyState,
} from "./types";

/**
 * Careiko — the public Zoiko Access chatbot widget (ZA-CHAT-001/002).
 *
 * One reusable component implementing states S1-S7. It renders only
 * server-approved answer blocks and allowlisted links, never keeps a
 * transcript beyond component state (no localStorage), masks sensitive user
 * text after a SENSITIVE_DATA response, and fails closed to S7 when the
 * Careiko service is unavailable. Colours map to the website palette here;
 * swap the arbitrary values for Figma design tokens when supplied (Doc 02 §2).
 */

const OUTAGE_COPY =
  "Careiko is temporarily unavailable. Please try again or use our published contact options.";
const HANDOFF_NOTE =
  "This link opens a separate contact or secure-service page. Your chat text will not be passed along.";
const MASKED_USER_TEXT = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022 (hidden for privacy)";
const DEFAULT_SCOPE =
  "Information and navigation only \u2014 not medical advice or an emergency service.";
const DEFAULT_PRIVACY_NUDGE =
  "Please avoid entering medical records, test results, identification numbers or other sensitive patient details.";
const MAX_QUESTION_CHARS = 500;

const SAFETY_HEADINGS: Partial<Record<SafetyState, string>> = {
  EMERGENCY_SIGNPOST: "Emergency help",
  MEDICAL_BOUNDARY: "Medical advice boundary",
  SENSITIVE_DATA: "Your privacy",
  AUTH_REQUIRED: "A secure route is needed",
  UNKNOWN_OR_STALE: "No approved answer yet",
};

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text?: string;
  response?: CareikoResponse;
}

type PendingRequest =
  | { kind: "intent"; intentId: string; label: string }
  | { kind: "question"; text: string };

function resolveLink(url: string): { href: string; external: boolean } {
  const external = /^https?:\/\//i.test(url);
  return { href: url, external };
}

function uiStateFor(response: CareikoResponse): string {
  if (response.safety_state === "EMERGENCY_SIGNPOST"
    || response.safety_state === "MEDICAL_BOUNDARY"
    || response.safety_state === "SENSITIVE_DATA") {
    return "S5";
  }
  if (response.safety_state === "AUTH_REQUIRED" || response.status === "HANDOFF_OFFERED") {
    return "S6";
  }
  return "S4";
}

function safetyCardClass(safety: SafetyState): string {
  switch (safety) {
    case "EMERGENCY_SIGNPOST":
      return "border-red-300 bg-red-50";
    case "MEDICAL_BOUNDARY":
    case "SENSITIVE_DATA":
      return "border-amber-300 bg-amber-50";
    case "AUTH_REQUIRED":
      return "border-[#4267D5]/40 bg-[#EEF2FB]";
    default:
      return "border-[#E8EAEE] bg-[#F6F7F9]";
  }
}

export default function CareikoWidget() {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<CareikoConfig | null>(null);
  const [configState, setConfigState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState("");
  const [turnFailed, setTurnFailed] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");
  const [lastRequest, setLastRequest] = useState<PendingRequest | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nearBottomRef = useRef(true);
  const configLoadingRef = useRef(false);
  const idCounterRef = useRef(0);
  const wasOpenRef = useRef(false);

  const nextId = useCallback(() => {
    idCounterRef.current += 1;
    return idCounterRef.current;
  }, []);

  const loadConfig = useCallback((force = false) => {
    if (configLoadingRef.current) return;
    if (!force && configState === "ready") return;
    configLoadingRef.current = true;
    setConfigState("loading");
    fetchCareikoConfig()
      .then((loaded) => {
        setConfig(loaded);
        setConfigState("ready");
      })
      .catch(() => setConfigState("error"))
      .finally(() => {
        configLoadingRef.current = false;
      });
  }, [configState]);

  // Focus the heading on open (never auto-focus the composer, Doc 02 §8.2);
  // return focus to the launcher on close.
  useEffect(() => {
    if (open) {
      headingRef.current?.focus({ preventScroll: true });
      wasOpenRef.current = true;
    } else if (wasOpenRef.current) {
      launcherRef.current?.focus({ preventScroll: true });
      wasOpenRef.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && nearBottomRef.current) {
      el.scrollTo({ top: el.scrollHeight });
    }
  }, [messages, pending, open]);

  const openPanel = useCallback(() => {
    setOpen(true);
    loadConfig();
  }, [loadConfig]);

  const maskLastUserMessage = useCallback(() => {
    setMessages((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i >= 0; i -= 1) {
        if (copy[i].role === "user") {
          copy[i] = { ...copy[i], text: MASKED_USER_TEXT };
          break;
        }
      }
      return copy;
    });
  }, []);

  const dispatch = useCallback(
    (request: PendingRequest) => {
      setPending(true);
      setTurnFailed(false);
      const promise =
        request.kind === "intent"
          ? sendIntent(request.intentId)
          : sendQuestion(request.text);
      promise
        .then((response) => {
          setPending(false);
          setLastRequest(null);
          if (response.safety_state === "SENSITIVE_DATA") {
            maskLastUserMessage();
          }
          setMessages((prev) => [...prev, { id: nextId(), role: "assistant", response }]);
          setLiveStatus(
            response.safety_state !== "NORMAL"
              ? "Important safety information from Careiko"
              : "New answer from Careiko",
          );
          sendCareikoEvent({
            event_name:
              response.safety_state !== "NORMAL"
                ? "careiko_safety_notice"
                : "careiko_answer_rendered",
            intent_id: response.intent,
            safety_state_enum: response.safety_state,
            ui_state: uiStateFor(response),
            content_release_id: response.content_release_id,
            correlation_id: response.correlation_id,
          });
        })
        .catch(() => {
          setPending(false);
          setLastRequest(request);
          setTurnFailed(true);
          setLiveStatus("Careiko is unavailable");
          sendCareikoEvent({ event_name: "careiko_failure", ui_state: "S7" });
        });
    },
    [maskLastUserMessage, nextId],
  );

  const startTurn = useCallback(
    (request: PendingRequest, userLabel: string) => {
      nearBottomRef.current = true;
      setMessages((prev) => [...prev, { id: nextId(), role: "user", text: userLabel }]);
      dispatch(request);
    },
    [dispatch, nextId],
  );

  const handleLinkClick = useCallback((response: CareikoResponse, link: ActionLink) => {
    if (response.status === "HANDOFF_OFFERED" || response.safety_state === "AUTH_REQUIRED") {
      sendCareikoEvent({
        event_name: "careiko_handoff_clicked",
        intent_id: response.intent,
        safety_state_enum: response.safety_state,
        ui_state: "S6",
        content_release_id: response.content_release_id,
        correlation_id: response.correlation_id,
      });
    }
    void link;
  }, []);

  const startOver = useCallback(() => {
    if (draft.trim() && !window.confirm("Start a new conversation? Your current chat view will be cleared.")) {
      return;
    }
    setMessages([]);
    setDraft("");
    setTurnFailed(false);
    setLastRequest(null);
    setPending(false);
    headingRef.current?.focus({ preventScroll: true });
  }, [draft]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    setDraft("");
    startTurn({ kind: "question", text }, text);
  };

  const handleComposerKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const autoGrow = (event: React.FormEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  };

  const scopeNotice = config?.scope_notice ?? DEFAULT_SCOPE;
  const privacyNudge = config?.privacy_nudge ?? DEFAULT_PRIVACY_NUDGE;
  const privacyHref = config?.notice_links.privacy ?? "/privacy-permissions";
  const helpHref = config?.notice_links.help ?? "/help-center";
  const showComposer = Boolean(config) && configState !== "error";

  const renderAssistant = (response: CareikoResponse) => {
    const safety = response.safety_state;
    const isEmergency = safety === "EMERGENCY_SIGNPOST";
    const heading = SAFETY_HEADINGS[safety];
    const ref0 = response.article_refs[0];
    const urlLinks = response.action_links.filter((l) => !l.intent_id);
    const intentChips = response.action_links.filter((l) => l.intent_id);
    const [primary, ...secondaries] = urlLinks;
    return (
      <div className="max-w-[92%]">
        <p className="mb-1 text-xs font-semibold tracking-wide text-[#5b6472]">Careiko</p>
        <div
          role={isEmergency ? "alert" : undefined}
          className={`rounded-2xl rounded-tl-sm border px-4 py-3 ${safetyCardClass(safety)}`}
        >
          {heading ? (
            <p className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#1F2937]">
              <ShieldAlert aria-hidden className="h-4 w-4 shrink-0" />
              {heading}
            </p>
          ) : null}
          {response.answer_blocks.map((block, i) => (
            <p key={i} className="mb-2 text-[15px] leading-relaxed last:mb-0">
              {block.text}
            </p>
          ))}
          {ref0 ? (
            <p className="mt-2 text-xs text-[#6B7280]">
              Source: {ref0.title ?? ref0.id}
              {ref0.last_reviewed ? ` \u00b7 Last reviewed ${ref0.last_reviewed}` : ""}
            </p>
          ) : null}
          {intentChips.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {intentChips.map((chip) => (
                <button
                  key={chip.intent_id}
                  type="button"
                  disabled={pending}
                  onClick={() => chip.intent_id && startTurn(
                    { kind: "intent", intentId: chip.intent_id, label: chip.label },
                    chip.label,
                  )}
                  className="min-h-11 rounded-full border border-[#4267D5]/50 px-4 py-2 text-sm font-medium text-[#4267D5] transition-colors hover:bg-[#EEF2FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5] disabled:opacity-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          ) : null}
          {primary ? (
            <div className="mt-3 flex flex-col gap-1.5">
              <a
                href={resolveLink(primary.url ?? "#").href}
                {...(resolveLink(primary.url ?? "#").external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => handleLinkClick(response, primary)}
                className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-[#4267D5] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3658B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
              >
                {primary.label}
                {resolveLink(primary.url ?? "#").external ? (
                  <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
                ) : null}
              </a>
              {secondaries.map((link) => (
                <a
                  key={link.cta_id ?? link.label}
                  href={resolveLink(link.url ?? "#").href}
                  {...(resolveLink(link.url ?? "#").external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() => handleLinkClick(response, link)}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[#4267D5] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
                >
                  {link.label}
                </a>
              ))}
              {response.status === "HANDOFF_OFFERED" || safety === "AUTH_REQUIRED" ? (
                <p className="text-xs leading-relaxed text-[#5b6472]">{HANDOFF_NOTE}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <>
      {!open ? (
        <button
          ref={launcherRef}
          type="button"
          onClick={openPanel}
          aria-label="Chat with Careiko"
          aria-expanded={open}
          aria-controls="careiko-panel"
          className="fixed right-4 bottom-4 z-50 flex min-h-11 items-center gap-2 rounded-full bg-[#4267D5] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#3658B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5] sm:right-6 sm:bottom-6"
        >
          <MessageCircle aria-hidden className="h-5 w-5" />
          Chat with Careiko
        </button>
      ) : null}

      {open ? (
        <section
          id="careiko-panel"
          aria-label="Careiko, Zoiko Access information assistant"
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col bg-white text-[#1F2937] shadow-2xl sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:max-w-[calc(100vw-3rem)] sm:rounded-2xl sm:border sm:border-[#E8EAEE]"
        >
          <header className="flex items-start justify-between gap-3 bg-[#1F2937] px-5 py-4 text-white">
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold focus:outline-none">
                {config?.assistant_name ?? "Careiko"}
              </h2>
              <p className="text-sm text-white/75">
                {config?.subtitle ?? "Zoiko Access information assistant"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid min-h-11 min-w-11 place-items-center rounded-lg transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X aria-hidden className="h-5 w-5" />
            </button>
          </header>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto"
            onScroll={(e) => {
              const el = e.currentTarget;
              nearBottomRef.current =
                el.scrollHeight - el.scrollTop - el.clientHeight < 96;
            }}
          >
            <div className="border-b border-[#E8EAEE] bg-[#EEF2FB] px-5 py-3">
              <p className="text-sm font-medium">{scopeNotice}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-[#5b6472]">{privacyNudge}</p>
            </div>

            {configState === "loading" && !config ? (
              <p role="status" className="flex items-center gap-2 px-5 py-6 text-sm text-[#5b6472]">
                <Loader2 aria-hidden className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                Loading Careiko…
              </p>
            ) : null}

            {configState === "error" && !config ? (
              <div className="px-5 py-6" role="alert">
                <p className="flex items-center gap-1.5 text-sm font-semibold">
                  <ShieldAlert aria-hidden className="h-4 w-4" /> Careiko is unavailable
                </p>
                <p className="mt-2 text-[15px] leading-relaxed">{OUTAGE_COPY}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => loadConfig(true)}
                    className="min-h-11 rounded-xl bg-[#4267D5] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3658B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
                  >
                    Try again
                  </button>
                  <a
                    href={helpHref}
                    className="inline-flex min-h-11 items-center rounded-xl border border-[#4267D5]/50 px-4 py-2.5 text-sm font-medium text-[#4267D5] transition-colors hover:bg-[#EEF2FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
                  >
                    Help centre
                  </a>
                </div>
              </div>
            ) : null}

            {config && messages.length === 0 && !turnFailed ? (
              <div className="px-5 py-5">
                <h3 className="text-base font-semibold">How can I help?</h3>
                <p className="mt-1 text-sm text-[#5b6472]">
                  Choose a topic or ask a general question.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  {config.starters.map((starter) => (
                    <button
                      key={starter.intent_id + starter.label}
                      type="button"
                      disabled={pending}
                      onClick={() => startTurn(
                        { kind: "intent", intentId: starter.intent_id, label: starter.label },
                        starter.label,
                      )}
                      className="min-h-11 rounded-xl border border-[#E8EAEE] px-4 py-3 text-left text-[15px] font-medium transition-colors hover:border-[#4267D5]/60 hover:bg-[#EEF2FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5] disabled:opacity-50"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {config && messages.length > 0 ? (
              <div aria-label="Conversation" className="flex flex-col gap-4 px-5 py-5">
                {messages.map((message) =>
                  message.role === "user" ? (
                    <div
                      key={message.id}
                      className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#4267D5] px-4 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap text-white break-words"
                    >
                      {message.text}
                    </div>
                  ) : message.response ? (
                    <div key={message.id}>{renderAssistant(message.response)}</div>
                  ) : null,
                )}
                {turnFailed ? (
                  <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3">
                    <p className="flex items-center gap-1.5 text-sm font-semibold">
                      <ShieldAlert aria-hidden className="h-4 w-4" /> Careiko is unavailable
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed">{OUTAGE_COPY}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {lastRequest ? (
                        <button
                          type="button"
                          onClick={() => dispatch(lastRequest)}
                          className="min-h-11 rounded-xl bg-[#4267D5] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3658B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
                        >
                          Try again
                        </button>
                      ) : null}
                      <a
                        href={helpHref}
                        className="inline-flex min-h-11 items-center rounded-xl border border-[#4267D5]/50 bg-white px-4 py-2.5 text-sm font-medium text-[#4267D5] transition-colors hover:bg-[#EEF2FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
                      >
                        Help centre
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {pending ? (
              <p role="status" className="flex items-center gap-2 px-5 pb-5 text-sm text-[#5b6472]">
                <Loader2 aria-hidden className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                Careiko is thinking…
              </p>
            ) : null}
          </div>

          {showComposer ? (
            <form
              onSubmit={handleSubmit}
              className="border-t border-[#E8EAEE] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <div className="flex items-end gap-2">
                <label htmlFor="careiko-input" className="sr-only">
                  Enter a general Zoiko Access question
                </label>
                <textarea
                  id="careiko-input"
                  rows={1}
                  maxLength={MAX_QUESTION_CHARS}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value.slice(0, MAX_QUESTION_CHARS));
                    autoGrow(e);
                  }}
                  onKeyDown={handleComposerKeyDown}
                  placeholder="Ask about Zoiko Access services…"
                  aria-describedby="careiko-char-count"
                  className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-[#D5D9E0] px-3 py-2.5 text-[15px] focus:border-[#4267D5] focus:outline-2 focus:outline-offset-0 focus:outline-[#4267D5]/40"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || pending}
                  aria-label="Send question"
                  className="grid min-h-11 min-w-11 place-items-center rounded-xl bg-[#4267D5] text-white transition-colors hover:bg-[#3658B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send aria-hidden className="h-5 w-5" />
                </button>
              </div>
              {draft.length > 450 ? (
                <p id="careiko-char-count" className="mt-1 text-right text-xs text-[#6B7280]">
                  {draft.length}/{MAX_QUESTION_CHARS}
                </p>
              ) : (
                <span id="careiko-char-count" className="sr-only">
                  {draft.length} of {MAX_QUESTION_CHARS} characters
                </span>
              )}
            </form>
          ) : null}

          <footer className="flex items-center gap-1 border-t border-[#E8EAEE] px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-sm">
            <a
              href={privacyHref}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-[#4267D5] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
            >
              Privacy
            </a>
            <span aria-hidden className="text-[#D5D9E0]">·</span>
            <a
              href={helpHref}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-[#4267D5] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5]"
            >
              Help
            </a>
            <span aria-hidden className="text-[#D5D9E0]">·</span>
            <button
              type="button"
              onClick={startOver}
              disabled={messages.length === 0 && !draft}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-medium text-[#4267D5] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267D5] disabled:opacity-40"
            >
              <RotateCcw aria-hidden className="h-3.5 w-3.5" />
              Start over
            </button>
          </footer>

          <p aria-live="polite" className="sr-only">
            {liveStatus}
          </p>
        </section>
      ) : null}
    </>
  );
}
