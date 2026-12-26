import React, { useState } from 'react';
import { Check, Minus, Plus, RotateCcw, Ruler, Star, Truck } from 'lucide-react';
import {
  COLOR_OPTIONS,
  ColorOption,
  PRODUCT,
  PRODUCT_IMAGES,
  SIZE_OPTIONS,
  formatCurrency,
} from '../data/product';
import { ProductGallery } from './ProductGallery';

interface HeroProductSectionProps {
  selectedImageIndex: number;
  onSelectImageIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
  selectedColorId: string;
  onSelectColorId: (id: string) => void;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  quantity: number;
  onChangeQuantity: (qty: number) => void;
  onAddToBag: () => void;
  onExpressCheckout: () => void;
  onOpenSizeGuide: () => void;
  recentlyAdded: boolean;
  onOpenCart: () => void;
}

export const HeroProductSection: React.FC<HeroProductSectionProps> = ({
  selectedImageIndex,
  onSelectImageIndex,
  onOpenLightbox,
  selectedColorId,
  onSelectColorId,
  selectedSize,
  onSelectSize,
  quantity,
  onChangeQuantity,
  onAddToBag,
  onExpressCheckout,
  onOpenSizeGuide,
  recentlyAdded,
  onOpenCart,
}) => {
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSaved, setWaitlistSaved] = useState(false);

  const selectedColor: ColorOption =
    COLOR_OPTIONS.find((c) => c.id === selectedColorId) ?? COLOR_OPTIONS[0];

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.includes('@')) return;
    setWaitlistSaved(true);
    setWaitlistEmail('');
  };

  return (
    <section id="shop" className="border-b border-[#DCD6CA] bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
        {/* Quiet Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-[12px] text-[#585B54]"
        >
          <span>Shop</span>
          <span aria-hidden="true">/</span>
          <span>{PRODUCT.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#1F2421]">{PRODUCT.name}</span>
        </nav>

        {/* Two-Column Desktop Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Gallery (7 cols) */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <ProductGallery
              images={PRODUCT_IMAGES}
              selectedIndex={selectedImageIndex}
              onSelectIndex={onSelectImageIndex}
              onOpenLightbox={onOpenLightbox}
            />
          </div>

          {/* RIGHT: Purchase Module (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex flex-col">
              {/* Brand & Title */}
              <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1E4631]">
                {PRODUCT.brand}
              </p>
              <h1 className="mt-1.5 font-[family-name:var(--font-display)] text-[clamp(2rem,3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1F2421]">
                {PRODUCT.name}
              </h1>

              {/* Price & Rating Row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD6CA] pb-5">
                <span className="tabular-nums text-[22px] font-semibold text-[#1F2421]">
                  {formatCurrency(PRODUCT.price)}
                </span>

                <a
                  href="#reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('reviews')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group flex items-center gap-2 text-[13px] text-[#585B54] transition-colors hover:text-[#1F2421]"
                >
                  <span
                    className="flex items-center gap-0.5 text-[#1E4631]"
                    aria-hidden="true"
                  >
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </span>
                  <span className="tabular-nums font-semibold text-[#1F2421]">
                    {PRODUCT.rating.toFixed(1)}/5
                  </span>
                  <span className="text-[#8C877C]" aria-hidden="true">
                    ·
                  </span>
                  <span className="underline decoration-[#C5BEB0] underline-offset-4 group-hover:decoration-[#1F2421]">
                    Sample rating
                  </span>
                </a>
              </div>

              {/* Short Description */}
              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.6] text-[#454842]">
                {PRODUCT.shortDescription}
              </p>

              {/* Colour Selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#1F2421]">
                    Colourway:{' '}
                    <span className="font-normal text-[#585B54]">
                      {selectedColor.name}
                    </span>
                  </span>
                  {!selectedColor.available && (
                    <span className="text-[12px] font-medium text-[#585B54]">
                      Coming soon
                    </span>
                  )}
                </div>

                <div
                  role="radiogroup"
                  aria-label="Select colourway"
                  className="mt-2.5 flex flex-wrap gap-2.5"
                >
                  {COLOR_OPTIONS.map((color) => {
                    const isSelected = color.id === selectedColorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          onSelectColorId(color.id);
                          setWaitlistSaved(false);
                        }}
                        className={`flex h-11 items-center gap-2.5 border px-3.5 text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] ${
                          isSelected
                            ? 'border-[#1E4631] bg-white font-medium text-[#1F2421]'
                            : 'border-[#DCD6CA] bg-[#EFECE5]/60 text-[#585B54] hover:border-[#8C877C]'
                        }`}
                      >
                        <span className="flex items-center -space-x-1" aria-hidden="true">
                          {color.swatches.map((hex, i) => (
                            <span
                              key={i}
                              style={{ backgroundColor: hex }}
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                            />
                          ))}
                        </span>
                        <span className="whitespace-nowrap">{color.shortName}</span>
                      </button>
                    );
                  })}
                </div>

                {!selectedColor.available && (
                  <div className="mt-3 border border-[#DCD6CA] bg-[#EFECE5] p-3.5 text-[13px] text-[#454842]">
                    <p>
                      Photos shown display our current release,{' '}
                      <strong className="font-medium text-[#1F2421]">
                        Cream / Forest Green / Gum
                      </strong>
                      . {selectedColor.note}
                    </p>
                    {waitlistSaved ? (
                      <p className="mt-2 flex items-center gap-1.5 font-medium text-[#1E4631]">
                        <Check className="h-4 w-4" strokeWidth={2} />
                        Saved for this demo session.
                      </p>
                    ) : (
                      <form
                        onSubmit={handleWaitlistSubmit}
                        className="mt-2.5 flex gap-2"
                      >
                        <input
                          type="email"
                          required
                          value={waitlistEmail}
                          onChange={(e) => setWaitlistEmail(e.target.value)}
                          placeholder="Email for release note"
                          aria-label="Email for Chalk / Charcoal release note"
                          className="h-9 flex-1 border border-[#C5BEB0] bg-white px-3 text-[13px] text-[#1F2421] placeholder:text-[#8C877C] focus:border-[#1E4631] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="h-9 shrink-0 bg-[#1F2421] px-4 text-[12px] font-medium text-[#F7F5F0] transition-colors hover:bg-[#1E4631]"
                        >
                          Notify Me
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* Size Selection */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#1F2421]">
                    Size (US Men&apos;s):{' '}
                    <span className="tabular-nums font-normal text-[#585B54]">
                      {selectedSize}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="flex items-center gap-1.5 text-[13px] text-[#585B54] underline decoration-[#C5BEB0] underline-offset-4 transition-colors hover:text-[#1F2421] hover:decoration-[#1F2421] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
                  >
                    <Ruler className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Select US Men's shoe size"
                  className="mt-2.5 grid grid-cols-7 gap-2"
                >
                  {SIZE_OPTIONS.map((size) => {
                    const isSelected = selectedSize === size.usMens;
                    return (
                      <button
                        key={size.usMens}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onSelectSize(size.usMens)}
                        className={`flex h-11 items-center justify-center border tabular-nums text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] ${
                          isSelected
                            ? 'border-[#1E4631] bg-[#1E4631] text-[#F7F5F0]'
                            : 'border-[#DCD6CA] bg-white text-[#1F2421] hover:border-[#1F2421]'
                        }`}
                      >
                        {size.usMens}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12px] text-[#585B54]">
                  Approx. US Women&apos;s{' '}
                  <span className="tabular-nums font-medium text-[#1F2421]">
                    {
                      SIZE_OPTIONS.find((s) => s.usMens === selectedSize)
                        ?.usWomensApprox
                    }
                  </span>{' '}
                  · EU{' '}
                  <span className="tabular-nums font-medium text-[#1F2421]">
                    {SIZE_OPTIONS.find((s) => s.usMens === selectedSize)?.euApprox}
                  </span>
                </p>
              </div>

              {/* Quantity & Add to Bag Row */}
              <div className="mt-6 flex items-stretch gap-3">
                {/* Quantity Stepper */}
                <div className="flex h-12 shrink-0 items-center border border-[#C5BEB0] bg-white">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center text-[#1F2421] transition-colors hover:bg-[#EFECE5] disabled:opacity-35"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-9 text-center tabular-nums text-[14px] font-semibold text-[#1F2421]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(Math.min(10, quantity + 1))}
                    disabled={quantity >= 10}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center text-[#1F2421] transition-colors hover:bg-[#EFECE5] disabled:opacity-35"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>

                {/* Primary Forest-Green Add to Bag */}
                <button
                  type="button"
                  disabled={!selectedColor.available}
                  onClick={onAddToBag}
                  className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#1E4631] px-6 text-[14px] font-semibold tracking-[0.04em] text-[#F7F5F0] transition-colors hover:bg-[#153423] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] disabled:cursor-not-allowed disabled:bg-[#9E9B92]"
                >
                  {selectedColor.available ? (
                    <>
                      <span>Add to Bag</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatCurrency(PRODUCT.price * quantity)}
                      </span>
                    </>
                  ) : (
                    <span>Upcoming Release</span>
                  )}
                </button>
              </div>

              {/* Express Checkout (Demo Only) */}
              <button
                type="button"
                disabled={!selectedColor.available}
                onClick={onExpressCheckout}
                className="mt-2.5 flex h-11 w-full items-center justify-center border border-[#1F2421] bg-transparent px-4 text-[13px] font-medium text-[#1F2421] transition-colors hover:bg-[#1F2421] hover:text-[#F7F5F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] disabled:cursor-not-allowed disabled:border-[#DCD6CA] disabled:text-[#8C877C] disabled:hover:bg-transparent"
              >
                Express Checkout (Demo Only)
              </button>

              {/* Inline Added Confirmation */}
              {recentlyAdded && (
                <div
                  role="status"
                  className="mt-3 flex items-center justify-between border border-[#1E4631]/30 bg-[#E9EFEA] px-4 py-2.5 text-[13px] text-[#1E4631]"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                    Added US Men&apos;s {selectedSize} to your bag.
                  </span>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="shrink-0 font-semibold underline underline-offset-4 hover:text-[#153423]"
                  >
                    View Bag
                  </button>
                </div>
              )}

              {/* Shipping & Returns Info */}
              <div className="mt-7 divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
                <div className="flex items-start gap-3 py-3.5 text-[13px]">
                  <Truck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4631]"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="font-medium text-[#1F2421]">
                      Free US shipping on orders over $75
                    </p>
                    <p className="mt-0.5 text-[#585B54]">
                      Qualifies automatically on a single pair. Est. 3–5 business days (sample policy).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3.5 text-[13px]">
                  <RotateCcw
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4631]"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="font-medium text-[#1F2421]">
                      30-day returns &amp; exchanges
                    </p>
                    <p className="mt-0.5 text-[#585B54]">
                      Unworn pairs in original packaging. Demonstration store — no real orders processed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
