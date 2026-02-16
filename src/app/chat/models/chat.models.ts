/**
 * Chat block types – union of all block payloads for server-driven UI.
 * Each block has a unique `type` and corresponding payload.
 */
export type ChatBlock =
  | BotTextBlock
  | UserTextBlock
  | QuickRepliesBlock
  | ContactDetailsCardBlock
  | ErrorCardBlock
  | EligibilityCardBlock
  | UploadCardBlock
  | DividerBlock;

export interface BotTextBlock {
  type: 'botText';
  id?: string;
  text: string;
  title?: string;
}

export interface UserTextBlock {
  type: 'userText';
  id?: string;
  text: string;
  /** Set when this message is the user's choice from a quick-reply (option id). */
  choiceId?: string;
}

export interface QuickRepliesBlock {
  type: 'quickReplies';
  id?: string;
  text?: string;
  options: QuickReplyOption[];
  stacked?: boolean;
}

export interface QuickReplyOption {
  id: string;
  label: string;
  /** Optional sub-label (e.g. "Wife Age: 44" for ward selection) */
  subtitle?: string;
}

export interface ContactDetailsCardBlock {
  type: 'contactDetailsCard';
  id?: string;
  title: string;
  fields: ContactField[];
}

export interface ContactField {
  label: string;
  value: string;
}

export interface ErrorCardBlock {
  type: 'errorCard';
  id?: string;
  text: string;
  actionLabel: string;
  actionId: string;
}

export interface EligibilityCardBlock {
  type: 'eligibilityCard';
  id?: string;
  title: string;
  subtitle: string;
  subtitleSuccess?: boolean;
  items: EligibilityItem[];
  ctaLabel: string;
  ctaId?: string;
}

export interface EligibilityItem {
  id?: string;
  label: string;
  ok: boolean;
}

export interface UploadCardBlock {
  type: 'uploadCard';
  id?: string;
  fileName: string;
  fileSize: string;
  progress: number; // 0–100
}

export interface DividerBlock {
  type: 'divider';
  id?: string;
}

// ---------------------------------------------------------------------------
// Message: rendered instance (one or more blocks, same role, one row/bubble)
// ---------------------------------------------------------------------------
export interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  blocks: ChatBlock[];
}

// ---------------------------------------------------------------------------
// Events from user (composer / quick reply / action)
// ---------------------------------------------------------------------------
export type ChatEvent =
  | { type: 'USER_TEXT'; payload: { text: string; key?: string } }
  | { type: 'USER_CHOICE'; payload: { choiceId: string } }
  | { type: 'USER_ACTION'; payload: { actionId: string } }
  | { type: 'USER_UPLOAD'; payload?: Record<string, unknown> };

// ---------------------------------------------------------------------------
// Flow spec (JSON-driven)
// ---------------------------------------------------------------------------
export interface FlowSpec {
  flowId: string;
  startStepId: string;
  steps: Record<string, StepSpec>;
}

export interface StepSpec {
  blocks: ChatBlock[];
  expects: StepExpects;
  transition: 'local' | 'api';
  next?: Record<string, string>; // choiceId/actionId -> nextStepId
}

export interface StepExpects {
  type: 'text' | 'choice' | 'upload' | 'none';
  key?: string;
}

// ---------------------------------------------------------------------------
// API response shape (for server-driven next step)
// ---------------------------------------------------------------------------
export interface ApiNextResponse {
  nextStepId: string | null;
  blocks: ChatBlock[];
  expects: StepExpects;
}

export interface ChatState {
  messages: ChatMessage[];
  currentStepId: string | null;
  expects: StepExpects;
  context: Record<string, unknown>;
  pending: boolean;
}
