import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `accordion-panel-${idx}`;
        const buttonId = `accordion-btn-${idx}`;
        return (
          <div key={item.question} className="py-5 sm:py-6">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-start justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[11px] uppercase tracking-editorial text-terracotta font-medium">
                  0{idx + 1}
                </span>
                <span className="font-serif text-2xl sm:text-[26px] text-charcoal group-hover:text-olive transition-colors leading-snug">
                  {item.question}
                </span>
              </div>
              <span className="mt-1.5 shrink-0 w-7 h-7 border border-stone flex items-center justify-center text-charcoal group-hover:border-olive group-hover:text-olive transition-colors">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-editorial ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pl-8 sm:pl-10 pr-4 text-[15px] sm:text-base text-muted leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
