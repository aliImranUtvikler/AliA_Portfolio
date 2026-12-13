import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from './BlueprintHelpers';

const VISUAL_FLOWS = [
  {
    id: 'mobler',
    tab: 'Produktfilm',
    inputTitle: 'Lagerbilde + Pinterest',
    inputDesc: 'Enkle mobilbilder av produktet kombinert med ønsket interiørreferanse.',
    inputSub: 'Råbilder sendt på DM',
    engineTitle: 'Visuell KI-Motor',
    engineDesc: 'Produktlåsing, miljø-integrasjon og filmatisk lys og kamerabevegelse.',
    engineSub: 'Kling · Nano Banana · CapCut',
    outputTitle: 'Ferdig Reklamefilm',
    outputDesc: 'Klart til publisering for nettbutikk, annonser og sosiale medier.',
    saving: '85% raskere levering',
  },
  {
    id: 'instruksjon',
    tab: 'Instruksjonsfilm',
    inputTitle: 'Bruksanvisning / PDF',
    inputDesc: 'Teknisk dokumentasjon og produktbilder gjort om til visuell plan.',
    inputSub: 'Teknisk dokumentasjon',
    engineTitle: 'Syntetisk Produksjon',
    engineDesc: 'Nordisk miljøbygging, steg-for-steg animasjon og naturlig norsk tale.',
    engineSub: 'Visuell KI · Kling · ElevenLabs',
    outputTitle: 'Pedagogisk Demo-Film',
    outputDesc: 'Tydelig kundeopplæring som kan skaleres til flere språk på minutter.',
    saving: '75% lavere kostnad',
  },
  {
    id: 'artist',
    tab: 'Virtuell Brand',
    inputTitle: 'Låst Karakter-Profil',
    inputDesc: 'Faste parametere for ansikt, stil, tone og gjenkjennelig uttrykk.',
    inputSub: 'Fast visuell identitet',
    engineTitle: 'Skalerbar Innholdsmotor',
    engineDesc: 'Konsistent karakter-kontinuitet synkronisert med musikk og klipp.',
    engineSub: 'Prompt-DNA · Kling · Suno',
    outputTitle: '22M+ Organiske Visninger',
    outputDesc: 'Kontinuerlig publisering som bygger følgere og kommersiell rekkevidde.',
    saving: '100% skalerbart',
  },
];

export const InteractivePipeline: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = VISUAL_FLOWS[activeIdx];

  return (
    <section id="pipeline" className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader
          title="Slik jobber vi"
          action={
            <div className="flex flex-wrap items-center gap-1.5">
              {VISUAL_FLOWS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm min-h-[38px] transition-colors ${
                      isActive
                        ? 'bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] font-semibold'
                        : 'bg-[#F2EDE4] text-[#5C544B] hover:bg-[#EAE3D7] border border-transparent font-medium'
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible"
          >
            {/* Steg 1: Input */}
            <div className="w-[80vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none bg-[#FFFDF9] border border-[#E6DFD3] rounded-3xl p-5 sm:p-6 shadow-soft-card flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#4E6E58]">
                  Steg 1 · Input
                </div>
                <h3 className="font-serif text-xl font-medium text-[#26221E] mt-1.5">
                  {current.inputTitle}
                </h3>
                <p className="text-sm text-[#5C544B] mt-2 leading-relaxed">
                  {current.inputDesc}
                </p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center rounded-full bg-[#F2EDE4] text-[#665D53] px-3 py-1 text-xs font-medium">
                  {current.inputSub}
                </span>
              </div>
            </div>

            {/* Steg 2: AI Ali Motor */}
            <div className="w-[80vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none bg-[#FFFDF9] border border-[#C9DEC9] rounded-3xl p-5 sm:p-6 shadow-soft-card flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#4E6E58]">
                  Steg 2 · AI Ali Motor
                </div>
                <h3 className="font-serif text-xl font-medium text-[#26221E] mt-1.5">
                  {current.engineTitle}
                </h3>
                <p className="text-sm text-[#5C544B] mt-2 leading-relaxed">
                  {current.engineDesc}
                </p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center rounded-full bg-[#F2EDE4] text-[#665D53] px-3 py-1 text-xs font-medium">
                  {current.engineSub}
                </span>
              </div>
            </div>

            {/* Steg 3: Resultat */}
            <div className="w-[80vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none bg-[#FFFDF9] border border-[#E6DFD3] rounded-3xl p-5 sm:p-6 shadow-soft-card flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#4E6E58]">
                  Steg 3 · Resultat
                </div>
                <h3 className="font-serif text-xl font-medium text-[#26221E] mt-1.5">
                  {current.outputTitle}
                </h3>
                <p className="text-sm text-[#5C544B] mt-2 leading-relaxed">
                  {current.outputDesc}
                </p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center rounded-full bg-[#EBF1EC] text-[#36513F] border border-[#C9DEC9] px-3 py-1 text-xs font-semibold tabular-nums">
                  {current.saving}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
