import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/product';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#EFECE5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#585B54]">
              Help &amp; Care
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#1F2421]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.6] text-[#585B54]">
              Sizing guidance, suede care, and placeholder store policies you can easily customize before launch.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#1E4631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E4631]"
                    >
                      <span className="text-[16px] font-medium text-[#1F2421]">
                        {item.question}
                      </span>
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center text-[#1F2421]"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="max-w-[65ch] pb-6 pr-8 text-[15px] leading-[1.65] text-[#454842]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
