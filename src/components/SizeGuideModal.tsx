import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { SIZE_OPTIONS } from '../data/product';

interface SizeGuideModalProps {
  isOpen: boolean;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  selectedSize,
  onSelectSize,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/60 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="thin-scroll max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#DCD6CA] bg-[#F7F5F0] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CA] pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1E4631]">
              NORTHLINE
            </p>
            <h2
              id="size-guide-title"
              className="mt-1 font-[family-name:var(--font-display)] text-[24px] font-medium text-[#1F2421]"
            >
              Everyday Runner Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-9 w-9 items-center justify-center border border-[#DCD6CA] text-[#1F2421] transition-colors hover:border-[#1F2421] hover:bg-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <p className="mt-4 text-[14px] leading-[1.6] text-[#454842]">
          Listed in approximate US Men&apos;s whole sizes 7–13. For US Women&apos;s conversions, subtract roughly 1.5 sizes. Click any row below to select that size.
        </p>

        {/* Responsive Sizing Table */}
        <div className="mt-6 overflow-x-auto border border-[#DCD6CA] bg-white">
          <table className="w-full min-w-[460px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#DCD6CA] bg-[#EFECE5] text-[11px] font-semibold tracking-[0.06em] text-[#585B54]">
                <th className="px-4 py-3">US Men&apos;s</th>
                <th className="px-4 py-3">US Women&apos;s*</th>
                <th className="px-4 py-3">EU*</th>
                <th className="px-4 py-3">UK*</th>
                <th className="px-4 py-3">Foot (in)</th>
                <th className="px-4 py-3">Foot (cm)</th>
                <th className="px-4 py-3 text-right">Select</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE5]">
              {SIZE_OPTIONS.map((row) => {
                const isSelected = row.usMens === selectedSize;
                return (
                  <tr
                    key={row.usMens}
                    onClick={() => {
                      onSelectSize(row.usMens);
                      onClose();
                    }}
                    className={`cursor-pointer tabular-nums transition-colors ${
                      isSelected
                        ? 'bg-[#E9EFEA] text-[#1E4631]'
                        : 'text-[#1F2421] hover:bg-[#F7F5F0]'
                    }`}
                  >
                    <td className="px-4 py-3 font-semibold">{row.usMens}</td>
                    <td className="px-4 py-3">{row.usWomensApprox}</td>
                    <td className="px-4 py-3">{row.euApprox}</td>
                    <td className="px-4 py-3">{row.ukApprox}</td>
                    <td className="px-4 py-3">{row.footLengthIn}</td>
                    <td className="px-4 py-3">{row.footLengthCm}</td>
                    <td className="px-4 py-3 text-right">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1E4631]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          Selected
                        </span>
                      ) : (
                        <span className="text-[12px] font-medium text-[#585B54] underline underline-offset-4">
                          Choose
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Simple How to Measure Note */}
        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#DCD6CA] pt-5 text-[13px] leading-[1.55] text-[#585B54] sm:grid-cols-2">
          <div>
            <p className="font-semibold text-[#1F2421]">How to measure</p>
            <p className="mt-1">
              Stand on a sheet of paper with your heel lightly against a wall. Mark the tip of your longest toe and measure heel-to-mark.
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#1F2421]">Between sizes?</p>
            <p className="mt-1">
              If your measurement falls between whole sizes or you prefer thicker crew socks, consider sizing up one whole size.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[11px] text-[#757268]">
          *Conversions are approximate guidelines for reference and may be updated for production runs.
        </p>
      </div>
    </div>
  );
};
