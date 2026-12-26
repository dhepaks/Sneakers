import React from 'react';
import { Compass, Layers, MinusSquare } from 'lucide-react';
import { PRODUCT_HIGHLIGHTS, HighlightItem } from '../data/product';

const renderIcon = (name: HighlightItem['iconName']) => {
  switch (name) {
    case 'compass':
      return <Compass className="h-5 w-5 text-[#1E4631]" strokeWidth={1.5} />;
    case 'layers':
      return <Layers className="h-5 w-5 text-[#1E4631]" strokeWidth={1.5} />;
    case 'minus-square':
      return <MinusSquare className="h-5 w-5 text-[#1E4631]" strokeWidth={1.5} />;
  }
};

export const HighlightsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="highlights-heading"
      className="border-b border-[#DCD6CA] bg-[#EFECE5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#585B54]">
              Designed for daily wear
            </p>
            <h2
              id="highlights-heading"
              className="mt-1.5 font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#1F2421]"
            >
              Built around the essentials.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[14px] leading-[1.6] text-[#585B54]">
            No excess overlays or loud branding—just balanced proportions, honest textures, and a neutral palette.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA] md:grid-cols-3 md:divide-x md:divide-y-0">
          {PRODUCT_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center border border-[#DCD6CA] bg-[#F7F5F0]">
                  {renderIcon(item.iconName)}
                </div>
                <span className="tabular-nums text-[12px] font-medium text-[#757268]">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.01em] text-[#1F2421]">
                {item.title}
              </h3>
              <p className="mt-2.5 max-w-[38ch] text-[15px] leading-[1.6] text-[#585B54]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
