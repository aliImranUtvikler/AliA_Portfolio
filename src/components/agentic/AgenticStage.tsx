import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Radio } from 'lucide-react';
import { A2UiSurface, IntentChip } from '../../agentic/protocol';
import {
  STARTER_INTENT_CHIPS,
  hasPresetIntent,
  runInstantIntent,
  runAgenticQuery,
} from '../../agentic/intentEngine';
import { A2UiSurfaceRenderer } from './CatalogComponents';

export interface AgenticStageController {
  query: string;
  setQuery: (q: string) => void;
  activeChipId: string | null;
  surface: A2UiSurface | null;
  isStreaming: boolean;
  responsePanelRef: React.RefObject<HTMLDivElement>;
  handleInstantChip: (chip: IntentChip) => void;
  handleFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  handleFollowUpChip: (chip: IntentChip) => void;
  handleReset: () => void;
}

export function useAgenticStage(): AgenticStageController {
  const [query, setQuery] = useState('');
  const [activeChipId, setActiveChipId] = useState<string | null>(null);
  const [surface, setSurface] = useState<A2UiSurface | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const requestCounterRef = useRef(0);
  const responsePanelRef = useRef<HTMLDivElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);

  const clearPendingScroll = useCallback(() => {
    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = null;
    }
    if (scrollTimeoutRef.current !== null) {
      window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingScroll, [clearPendingScroll]);

  const scrollToResponsePanel = useCallback(() => {
    clearPendingScroll();
    scrollFrameRef.current = requestAnimationFrame(() => {
      scrollTimeoutRef.current = window.setTimeout(() => {
        responsePanelRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 60);
    });
  }, [clearPendingScroll]);

  const handleInstantChip = useCallback(
    (chip: IntentChip) => {
      requestCounterRef.current += 1;
      const result = runInstantIntent(chip.id);
      setActiveChipId(chip.id);
      setQuery(chip.query);
      setIsStreaming(false);
      setSurface(result.surface);
      scrollToResponsePanel();
    },
    [scrollToResponsePanel]
  );

  const handleAgenticQuery = useCallback(
    async (rawQuery: string, chipId?: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) return;

      const requestId = ++requestCounterRef.current;
      setActiveChipId(chipId ?? null);
      setIsStreaming(true);
      scrollToResponsePanel();

      try {
        const result = await runAgenticQuery(trimmed);
        if (requestCounterRef.current !== requestId) return;
        setSurface(result.surface);
      } finally {
        if (requestCounterRef.current === requestId) {
          setIsStreaming(false);
        }
      }
    },
    [scrollToResponsePanel]
  );

  const handleFormSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void handleAgenticQuery(query);
    },
    [handleAgenticQuery, query]
  );

  const handleFollowUpChip = useCallback(
    (chip: IntentChip) => {
      if (hasPresetIntent(chip.id)) {
        handleInstantChip(chip);
      } else {
        setQuery(chip.query);
        void handleAgenticQuery(chip.query, chip.id);
      }
    },
    [handleAgenticQuery, handleInstantChip]
  );

  const handleReset = useCallback(() => {
    clearPendingScroll();
    requestCounterRef.current += 1;
    setQuery('');
    setActiveChipId(null);
    setSurface(null);
    setIsStreaming(false);
  }, [clearPendingScroll]);

  return {
    query,
    setQuery,
    activeChipId,
    surface,
    isStreaming,
    responsePanelRef,
    handleInstantChip,
    handleFormSubmit,
    handleFollowUpChip,
    handleReset,
  };
}

export const AgenticHeroControls: React.FC<{ controller: AgenticStageController }> = ({
  controller,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    const minHeight = window.innerWidth < 640 ? 68 : 84;
    el.style.height = 'auto';
    el.style.height = `${Math.max(minHeight, Math.min(el.scrollHeight, 208))}px`;
  }, [controller.query]);

  return (
    <div>
      <form
        onSubmit={controller.handleFormSubmit}
        className="bg-[#FFFDF9] border border-[#D4CBB9] focus-within:border-[#4E6E58] rounded-3xl p-3.5 sm:p-5 shadow-soft-card transition-colors"
      >
        <label htmlFor="agentic-query-input" className="sr-only">
          Hva selger dere, eller hva lurer du på?
        </label>
        <textarea
          id="agentic-query-input"
          ref={textareaRef}
          rows={2}
          maxLength={280}
          value={controller.query}
          onChange={(e) => controller.setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              if (controller.query.trim() && !controller.isStreaming) {
                e.currentTarget.form?.requestSubmit();
              }
            }
          }}
          placeholder="Hva selger dere? F.eks. «Vi selger hudpleie med mobilbilder»"
          className="w-full min-h-[68px] sm:min-h-[84px] max-h-52 resize-none bg-transparent text-sm sm:text-[15px] text-[#26221E] placeholder:text-[#7D7368] leading-relaxed focus:outline-none"
        />
        <div className="mt-2.5 pt-2.5 border-t border-[#E6DFD3] flex items-center justify-between gap-3">
          {controller.query.trim().length > 0 ? (
            <button
              type="button"
              onClick={() => controller.setQuery('')}
              className="text-xs font-medium text-[#665D53] hover:text-[#26221E] py-1.5 px-2 -ml-2 rounded-lg transition-colors"
            >
              Tøm tekst
            </button>
          ) : (
            <span className="text-xs text-[#665D53]">
              Skriv fritt eller velg et eksempel under
            </span>
          )}
          <button
            type="submit"
            disabled={!controller.query.trim() || controller.isStreaming}
            className="rounded-full bg-[#4E6E58] hover:bg-[#3F5B48] disabled:opacity-55 text-[#FFFDF9] px-5 py-2.5 text-xs sm:text-sm font-semibold min-h-[40px] shrink-0 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Vis eksempel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      <div
        className="mt-3 flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Hurtigvalg"
      >
        {STARTER_INTENT_CHIPS.map((chip) => {
          const isActive = controller.activeChipId === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => controller.handleInstantChip(chip)}
              className={`rounded-full px-3.5 py-2 text-xs sm:text-sm min-h-[38px] transition-colors ${
                isActive
                  ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] font-semibold'
                  : 'bg-[#F2EDE4] text-[#26221E] hover:bg-[#EAE3D7] border border-[#E6DFD3] font-medium'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-[11px] text-[#665D53]">
        Ingen samtalehistorikk lagres · Ikke skriv inn sensitive personopplysninger.
      </p>
    </div>
  );
};

export interface AgenticResponsePanelProps {
  controller: AgenticStageController;
  onOpenProjectById: (projectId: string) => void;
  onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
}

export const AgenticResponsePanel: React.FC<AgenticResponsePanelProps> = ({
  controller,
  onOpenProjectById,
  onSelectPilot,
}) => {
  const { isStreaming, surface, responsePanelRef, handleReset, handleFollowUpChip } =
    controller;

  if (!isStreaming && !surface) {
    return null;
  }

  return (
    <div ref={responsePanelRef} className="mt-8 pt-7 border-t border-[#E6DFD3]">
      <AnimatePresence mode="wait">
        {isStreaming ? (
          <motion.div
            key="agentic-skeleton"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F9ECE7] text-[#8F3F29] border border-[#E8CEC5] px-3.5 py-1.5 text-xs font-semibold">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Setter sammen eksempel…</span>
              </span>
            </div>

            <div className="space-y-4 animate-pulse">
              <div className="h-7 w-2/3 rounded-xl bg-[#F2EDE4]" />
              <div className="h-52 w-full rounded-2xl bg-[#F2EDE4]" />
              <div className="h-32 w-full rounded-2xl bg-[#F2EDE4]" />
            </div>
          </motion.div>
        ) : surface ? (
          <motion.div
            key={surface.surfaceId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <p className="font-serif text-xl sm:text-2xl text-[#26221E] leading-snug max-w-2xl">
                {surface.framingText}
              </p>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Lukk eksempel"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#5C544B] px-3.5 py-2 text-xs font-semibold min-h-[40px] shrink-0 self-start transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Lukk</span>
              </button>
            </div>

            <A2UiSurfaceRenderer
              surface={surface}
              onOpenProject={onOpenProjectById}
              onSelectPilot={onSelectPilot}
            />

            {surface.followUpChips.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#665D53] mr-1">
                  Utforsk videre:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {surface.followUpChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleFollowUpChip(chip)}
                      className="rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#26221E] px-3.5 py-2 text-xs sm:text-sm font-medium min-h-[40px] transition-colors"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export interface AgenticStageProps {
  onOpenProjectById: (projectId: string) => void;
  onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
}

export const AgenticStage: React.FC<AgenticStageProps> = ({
  onOpenProjectById,
  onSelectPilot,
}) => {
  const controller = useAgenticStage();

  return (
    <section id="agentic-stage" aria-label="Interaktiv portefølje" className="py-6 sm:py-10">
      <AgenticHeroControls controller={controller} />
      <AgenticResponsePanel
        controller={controller}
        onOpenProjectById={onOpenProjectById}
        onSelectPilot={onSelectPilot}
      />
    </section>
  );
};
