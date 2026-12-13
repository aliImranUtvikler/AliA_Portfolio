import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { VLOG_EPISODES, VlogEpisode } from '../data/siteData';
import { SectionHeader } from './BlueprintHelpers';

export const VlogSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="vlog" className="scroll-mt-20 bg-[#F2EDE4] border-y border-[#E6DFD3] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader title="Oppskrifter" />

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible">
          {VLOG_EPISODES.map((ep: VlogEpisode) => {
            const isExpanded = expandedId === ep.id;
            return (
              <article
                key={ep.id}
                className="w-[82vw] max-w-[330px] shrink-0 snap-start sm:w-auto sm:max-w-none p-3.5 sm:p-4 bg-[#FFFDF9] border border-[#E6DFD3] rounded-3xl shadow-soft-card flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#F2EDE4]">
                    <img
                      src={ep.thumbnail}
                      alt={ep.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center bg-[#FFFDF9]/90 text-[#26221E] border border-[#E6DFD3] rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums">
                        {ep.duration}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 rounded-full bg-[#FFFDF9]/90 border border-[#E6DFD3] text-[#26221E] flex items-center justify-center"
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-medium text-[#26221E] leading-snug mt-4">
                    {ep.title}
                  </h3>
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : ep.id)}
                    className="w-full flex items-center justify-between bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#26221E] rounded-xl px-3.5 py-2.5 text-xs font-semibold mt-4 transition-colors min-h-[40px]"
                  >
                    <span>{isExpanded ? 'Skjul oppskrift' : 'Se 3-stegs oppskrift'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C544B] transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] p-3.5 space-y-2">
                          {ep.recipeSteps.map((step, idx) => (
                            <div key={idx} className="text-xs text-[#26221E] leading-relaxed flex items-start gap-2.5">
                              <span className="font-semibold text-[#4E6E58] tabular-nums shrink-0">
                                0{idx + 1}.
                              </span>
                              <span className="text-[#5C544B]">{step}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
