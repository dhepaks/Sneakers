import React from 'react';
import { Star } from 'lucide-react';
import { PRODUCT, SAMPLE_REVIEWS } from '../data/product';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-[#DCD6CA] bg-[#F7F5F0]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DCD6CA] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#585B54]">
              Fictional demonstration content
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#1F2421]"
            >
              Sample Customer Impressions
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="tabular-nums font-[family-name:var(--font-display)] text-[36px] font-medium leading-none text-[#1F2421]">
              {PRODUCT.rating.toFixed(1)}
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-0.5 text-[#1E4631]" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-current"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-[12px] text-[#585B54]">
                Illustrative demo rating ({SAMPLE_REVIEWS.length} sample entries)
              </span>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border border-[#DCD6CA] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-0.5 text-[#1E4631]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating ? 'fill-current' : 'text-[#DCD6CA]'
                        }`}
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium tracking-[0.06em] text-[#757268]">
                    {review.dateLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-[16px] font-semibold leading-[1.35] text-[#1F2421]">
                  {review.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#454842]">
                  {review.body}
                </p>
              </div>

              <div className="mt-6 border-t border-[#EFECE5] pt-4 text-[12px] text-[#585B54]">
                <p className="font-semibold text-[#1F2421]">
                  {review.author}
                  <span className="mx-1.5 font-normal text-[#B8B1A4]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-normal text-[#585B54]">
                    {review.location}
                  </span>
                </p>
                <p className="mt-0.5">
                  {review.sizePurchased}
                  <span className="mx-1.5 text-[#B8B1A4]" aria-hidden="true">
                    ·
                  </span>
                  Fit: {review.fitLabel}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[12px] text-[#585B54]">
          Note: The rating and entries above are fictional sample content created to demonstrate storefront layout. They are not verified customer testimonials.
        </p>
      </div>
    </section>
  );
};
