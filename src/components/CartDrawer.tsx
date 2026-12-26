import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCT, formatCurrency } from '../data/product';

export interface CartItem {
  key: string;
  productName: string;
  colorId: string;
  colorName: string;
  size: string;
  price: number;
  quantity: number;
  imageSrc: string;
  imageAlt: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  openInDemoCheckout?: boolean;
  onResetDemoFlag?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  openInDemoCheckout = false,
  onResetDemoFlag,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'demo-checkout'>('bag');

  useEffect(() => {
    if (isOpen && openInDemoCheckout && items.length > 0) {
      setCheckoutStep('demo-checkout');
      onResetDemoFlag?.();
    } else if (!isOpen) {
      setCheckoutStep('bag');
    }
  }, [isOpen, openInDemoCheckout, items.length, onResetDemoFlag]);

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

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= PRODUCT.freeShippingThreshold;
  const remainingForFreeShipping = Math.max(
    0,
    PRODUCT.freeShippingThreshold - subtotal
  );
  const shippingCost = items.length === 0 || qualifiesFreeShipping ? 0 : 6.0;
  const estimatedTotal = subtotal + shippingCost;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2421]/55"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-[#DCD6CA] bg-[#F7F5F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#DCD6CA] px-6">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[16px] font-semibold text-[#1F2421]">
              {checkoutStep === 'demo-checkout' ? 'Demo Checkout Preview' : 'Your Bag'}
            </h2>
            {checkoutStep === 'bag' && (
              <span className="tabular-nums text-[13px] text-[#585B54]">
                ({totalCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center border border-[#DCD6CA] text-[#1F2421] transition-colors hover:border-[#1F2421] hover:bg-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && checkoutStep === 'bag' && (
          <div className="border-b border-[#DCD6CA] bg-[#EFECE5] px-6 py-3 text-[12px] text-[#1F2421]">
            <p className="font-medium">
              {qualifiesFreeShipping
                ? 'Your order qualifies for free US standard shipping.'
                : `Add ${formatCurrency(remainingForFreeShipping)} more for free shipping.`}
            </p>
            <div className="mt-2 h-1 w-full bg-[#DCD6CA]">
              <div
                style={{
                  width: `${Math.min(100, (subtotal / PRODUCT.freeShippingThreshold) * 100)}%`,
                }}
                className="h-full bg-[#1E4631] transition-[width] duration-200"
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="thin-scroll flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'demo-checkout' ? (
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3 border border-[#1E4631]/30 bg-[#E9EFEA] p-4 text-[13px] leading-[1.55] text-[#1F2421]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4631]"
                  strokeWidth={1.8}
                />
                <div>
                  <p className="font-semibold text-[#1E4631]">
                    Storefront Demonstration Only
                  </p>
                  <p className="mt-1 text-[#2E3832]">
                    No payment gateway, inventory system, or backend is connected. No order has been placed and no card has been charged.
                  </p>
                </div>
              </div>

              <div className="border border-[#DCD6CA] bg-white p-5">
                <div className="flex items-center gap-2 text-[#1E4631]">
                  <CheckCircle2 className="h-5 w-5" strokeWidth={1.7} />
                  <h3 className="text-[15px] font-semibold text-[#1F2421]">
                    Demo Order Summary
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-[#EFECE5]">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-3 text-[13px]"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#1F2421]">
                          {item.productName}
                        </p>
                        <p className="text-[#585B54]">
                          {item.colorName} · US Men&apos;s {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 tabular-nums font-medium text-[#1F2421]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 space-y-2 border-t border-[#DCD6CA] pt-3 text-[13px]">
                  <div className="flex justify-between text-[#585B54]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#585B54]">
                    <span>US Standard Shipping</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-[15px] font-semibold text-[#1F2421]">
                    <span>Estimated Total (Demo)</span>
                    <span className="tabular-nums">
                      {formatCurrency(estimatedTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="h-11 w-full border border-[#1F2421] bg-transparent text-[13px] font-medium text-[#1F2421] transition-colors hover:bg-[#1F2421] hover:text-[#F7F5F0]"
                >
                  Back to Bag
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setCheckoutStep('bag');
                    onClose();
                  }}
                  className="h-11 w-full bg-[#1E4631] text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#153423]"
                >
                  Finish Demo &amp; Reset Bag
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center border border-[#DCD6CA] bg-[#EFECE5] text-[#585B54]">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <p className="mt-4 text-[16px] font-medium text-[#1F2421]">
                Your bag is currently empty
              </p>
              <p className="mt-1.5 max-w-[28ch] text-[13px] leading-[1.55] text-[#585B54]">
                Select your US Men&apos;s size on the Everyday Runner to add a pair.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-[#1E4631] px-6 py-2.5 text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#153423]"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#DCD6CA]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-1">
                  <div className="h-24 w-24 shrink-0 overflow-hidden border border-[#DCD6CA] bg-white">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain p-1.5"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#1E4631]">
                          NORTHLINE
                        </p>
                        <h3 className="text-[14px] font-semibold text-[#1F2421]">
                          {item.productName}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#585B54]">
                          {item.colorName}
                        </p>
                        <p className="text-[12px] text-[#585B54]">
                          Size: US Men&apos;s {item.size}
                        </p>
                      </div>
                      <span className="tabular-nums text-[14px] font-semibold text-[#1F2421]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex h-8 items-center border border-[#C5BEB0] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of US Men's ${item.size}`}
                          className="flex h-full w-8 items-center justify-center text-[#1F2421] hover:bg-[#EFECE5]"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.75} />
                        </button>
                        <span className="w-7 text-center tabular-nums text-[12px] font-semibold text-[#1F2421]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of US Men's ${item.size}`}
                          className="flex h-full w-8 items-center justify-center text-[#1F2421] hover:bg-[#EFECE5]"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.75} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove US Men's ${item.size} from bag`}
                        className="flex items-center gap-1 text-[12px] text-[#585B54] transition-colors hover:text-[#1F2421]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 && checkoutStep === 'bag' && (
          <div className="shrink-0 border-t border-[#DCD6CA] bg-[#F7F5F0] px-6 py-5">
            <div className="space-y-2 text-[13px]">
              <div className="flex items-center justify-between text-[#585B54]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#1F2421]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#585B54]">
                <span>Estimated US Shipping</span>
                <span className="tabular-nums font-medium text-[#1F2421]">
                  {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#DCD6CA] pt-2.5 text-[15px] font-semibold text-[#1F2421]">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  {formatCurrency(estimatedTotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutStep('demo-checkout')}
              className="mt-4 h-12 w-full bg-[#1E4631] text-[14px] font-semibold tracking-[0.04em] text-[#F7F5F0] transition-colors hover:bg-[#153423] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
            >
              Proceed to Demo Checkout
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#585B54]">
              Demonstration only · No real payment or order processing
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
