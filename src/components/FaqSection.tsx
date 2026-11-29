import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { SectionHeader } from './BlueprintHelpers';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="scroll-mt-20 py-10 sm:py-14">
      <SectionHeader
        eyebrow="OFTE STILTE SPØRSMÅL"
        title="Svar før dere tar kontakt"
        subtitle="Vanlige spørsmål om produkt-troskap, leveringstid, workshops og rettigheter."
      />

      <div className="bg-transparent border-t border-[#E6DFD3] sm:bg-[#FFFDF9] sm:border sm:border-[#E6DFD3] sm:rounded-3xl sm:px-6 sm:py-1 sm:shadow-soft-card divide-y divide-[#E6DFD3]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 min-h-[56px] group"
              >
                <span className="font-serif text-base sm:text-lg font-medium text-[#26221E] group-hover:text-[#4E6E58] transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[#4E6E58] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="pb-5 pr-2 sm:pr-8 text-sm sm:text-base text-[#5C544B] leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
