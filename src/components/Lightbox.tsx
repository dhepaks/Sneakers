import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProductImage } from '../data/product';

interface LightboxProps {
  images: ProductImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (activeIndex === null) return null;

  const current = images[activeIndex];
  const isWhiteBg = current.id === 'hero-pair' || current.id === 'side-profile';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.label} full-screen view`}
      className="fixed inset-0 z-50 flex flex-col bg-[#1F2421]/95 text-[#F7F5F0]"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-[13px]">
          <span className="font-semibold tracking-[0.12em]">NORTHLINE</span>
          <span className="text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="text-white/85">{current.label}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="tabular-nums text-[12px] text-white/70">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged view"
            className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10"
        onClick={onClose}
      >
        <div
          className={`relative flex max-h-full max-w-5xl items-center justify-center overflow-hidden ${
            isWhiteBg ? 'bg-white' : 'bg-[#F7F5F0]'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((activeIndex - 1 + images.length) % images.length);
          }}
          aria-label="Previous image"
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#1F2421]/80 text-white transition-colors hover:bg-[#1E4631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((activeIndex + 1) % images.length);
          }}
          aria-label="Next image"
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#1F2421]/80 text-white transition-colors hover:bg-[#1E4631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Caption & Quick Thumbnails */}
      <div
        className="shrink-0 border-t border-white/10 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3">
          <p className="text-center text-[13px] text-white/80">{current.caption}</p>
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Show ${img.label}`}
                className={`h-11 w-14 shrink-0 overflow-hidden border transition-opacity ${
                  idx === activeIndex
                    ? 'border-white opacity-100'
                    : 'border-white/20 opacity-50 hover:opacity-85'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  referrerPolicy="no-referrer"
                  className="h-full w-full bg-white object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
