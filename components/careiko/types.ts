/**
 * Careiko wire types (ZA-CHAT-004 §3-4).
 * The public envelope mirrors the server contract; extra read-only fields
 * (article title / last reviewed) are source cues for the S4 answer card.
 */

export type SafetyState =
  | "NORMAL"
  | "EMERGENCY_SIGNPOST"
  | "MEDICAL_BOUNDARY"
  | "SENSITIVE_DATA"
  | "AUTH_REQUIRED"
  | "UNKNOWN_OR_STALE"
  | "SERVICE_UNAVAILABLE";

export type TurnStatus =
  | "ANSWERED"
  | "SAFE_REDIRECT"
  | "HANDOFF_OFFERED"
  | "UNANSWERED"
  | "CLARIFY";

export interface AnswerBlock {
  type: string;
  text: string;
}

export interface ArticleRef {
  id: string;
  version: string;
  title?: string;
  last_reviewed?: string;
}

export interface ActionLink {
  cta_id?: string;
  /** Present only on CLARIFY responses: choosing it sends this intent. */
  intent_id?: string;
  label: string;
  /** Site-relative path (preferred) or absolute approved URL. */
  url?: string;
}

export interface CareikoResponse {
  response_id: string;
  correlation_id: string;
  intent: string;
  status: TurnStatus;
  safety_state: SafetyState;
  answer_blocks: AnswerBlock[];
  article_refs: ArticleRef[];
  action_links: ActionLink[];
  content_release_id: string;
}

export interface Starter {
  intent_id: string;
  label: string;
}

export interface CareikoConfig {
  assistant_name: string;
  subtitle: string;
  scope_notice: string;
  privacy_nudge: string;
  locales: string[];
  starters: Starter[];
  notice_links: { privacy: string; help: string };
  content_release_id: string;
  knowledge_release: string;
}

export type CareikoEventName =
  | "careiko_answer_rendered"
  | "careiko_handoff_clicked"
  | "careiko_safety_notice"
  | "careiko_failure";

export interface CareikoEvent {
  event_name: CareikoEventName;
  intent_id?: string;
  safety_state_enum?: string;
  ui_state?: string;
  content_release_id?: string;
  correlation_id?: string;
  locale?: string;
  client_version?: string;
}
