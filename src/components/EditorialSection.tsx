import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_IMAGES } from '../data/product';

interface EditorialSectionProps {
  onOpenLightbox: (index: number) => void;
  onScrollToShop: () => void;
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({
  onOpenLightbox,
  onScrollToShop,
}) => {
  const lifestyleIndex = PRODUCT_IMAGES.findIndex((i) => i.id === 'lifestyle-sidewalk');
  const materialIndex = PRODUCT_IMAGES.findIndex((i) => i.id === 'material-detail');

  const lifestyleImg = PRODUCT_IMAGES[lifestyleIndex];
  const materialImg = PRODUCT_IMAGES[materialIndex];

  return (
    <section
      id="our-story"
      aria-labelledby="editorial-heading"
      className="border-b border-[#DCD6CA] bg-[#F7F5F0]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#1E4631]">
                Everyday Perspective
              </p>
              <h2
                id="editorial-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1F2421]"
              >
                Made for Wherever the Day Takes You.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-[#454842]">
                From morning coffee runs to evening city walks, find your everyday rhythm with NORTHLINE.
              </p>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[#585B54]">
                Pairing cream breathable mesh with warm beige suede and a quiet forest-green heel tab, the Everyday Runner settles naturally into whatever you are wearing—without needing to be the loudest thing in the room.
              </p>

              <button
                type="button"
                onClick={onScrollToShop}
                className="mt-7 inline-flex items-center gap-2 border-b border-[#1F2421] pb-1 text-[14px] font-medium text-[#1F2421] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
              >
                <span>Select Your Size</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Secondary Material Vignette */}
            <div className="mt-10 hidden items-center gap-5 border-t border-[#DCD6CA] pt-7 sm:flex">
              <button
                type="button"
                onClick={() => onOpenLightbox(materialIndex)}
                aria-label="Enlarge material close-up photograph"
                className="h-24 w-32 shrink-0 overflow-hidden border border-[#DCD6CA] bg-[#EFECE5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E4631]"
              >
                <img
                  src={materialImg.src}
                  alt={materialImg.alt}
                  width={materialImg.width}
                  height={materialImg.height}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
              <div>
                <p className="text-[12px] font-medium text-[#585B54]">
                  Close-Up Detail
                </p>
                <p className="mt-1 text-[14px] leading-[1.5] text-[#1F2421]">
                  Open-weave cream mesh contrasted against stitched beige and forest-green suede overlays.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(materialIndex)}
                  className="mt-1.5 text-[12px] font-medium text-[#1E4631] underline underline-offset-4 hover:text-[#153423]"
                >
                  Inspect texture
                </button>
              </div>
            </div>
          </div>

          {/* Large Lifestyle Photograph */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onOpenLightbox(lifestyleIndex)}
              aria-label="Enlarge lifestyle photograph on city sidewalk"
              className="group block h-full w-full overflow-hidden border border-[#DCD6CA] bg-[#EFECE5] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden lg:h-full lg:min-h-[460px]">
                <img
                  src={lifestyleImg.src}
                  alt={lifestyleImg.alt}
                  width={lifestyleImg.width}
                  height={lifestyleImg.height}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <p className="mt-2.5 text-[12px] text-[#585B54]">
              NORTHLINE Everyday Runner · Cream / Forest Green / Gum
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
