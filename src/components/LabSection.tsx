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
    <section id="lab" className="scroll-mt-20 bg-[#F2EDE4] border-y border-[#E6DFD3] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader title="Lab" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleProjects.map((item) => (
            <a
              key={item.id}
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFFDF9] border border-[#E6DFD3] hover:border-[#D4CBB9] rounded-2xl p-4 sm:p-5 shadow-soft-card flex flex-col justify-between transition-colors group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#26221E] group-hover:text-[#4E6E58] transition-colors">
                    {item.title}
                  </h3>
                  <span className="shrink-0 bg-[#EBF1EC] group-hover:bg-[#4E6E58] text-[#36513F] group-hover:text-[#FFFDF9] border border-[#C9DEC9] group-hover:border-[#4E6E58] rounded-full px-3 py-1 text-xs font-semibold inline-flex items-center gap-1 transition-colors">
                    <span>Prøv live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-sm text-[#5C544B] mt-2 line-clamp-2 leading-relaxed">
                  {item.oneLiner}
                </p>
              </div>

              <div className="text-xs text-[#665D53] mt-3 tabular-nums">
                {item.category} · {item.year}
              </div>
            </a>
          ))}
        </div>

        {hasMore && (
          <div className="mt-5 flex justify-center sm:justify-start">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] hover:bg-[#EAE3D7] border border-[#E6DFD3] text-[#26221E] px-4 py-2 text-xs sm:text-sm font-semibold min-h-[38px] transition-colors"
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
      </div>
    </section>
  );
};
