export type AgUiEventType =
  | 'RUN_STARTED'
  | 'TOOL_CALL_START'
  | 'TOOL_CALL_ARGS'
  | 'TOOL_CALL_END'
  | 'TOOL_CALL_RESULT'
  | 'TEXT_MESSAGE_CONTENT'
  | 'STATE_SNAPSHOT'
  | 'RUN_FINISHED';

export interface AgUiEvent {
  type: AgUiEventType;
  timestamp: number;
  detail: string;
  payload?: unknown;
}

export interface IntentChip {
  id: string;
  label: string;
  query: string;
}

export interface BeforeAfterMediaProps {
  projectId: string;
  company: string;
  title: string;
  impactBadge: string;
  beforeLabel: string;
  beforeImage: string;
  beforeCaption: string;
  afterLabel: string;
  afterVideoUrl?: string;
  afterImage: string;
  afterCaption: string;
  metrics: { label: string; value: string }[];
}

export interface TailoredBlueprintProps {
  industryLabel: string;
  goalSummary: string;
  estimatedTurnaround: string;
  steps: { step: string; title: string; detail: string; toolBadge: string }[];
}

export interface ROICalculatorProps {
  defaultMonthlyVideos: number;
  industryHint: string;
}

export interface FaqTrustProps {
  faqIds: string[];
  highlightBadge: string;
}

export interface SmartPilotProps {
  recommendedService: string;
  pilotTitle: string;
  prefilledSummary: string;
  priceNote: string;
}

export type A2UiComponentNode =
  | { id: string; component: 'BeforeAfterMediaCard'; props: BeforeAfterMediaProps }
  | { id: string; component: 'TailoredBlueprintCard'; props: TailoredBlueprintProps }
  | { id: string; component: 'ROICalculatorCard'; props: ROICalculatorProps }
  | { id: string; component: 'FaqTrustCard'; props: FaqTrustProps }
  | { id: string; component: 'SmartPilotCard'; props: SmartPilotProps };

export interface A2UiSurface {
  version: 'v1.0';
  surfaceId: string;
  catalogId: 'aiali-nordic-catalog-v1';
  query: string;
  framingText: string;
  isInstantCached: boolean;
  components: A2UiComponentNode[];
  followUpChips: IntentChip[];
}
