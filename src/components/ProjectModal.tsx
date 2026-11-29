import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { ProjectCase } from '../data/siteData';

export const ProjectModal: React.FC<{
  project: ProjectCase | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const [tiktokLoaded, setTiktokLoaded] = useState(false);
  const [processOpen, setProcessOpen] = useState(true);

  useEffect(() => {
    setTiktokLoaded(false);
    setProcessOpen(true);
  }, [project?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const tiktokId = project?.heroVideoUrl?.includes('tiktok.com')
    ? project.heroVideoUrl.split('/').pop()
    : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#26221E]/35 backdrop-blur-sm p-0 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-[#FFFDF9] text-[#26221E] sm:border sm:border-[#E6DFD3] sm:rounded-3xl shadow-floating"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-[#FFFDF9]/95 backdrop-blur border-b border-[#E6DFD3] px-5 py-3.5 sm:px-8">
              <span className="font-serif text-lg font-medium text-[#26221E] truncate">
                {project.title}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 inline-flex items-center gap-1.5 bg-[#F2EDE4] hover:bg-[#EAE3D7] text-[#26221E] rounded-full px-3.5 py-1.5 text-xs font-semibold min-h-[38px] transition-colors"
              >
                <span>Lukk</span>
                <X className="w-4 h-4 text-[#5C544B]" />
              </button>
            </div>

            {/* Video + Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E6DFD3]">
              <div className="lg:col-span-6 bg-[#FAF7F2] flex items-center justify-center p-4 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E6DFD3]">
                {project.heroVideoUrl ? (
                  project.heroVideoUrl.includes('tiktok.com') ? (
                    tiktokLoaded && tiktokId ? (
                      <iframe
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        src={`https://www.tiktok.com/embed/v2/${tiktokId}`}
                        className="w-full h-[520px] sm:h-[600px] border-0 rounded-2xl bg-[#FFFDF9]"
                        allowFullScreen
                        title={project.title}
                      />
                    ) : (
                      <div className="w-full max-w-md rounded-2xl border border-[#E6DFD3] bg-[#FFFDF9] overflow-hidden shadow-soft-card">
                        <div className="relative aspect-[4/3] bg-[#F2EDE4] overflow-hidden">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 sm:p-6 space-y-4">
                          <p className="text-sm text-[#5C544B] leading-relaxed">
                            Videoen spilles av fra TikTok. Ingen sporing lastes før du trykker spill av.
                          </p>
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setTiktokLoaded(true)}
                              className="inline-flex items-center gap-2 bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] rounded-full px-5 py-2.5 text-sm font-semibold transition-colors min-h-[42px]"
                            >
                              <Play className="w-4 h-4 fill-current" />
                              <span>Spill av TikTok-video</span>
                            </button>
                            <a
                              href={project.heroVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-[#5C544B] hover:text-[#26221E] underline underline-offset-4 py-2"
                            >
                              Åpne i TikTok ↗
                            </a>
                          </div>
                        </div>
                      </div>
                    )
                  ) : (
                    <video
                      src={project.heroVideoUrl}
                      poster={project.heroVideoPosterUrl || project.coverImage}
                      preload="metadata"
                      controls
                      playsInline
                      className="w-full max-h-[55vh] sm:max-h-[68vh] object-contain rounded-2xl border border-[#E6DFD3] bg-[#F2EDE4]"
                    />
                  )
                ) : (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-[50vh] sm:max-h-[65vh] object-cover rounded-2xl border border-[#E6DFD3]"
                  />
                )}
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] text-xs font-semibold mb-3">
                    {project.impactBadge}
                  </span>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#26221E]">
                    {project.title}
                  </h2>
                  <p className="text-xs text-[#665D53] mt-1">{project.company}</p>

                  <p className="mt-5 text-[#5C544B] leading-relaxed text-sm sm:text-base">
                    {project.pitch}
                  </p>

                  {/* Tools Pills */}
                  <div className="mt-6 pt-5 border-t border-[#E6DFD3]">
                    <div className="text-xs font-medium text-[#665D53] mb-2">Verktøy brukt:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full bg-[#F2EDE4] text-[#5C544B] text-xs font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simple 1-2-3 Steps */}
                <div className="space-y-2.5 pt-4 border-t border-[#E6DFD3]">
                  <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#665D53]">
                    Arbeidsflyt i 3 steg:
                  </div>
                  {project.workflowSteps.map((ws) => (
                    <div key={ws.step} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <span className="text-[#4E6E58] font-semibold tabular-nums shrink-0">
                        {ws.step}.
                      </span>
                      <div>
                        <span className="font-semibold text-[#26221E]">{ws.title}: </span>
                        <span className="text-[#5C544B]">{ws.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Behind the scenes ("Slik ble det til") with progressive disclosure */}
            {(project.processGallery || project.processImage) && (
              <div className="p-6 sm:p-10 border-b border-[#E6DFD3] bg-[#FFFDF9]">
                <button
                  type="button"
                  aria-expanded={processOpen}
                  onClick={() => setProcessOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#26221E]">
                    Slik ble det til
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE4] group-hover:bg-[#EAE3D7] text-[#26221E] px-3 py-1.5 text-xs font-semibold transition-colors">
                    <span>{processOpen ? 'Skjul prosess' : 'Vis prosess'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C544B] transition-transform ${
                        processOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {processOpen && (
                  <div className="mt-6">
                    {project.processGallery ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {project.processGallery.map((item, idx) => (
                          <div
                            key={item.step}
                            className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] overflow-hidden flex flex-col justify-between"
                          >
                            <div>
                              <div className="px-4 py-2.5 border-b border-[#E6DFD3] bg-[#FFFDF9] flex items-center justify-between text-xs">
                                <span className="text-[#4E6E58] font-semibold tabular-nums">
                                  Steg {idx + 1}
                                </span>
                                <span className="text-[#26221E] font-medium">{item.label}</span>
                              </div>
                              <div className="aspect-[4/5] bg-[#F2EDE4] overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={item.label}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                            </div>
                            <div className="p-4 text-xs text-[#5C544B] leading-relaxed">
                              {item.caption}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        {project.processImage && (
                          <div className="lg:col-span-7">
                            <img
                              src={project.processImage}
                              alt={`Prosess for ${project.title}`}
                              loading="lazy"
                              decoding="async"
                              className="w-full rounded-2xl border border-[#E6DFD3] object-cover bg-[#F2EDE4]"
                            />
                          </div>
                        )}
                        {project.processDescription && (
                          <div className="lg:col-span-5">
                            <p className="text-[#5C544B] leading-relaxed text-sm sm:text-base">
                              {project.processDescription}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Bottom CTA */}
            <div className="p-6 sm:p-8 bg-[#FAF7F2] border-t border-[#E6DFD3] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="font-serif text-base sm:text-lg font-medium text-[#26221E]">
                Vil dere gjøre noe lignende for deres produkter?
              </div>
              <a
                href="#kontakt"
                onClick={onClose}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#4E6E58] hover:bg-[#3F5B48] text-[#FFFDF9] text-xs sm:text-sm font-semibold px-5 py-3 transition-colors min-h-[42px]"
              >
                <span>Ta kontakt</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
