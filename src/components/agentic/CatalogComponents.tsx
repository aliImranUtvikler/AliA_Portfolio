import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowDown,
  Minus,
  Plus,
  Sparkles,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  A2UiSurface,
  BeforeAfterMediaProps,
  TailoredBlueprintProps,
  ROICalculatorProps,
  FaqTrustProps,
  SmartPilotProps,
} from '../../agentic/protocol';
import { FAQ_ITEMS } from '../../data/siteData';

export interface CatalogCallbacks {
  onOpenProject: (projectId: string) => void;
  onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
}

const OUTER_CARD_CLASS =
  'bg-transparent border-0 py-5 sm:py-0 sm:bg-[#FFFDF9] sm:border sm:border-[#E6DFD3] sm:rounded-3xl sm:p-6 sm:shadow-soft-card';

export const BeforeAfterMediaCard: React.FC<
  BeforeAfterMediaProps & { onOpenProject: (projectId: string) => void }
> = ({
  projectId,
  company,
  title,
  impactBadge,
  beforeLabel,
  beforeImage,
  beforeCaption,
  afterLabel,
  afterVideoUrl,
  afterImage,
  afterCaption,
  metrics,
  onOpenProject,
}) => {
  const [viewMode, setViewMode] = useState<'after' | 'before' | 'split'>('after');

  useEffect(() => {
    setViewMode('after');
  }, [projectId]);

  const isPlayableVideo = Boolean(afterVideoUrl && !afterVideoUrl.includes('tiktok.com'));

  const renderAfterMedia = () => {
    if (isPlayableVideo && afterVideoUrl) {
      return (
        <video
          key={`${projectId}-video`}
          src={afterVideoUrl}
          poster={afterImage}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      );
    }
    return (
      <img
        src={afterImage}
        alt={`${title} – ${afterLabel}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    );
  };

  return (
    <article className={OUTER_CARD_CLASS}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#665D53]">
              {company}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] px-3 py-0.5 text-xs font-semibold">
              {impactBadge}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E] leading-snug">
            {title}
          </h3>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 shrink-0"
          role="group"
          aria-label="Velg visning før eller etter KI"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'before'}
            onClick={() => setViewMode('before')}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold min-h-[40px] transition-colors ${
              viewMode === 'before'
                ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9]'
                : 'bg-[#F2EDE4] text-[#5C544B] hover:bg-[#EAE3D7] border border-transparent'
            }`}
          >
            {beforeLabel || 'Før: Råbilde'}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'after'}
            onClick={() => setViewMode('after')}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold min-h-[40px] transition-colors ${
              viewMode === 'after'
                ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9]'
                : 'bg-[#F2EDE4] text-[#5C544B] hover:bg-[#EAE3D7] border border-transparent'
            }`}
          >
            {afterLabel || 'Etter: Ferdig KI-film'}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'split'}
            onClick={() => setViewMode('split')}
            className={`hidden sm:inline-flex items-center rounded-full px-3.5 py-2 text-xs font-semibold min-h-[40px] transition-colors ${
              viewMode === 'split'
                ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9]'
                : 'bg-[#F2EDE4] text-[#5C544B] hover:bg-[#EAE3D7] border border-transparent'
            }`}
          >
            Side om side
          </button>
        </div>
      </div>

      {viewMode === 'split' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <figure className="space-y-2">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F2EDE4] border border-[#E6DFD3]">
              <img
                src={beforeImage}
                alt={`${title} – ${beforeLabel}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-[#5C544B] leading-relaxed">
              <span className="font-semibold text-[#26221E]">{beforeLabel}: </span>
              {beforeCaption}
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F2EDE4] border border-[#E6DFD3]">
              {renderAfterMedia()}
            </div>
            <figcaption className="text-xs text-[#5C544B] leading-relaxed">
              <span className="font-semibold text-[#36513F]">{afterLabel}: </span>
              {afterCaption}
            </figcaption>
          </figure>
        </div>
      ) : (
        <figure className="space-y-2.5">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F2EDE4] border border-[#E6DFD3]">
            {viewMode === 'before' ? (
              <img
                src={beforeImage}
                alt={`${title} – ${beforeLabel}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            ) : (
              renderAfterMedia()
            )}
          </div>
          <figcaption className="text-sm text-[#5C544B] leading-relaxed">
            <span className="font-semibold text-[#26221E]">
              {viewMode === 'before' ? beforeLabel : afterLabel}:{' '}
            </span>
            {viewMode === 'before' ? beforeCaption : afterCaption}
          </figcaption>
        </figure>
      )}

      <div className="mt-5 pt-4 border-t border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 flex-1">
          {metrics.map((m) => (
            <div key={m.label}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#665D53]">
                {m.label}
              </dt>
              <dd className="font-serif text-base font-medium text-[#26221E] tabular-nums mt-0.5">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={() => onOpenProject(projectId)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#26221E] px-4 py-2.5 text-sm font-semibold min-h-[40px] shrink-0 transition-colors"
        >
          <span>Åpne hele caset</span>
          <ArrowRight className="w-4 h-4 text-[#4E6E58]" />
        </button>
      </div>
    </article>
  );
};

export const TailoredBlueprintCard: React.FC<TailoredBlueprintProps> = ({
  industryLabel,
  goalSummary,
  estimatedTurnaround,
  steps,
}) => {
  return (
    <article className={OUTER_CARD_CLASS}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] px-3 py-1 text-xs font-semibold">
              {industryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE4] text-[#5C544B] px-3 py-1 text-xs font-medium tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#4E6E58]" />
              {estimatedTurnaround}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E] leading-snug">
            {goalSummary}
          </h3>
        </div>
      </div>

      <div className="divide-y divide-[#E6DFD3] border-y border-[#E6DFD3] sm:border-0 sm:divide-y-0 sm:grid sm:grid-cols-3 sm:gap-4">
        {steps.map((step, index) => {
          const isEngineStep = index === 1;
          return (
            <div
              key={`${step.step}-${step.title}`}
              className={`py-4 sm:p-5 sm:rounded-2xl sm:border flex flex-col justify-between ${
                isEngineStep
                  ? 'bg-transparent sm:bg-[#FAF7F2] sm:border-[#C9DEC9]'
                  : 'bg-transparent sm:bg-[#FAF7F2] sm:border-[#E6DFD3]'
              }`}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#4E6E58] tabular-nums">
                  {step.step}
                </div>
                <h4 className="font-serif text-lg font-medium text-[#26221E] mt-1">
                  {step.title}
                </h4>
                <p className="text-sm text-[#5C544B] mt-1.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
              <div className="mt-3.5">
                <span className="inline-flex items-center rounded-full bg-[#F2EDE4] text-[#665D53] px-3 py-1 text-xs font-medium">
                  {step.toolBadge}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
};

export const ROICalculatorCard: React.FC<
  ROICalculatorProps & {
    onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
  }
> = ({ defaultMonthlyVideos, industryHint, onSelectPilot }) => {
  const clampedDefault = Math.min(15, Math.max(1, defaultMonthlyVideos || 4));
  const [videos, setVideos] = useState<number>(clampedDefault);

  useEffect(() => {
    setVideos(Math.min(15, Math.max(1, defaultMonthlyVideos || 4)));
  }, [defaultMonthlyVideos]);

  const minHours = Math.min(25, videos * 3);
  const maxHours = Math.min(35, videos * 4);

  return (
    <article className={OUTER_CARD_CLASS}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#4E6E58] mb-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Tids- & Effektkalkulator</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E]">
            Hva sparer dere per måned?
          </h3>
        </div>
        <span className="inline-flex items-center self-start rounded-full bg-[#F2EDE4] text-[#5C544B] px-3 py-1 text-xs font-medium">
          {industryHint}
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="roi-video-slider"
            className="text-sm font-medium text-[#26221E]"
          >
            Antall produktfilmer per måned
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Reduser antall filmer"
              onClick={() => setVideos((v) => Math.max(1, v - 1))}
              disabled={videos <= 1}
              className="inline-flex items-center justify-center rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] disabled:opacity-45 text-[#26221E] min-h-[40px] min-w-[40px] transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-serif text-2xl font-medium text-[#26221E] tabular-nums min-w-[3.5rem] text-center">
              {videos} stk
            </span>
            <button
              type="button"
              aria-label="Øk antall filmer"
              onClick={() => setVideos((v) => Math.min(15, v + 1))}
              disabled={videos >= 15}
              className="inline-flex items-center justify-center rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] disabled:opacity-45 text-[#26221E] min-h-[40px] min-w-[40px] transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <input
          id="roi-video-slider"
          type="range"
          min={1}
          max={15}
          step={1}
          value={videos}
          onChange={(e) => setVideos(Number(e.target.value))}
          className="w-full accent-[#4E6E58] cursor-pointer h-2 rounded-lg bg-[#EAE3D7]"
        />

        <div className="divide-y divide-[#E6DFD3] border-y border-[#E6DFD3] sm:border-0 sm:divide-y-0 sm:grid sm:grid-cols-3 sm:gap-4 pt-1">
          <div className="py-3.5 sm:p-4 sm:rounded-2xl sm:bg-[#FAF7F2] sm:border sm:border-[#E6DFD3]">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#665D53]">
              Tradisjonell produksjon
            </div>
            <div className="font-serif text-xl font-medium text-[#5C544B] tabular-nums mt-1">
              3–5 uker
            </div>
            <p className="text-xs text-[#665D53] mt-0.5">
              Opptak, reise, rigg & etterarbeid
            </p>
          </div>

          <div className="py-3.5 sm:p-4 sm:rounded-2xl sm:bg-[#EBF1EC] sm:border sm:border-[#C9DEC9]">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#36513F]">
              Med AI Ali-pipeline
            </div>
            <div className="font-serif text-xl font-medium text-[#26221E] tabular-nums mt-1">
              3–7 dager
            </div>
            <p className="text-xs text-[#36513F] mt-0.5">
              Fra eksisterende mobil-/lagerbilder
            </p>
          </div>

          <div className="py-3.5 sm:p-4 sm:rounded-2xl sm:bg-[#FAF7F2] sm:border sm:border-[#E6DFD3]">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#665D53]">
              Estimert tidsbesparelse
            </div>
            <div className="font-serif text-xl font-medium text-[#26221E] tabular-nums mt-1">
              {minHours}–{maxHours} t/mnd
            </div>
            <p className="text-xs text-[#665D53] mt-0.5">
              For {videos} {videos === 1 ? 'produktfilm' : 'produktfilmer'}/mnd
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() =>
            onSelectPilot(
              'AI-Reklame & Produktfilm',
              `Ønsker pilot for ca. ${videos} produktfilmer/mnd (${industryHint}).`
            )
          }
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] px-5 py-2.5 text-sm font-semibold min-h-[40px] transition-colors"
        >
          <span>Bruk i pilot-forespørsel</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

export const FaqTrustCard: React.FC<FaqTrustProps> = ({
  faqIds,
  highlightBadge,
}) => {
  const matchedItems = faqIds
    .map((id) => FAQ_ITEMS.find((item) => item.id === id))
    .filter((item): item is (typeof FAQ_ITEMS)[number] => Boolean(item));

  const itemsToRender = matchedItems.length > 0 ? matchedItems : FAQ_ITEMS.slice(0, 3);

  return (
    <article className={OUTER_CARD_CLASS}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] px-3 py-1 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {highlightBadge}
        </span>
        <span className="text-xs font-medium text-[#665D53] tabular-nums">
          {itemsToRender.length} relevante svar
        </span>
      </div>

      <div className="divide-y divide-[#E6DFD3] border-t border-[#E6DFD3]">
        {itemsToRender.map((item) => (
          <div key={item.id} className="py-4 first:pt-4 last:pb-1">
            <h4 className="font-serif text-base sm:text-lg font-medium text-[#26221E]">
              {item.question}
            </h4>
            <p className="mt-1.5 text-sm text-[#5C544B] leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
};

export const SmartPilotCard: React.FC<
  SmartPilotProps & {
    onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
  }
> = ({ recommendedService, pilotTitle, prefilledSummary, priceNote, onSelectPilot }) => {
  return (
    <article className={OUTER_CARD_CLASS}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] px-3 py-1 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {recommendedService}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#F2EDE4] text-[#5C544B] px-3 py-1 text-xs font-medium">
              {priceNote}
            </span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E]">
            {pilotTitle}
          </h3>
          <p className="text-sm sm:text-base text-[#5C544B] leading-relaxed">
            {prefilledSummary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectPilot(recommendedService, prefilledSummary)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] px-5 py-3 text-sm font-semibold min-h-[40px] shrink-0 transition-colors"
        >
          <span>Fyll ut og gå til forespørsel</span>
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

export const A2UiSurfaceRenderer: React.FC<{
  surface: A2UiSurface;
  onOpenProject: (projectId: string) => void;
  onSelectPilot: (serviceTitle: string, prefilledNote: string) => void;
}> = ({ surface, onOpenProject, onSelectPilot }) => {
  return (
    <div className="divide-y divide-[#E6DFD3] sm:divide-y-0 sm:space-y-5">
      {surface.components.map((node) => {
        switch (node.component) {
          case 'BeforeAfterMediaCard':
            return (
              <BeforeAfterMediaCard
                key={node.id}
                {...node.props}
                onOpenProject={onOpenProject}
              />
            );
          case 'TailoredBlueprintCard':
            return <TailoredBlueprintCard key={node.id} {...node.props} />;
          case 'ROICalculatorCard':
            return (
              <ROICalculatorCard
                key={node.id}
                {...node.props}
                onSelectPilot={onSelectPilot}
              />
            );
          case 'FaqTrustCard':
            return <FaqTrustCard key={node.id} {...node.props} />;
          case 'SmartPilotCard':
            return (
              <SmartPilotCard
                key={node.id}
                {...node.props}
                onSelectPilot={onSelectPilot}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
};
