import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

export type PolicyType =
  | 'about'
  | 'contact'
  | 'shipping'
  | 'privacy'
  | 'terms'
  | null;

interface PolicyModalProps {
  activePolicy: PolicyType;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  activePolicy,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!activePolicy) return;
    setSent(false);
    setFormError(null);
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
  }, [activePolicy, onClose]);

  if (!activePolicy) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setFormError('Please fill in your name, a valid email address, and a short message.');
      return;
    }
    setFormError(null);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const titles: Record<Exclude<PolicyType, null>, string> = {
    about: 'About NORTHLINE',
    contact: 'Contact Us',
    shipping: 'Shipping & Returns',
    privacy: 'Privacy Policy (Sample)',
    terms: 'Terms of Service (Sample)',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/60 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="thin-scroll max-h-[88vh] w-full max-w-xl overflow-y-auto border border-[#DCD6CA] bg-[#F7F5F0] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CA] pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1E4631]">
              NORTHLINE
            </p>
            <h2
              id="policy-modal-title"
              className="mt-1 font-[family-name:var(--font-display)] text-[24px] font-medium text-[#1F2421]"
            >
              {titles[activePolicy]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center border border-[#DCD6CA] text-[#1F2421] transition-colors hover:border-[#1F2421] hover:bg-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[14px] leading-[1.65] text-[#454842]">
          {activePolicy === 'about' && (
            <>
              <p>
                NORTHLINE is a fictional American footwear brand created for this single-product storefront demonstration. The Everyday Runner represents a simple idea: everyday comfort meets understated style.
              </p>
              <p>
                Rather than chasing loud seasonal trends, our design philosophy focuses on a classic retro-running profile, warm off-white mesh, soft suede overlays, and a quiet forest-green signature tab.
              </p>
              <p className="text-[12px] text-[#585B54]">
                Storefront note: All brand copy, policies, and ratings displayed on this website are demonstration placeholders.
              </p>
            </>
          )}

          {activePolicy === 'contact' && (
            <>
              <p>
                Questions about sizing, care, or orders? Reach our demo support inbox at{' '}
                <span className="font-medium text-[#1F2421]">
                  hello@northline-demo.example
                </span>{' '}
                or send a message below. (No emails are sent externally in this preview.)
              </p>
              {sent ? (
                <div className="flex items-start gap-2.5 border border-[#1E4631]/30 bg-[#E9EFEA] p-4 text-[#1E4631]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                  <p className="text-[13px] font-medium">
                    Message recorded locally for this demonstration. Thank you for trying the NORTHLINE storefront.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3.5 pt-1">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] font-medium text-[#1F2421]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="mt-1 h-10 w-full border border-[#C5BEB0] bg-white px-3 text-[14px] text-[#1F2421] focus:border-[#1E4631] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] font-medium text-[#1F2421]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="mt-1 h-10 w-full border border-[#C5BEB0] bg-white px-3 text-[14px] text-[#1F2421] focus:border-[#1E4631] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-medium text-[#1F2421]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about sizing or product details..."
                      className="mt-1 w-full border border-[#C5BEB0] bg-white p-3 text-[14px] text-[#1F2421] focus:border-[#1E4631] focus:outline-none"
                    />
                  </div>
                  {formError && (
                    <p role="alert" className="text-[12px] text-[#9A3412]">
                      {formError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="h-11 w-full bg-[#1E4631] text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#153423]"
                  >
                    Send Message (Demo)
                  </button>
                </form>
              )}
            </>
          )}

          {activePolicy === 'shipping' && (
            <>
              <p>
                <strong className="font-semibold text-[#1F2421]">Shipping (Editable Sample Policy):</strong>{' '}
                Orders over $75 qualify for free standard US ground shipping (3–5 business days after 1–2 business days processing). Orders under $75 ship at a flat $6.00 rate.
              </p>
              <p>
                <strong className="font-semibold text-[#1F2421]">Returns &amp; Exchanges (Editable Sample Policy):</strong>{' '}
                Unworn footwear in its original box may be returned or exchanged for another available size within 30 days of delivery.
              </p>
              <p className="text-[12px] text-[#585B54]">
                Because this site is a demonstration storefront, no real shipping labels, orders, or returns are created.
              </p>
            </>
          )}

          {activePolicy === 'privacy' && (
            <>
              <p>
                This demonstration storefront stores shopping bag selections strictly in your browser&apos;s local storage so your bag remains intact while you explore the page.
              </p>
              <p>
                No analytics trackers, advertising pixels, payment processors, or remote databases are connected. Newsletter and contact form submissions remain client-side only. Replace this placeholder text with your legal privacy policy before commercial launch.
              </p>
            </>
          )}

          {activePolicy === 'terms' && (
            <>
              <p>
                NORTHLINE Everyday Runner is showcased here as a fictional e-commerce demonstration. Pricing ($89.00), stock statuses, shipping estimates, ratings, and sample reviews are illustrative placeholders.
              </p>
              <p>
                No binding purchase agreement is formed through the Demo Checkout preview. Replace these terms with attorney-reviewed storefront terms prior to accepting real customer orders.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
