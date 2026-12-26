import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenContact: () => void;
  onOpenStory: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenContact,
  onOpenStory,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim announcement bar */}
      {showAnnouncement && (
        <div className="relative flex h-8 items-center justify-center bg-[#1E4631] px-9 text-center text-[11px] font-medium tracking-[0.14em] text-[#F7F5F0]">
          <span className="truncate whitespace-nowrap">
            FREE SHIPPING ON ORDERS OVER $75
          </span>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 flex h-6 w-6 items-center justify-center text-[#F7F5F0]/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Main 3-zone header */}
      <header className="border-b border-[#DCD6CA] bg-[#F7F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 md:h-16">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex shrink-0 items-center text-[17px] font-bold tracking-[0.16em] text-[#1F2421] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4631]"
          >
            NORTHLINE
          </a>

          {/* Zone 2: Minimal Single-Line Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-[14px] font-medium text-[#585B54] md:flex"
          >
            <a
              href="#shop"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('shop');
              }}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-[#1E4631] hover:text-[#1F2421] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4631]"
            >
              Shop
            </a>
            <a
              href="#our-story"
              onClick={(e) => {
                e.preventDefault();
                onOpenStory();
              }}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-[#1E4631] hover:text-[#1F2421] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4631]"
            >
              Our Story
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-[#1E4631] hover:text-[#1F2421] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4631]"
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Bag Action & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className="group flex h-10 items-center gap-2 px-2.5 text-[14px] font-medium text-[#1F2421] transition-colors hover:text-[#1E4631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />
              <span className="tabular-nums text-[13px] font-semibold">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center text-[#1F2421] transition-colors hover:text-[#1E4631] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.6} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#DCD6CA] bg-[#F7F5F0] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#DCD6CA]/70">
              <button
                type="button"
                onClick={() => handleNavClick('shop')}
                className="flex h-12 items-center justify-between text-left text-[15px] font-medium text-[#1F2421]"
              >
                <span>Shop Everyday Runner</span>
                <span className="text-[13px] text-[#585B54] tabular-nums">$89.00</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStory();
                }}
                className="flex h-12 items-center text-left text-[15px] font-medium text-[#1F2421]"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('details')}
                className="flex h-12 items-center text-left text-[15px] font-medium text-[#1F2421]"
              >
                Product Details
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('faq')}
                className="flex h-12 items-center text-left text-[15px] font-medium text-[#1F2421]"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="flex h-12 items-center text-left text-[15px] font-medium text-[#1F2421]"
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
