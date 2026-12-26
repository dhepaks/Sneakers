import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, Share2 } from 'lucide-react';
import { PolicyType } from './PolicyModal';

interface FooterProps {
  onOpenPolicy: (policy: PolicyType) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (e.g., name@example.com).');
      return;
    }
    setError(null);
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-[#1F2421] text-[#EFECE5]">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[18px] font-bold tracking-[0.16em] text-[#F7F5F0]"
            >
              NORTHLINE
            </a>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.65] text-[#C8C5BC]">
              Everyday comfort meets understated style. Thoughtful footwear designed for life between morning commutes and weekend walks.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenPolicy('about')}
                aria-label="NORTHLINE Instagram (demonstration)"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#EFECE5] transition-colors hover:border-[#F7F5F0] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('contact')}
                aria-label="Email NORTHLINE"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#EFECE5] transition-colors hover:border-[#F7F5F0] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href).catch(() => {});
                  }
                  onOpenPolicy('about');
                }}
                aria-label="Share NORTHLINE"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#EFECE5] transition-colors hover:border-[#F7F5F0] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Share2 className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.12em] text-[#A8A49B]">
                Company
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-[#E3E0D8]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('about')}
                    className="transition-colors hover:text-white"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('contact')}
                    className="transition-colors hover:text-white"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <a
                    href="#details"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('details')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="transition-colors hover:text-white"
                  >
                    Product Details
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.12em] text-[#A8A49B]">
                Customer Care
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-[#E3E0D8]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('shipping')}
                    className="transition-colors hover:text-white"
                  >
                    Shipping &amp; Returns
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('privacy')}
                    className="transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('terms')}
                    className="transition-colors hover:text-white"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h3 className="text-[12px] font-semibold tracking-[0.12em] text-[#A8A49B]">
              Newsletter
            </h3>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#C8C5BC]">
              Receive quiet updates on new colourways and small-batch restocks. No clutter.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 border border-[#4E7A61] bg-[#1E4631]/40 px-4 py-3 text-[13px] text-[#E9EFEA]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                <div>
                  <p className="font-medium">Subscribed (demo)</p>
                  <p className="mt-0.5 text-[#C8D6CD]">
                    {subscribedEmail} added locally for this preview.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4">
                <div className="flex items-stretch">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    aria-label="Email address for newsletter"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className="h-11 flex-1 border border-white/20 bg-white/5 px-3.5 text-[14px] text-[#F7F5F0] placeholder:text-[#9D9A92] focus:border-[#F7F5F0] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex h-11 shrink-0 items-center justify-center gap-1.5 bg-[#1E4631] px-4 text-[13px] font-medium text-[#F7F5F0] transition-colors hover:bg-[#285C41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="mt-2 text-[12px] text-[#F2B8A2]"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-[#A8A49B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NORTHLINE Footwear Co. Fictional demonstration brand.</p>
          <p>United States · USD ($)</p>
        </div>
      </div>
    </footer>
  );
};
