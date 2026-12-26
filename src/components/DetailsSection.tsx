import React from 'react';
import { PRODUCT_IMAGES, PRODUCT_SPECS } from '../data/product';

interface DetailsSectionProps {
  onOpenLightbox: (index: number) => void;
}

export const DetailsSection: React.FC<DetailsSectionProps> = ({
  onOpenLightbox,
}) => {
  const topDownIdx = PRODUCT_IMAGES.findIndex((img) => img.id === 'top-down');
  const rearIdx = PRODUCT_IMAGES.findIndex((img) => img.id === 'rear-three-quarter');
  const topDownImg = PRODUCT_IMAGES[topDownIdx];
  const rearImg = PRODUCT_IMAGES[rearIdx];

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="border-b border-[#DCD6CA] bg-[#EFECE5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Specification List */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#585B54]">
              Construction
            </p>
            <h2
              id="details-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#1F2421]"
            >
              Product Details
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-[#585B54]">
              A straightforward breakdown of the materials and finish across the Everyday Runner.
            </p>

            <dl className="mt-8 divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
              {PRODUCT_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-3 gap-4 py-4 text-[14px]"
                >
                  <dt className="font-medium text-[#585B54]">{spec.label}</dt>
                  <dd className="col-span-2 text-[#1F2421]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Two-Photo Angle Study */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <figure className="flex flex-col">
              <button
                type="button"
                onClick={() => onOpenLightbox(topDownIdx)}
                aria-label="Enlarge top-down overhead photograph"
                className="group overflow-hidden border border-[#DCD6CA] bg-[#F8F6F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={topDownImg.src}
                    alt={topDownImg.alt}
                    width={topDownImg.width}
                    height={topDownImg.height}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              <figcaption className="mt-3 text-[13px] text-[#585B54]">
                <span className="font-medium text-[#1F2421]">Overhead view</span>
                <span className="mx-1.5 text-[#B8B1A4]" aria-hidden="true">
                  ·
                </span>
                Cream flat laces &amp; woven tongue mark
              </figcaption>
            </figure>

            <figure className="flex flex-col">
              <button
                type="button"
                onClick={() => onOpenLightbox(rearIdx)}
                aria-label="Enlarge rear three-quarter photograph"
                className="group overflow-hidden border border-[#DCD6CA] bg-[#F8F6F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={rearImg.src}
                    alt={rearImg.alt}
                    width={rearImg.width}
                    height={rearImg.height}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              <figcaption className="mt-3 text-[13px] text-[#585B54]">
                <span className="font-medium text-[#1F2421]">Heel construction</span>
                <span className="mx-1.5 text-[#B8B1A4]" aria-hidden="true">
                  ·
                </span>
                Forest-green tab &amp; charcoal panel
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
