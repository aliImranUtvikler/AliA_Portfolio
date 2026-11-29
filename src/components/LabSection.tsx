import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { LAB_PROJECTS } from '../data/siteData';
import { SectionHeader } from './BlueprintHelpers';

export const LabSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const initialLimit = 4;
  const hasMore = LAB_PROJECTS.length > initialLimit;
  const visibleProjects = showAll ? LAB_PROJECTS : LAB_PROJECTS.slice(0, initialLimit);

  return (
    <section id="lab" className="scroll-mt-20 py-10 sm:py-14">
      <SectionHeader
        eyebrow="LAB & EKSPERIMENTER"
        title="Levende demoer & småapper"
        subtitle="Sideprosjekter, verktøy og interaktive eksperimenter du kan teste rett i nettleseren."
      />

      <div className="bg-transparent border-t border-[#E6DFD3] sm:bg-[#FFFDF9] sm:border sm:border-[#E6DFD3] sm:rounded-3xl sm:px-6 sm:py-1 sm:shadow-soft-card divide-y divide-[#E6DFD3]">
        {visibleProjects.map((item) => (
          <a
            key={item.id}
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 sm:py-5 min-h-[64px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 group"
          >
            <div className="min-w-0 sm:flex-1">
              <div className="font-serif text-lg sm:text-xl font-medium text-[#26221E] group-hover:text-[#4E6E58] transition-colors">
                {item.title}
              </div>
              <p className="text-sm text-[#5C544B] mt-0.5 leading-relaxed">
                {item.oneLiner}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              <span className="bg-[#F2EDE4] text-[#665D53] rounded-full px-2.5 py-1 text-xs font-medium">
                {item.category}
              </span>
              <span className="text-xs text-[#665D53] tabular-nums px-1">
                {item.year}
              </span>
              <span className="bg-[#EBF1EC] group-hover:bg-[#4E6E58] text-[#36513F] group-hover:text-[#FFFDF9] border border-[#C9DEC9] group-hover:border-[#4E6E58] rounded-full px-3.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1 transition-colors">
                <span>Prøv live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {hasMore && (
        <div className="mt-4 flex justify-center sm:justify-start">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#26221E] px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] transition-colors"
          >
            <span>
              {showAll
                ? 'Vis færre eksperimenter'
                : `Vis alle eksperimenter (${LAB_PROJECTS.length})`}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#5C544B] transition-transform ${
                showAll ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      )}
    </section>
  );
};
