import { type FormEvent, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import { FaqSection } from '../components/FaqSection';
import { CAFE_INFO, IMAGES, PAGE_PATHS, type PageId } from '../data/museData';
import { PAGE_FAQS } from '../data/seoData';

interface ContactPageProps {
  onNavigate?: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          Visit Us
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1]">
          Find Muse Cafe in Kalyan West.
        </h1>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="h-64 rounded-3xl overflow-hidden border border-sand/20 bg-surface">
            <CafeImage
              src={IMAGES.storefrontNight.src}
              alt={IMAGES.storefrontNight.alt}
              width={IMAGES.storefrontNight.width}
              height={IMAGES.storefrontNight.height}
              className="w-full h-full object-cover"
              fallbackTitle="Muse Cafe Storefront"
              eager
            />
          </div>

          <div className="bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-5">
            <h2 className="font-headline text-xl font-bold text-sand">
              Address, Timings &amp; Contact
            </h2>

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-mono text-xs text-apricot uppercase tracking-wider">
                  Address
                </h3>
                <p className="text-base font-medium mt-1 leading-relaxed text-sand">
                  {CAFE_INFO.address}
                </p>
                <a
                  href={CAFE_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs text-apricot hover:underline underline-offset-4 mt-1.5"
                >
                  Open directions on Google Maps
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="Copy address"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sand/75 hover:text-apricot border border-sand/20 rounded-full px-3 py-1.5 min-h-[36px] shrink-0 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-apricot" />
                    <span className="text-apricot">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-sand/10">
              <div>
                <h3 className="font-mono text-xs text-apricot uppercase tracking-wider">
                  Opening Hours
                </h3>
                <p className="text-sm mt-1 tabular-nums text-sand/90">
                  {CAFE_INFO.hours}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs text-apricot uppercase tracking-wider">
                  Phone / WhatsApp
                </h3>
                <p className="text-sm mt-1 tabular-nums text-sand/90">
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="hover:text-apricot transition-colors"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                  {' · '}
                  <a
                    href={CAFE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-apricot hover:underline underline-offset-4"
                  >
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-sand/10">
              <div>
                <h3 className="font-mono text-xs text-apricot uppercase tracking-wider">
                  Parking Tips
                </h3>
                <p className="text-sm mt-1 text-sand/80 leading-relaxed">
                  {CAFE_INFO.parking}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs text-apricot uppercase tracking-wider">
                  Social
                </h3>
                <p className="text-sm mt-1 text-sand/90">
                  <a
                    href={CAFE_INFO.socialHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-apricot transition-colors"
                  >
                    {CAFE_INFO.social}
                  </a>
                </p>
              </div>
            </div>

            <p className="text-xs text-sand/75 pt-2 border-t border-sand/10">
              Coming with a group?{' '}
              <a
                href={PAGE_PATHS['book-a-table']}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('book-a-table');
                }}
                className="text-apricot hover:underline underline-offset-4"
              >
                Book a table at Muse Cafe Kalyan
              </a>{' '}
              to hold your seating.
            </p>
          </div>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-surface rounded-3xl p-6 sm:p-8 border border-sand/15 flex flex-col gap-5"
        >
          <h2 className="font-headline text-2xl font-bold">Send a note</h2>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="c-name" className="text-sm font-medium text-sand">
              Your name
            </label>
            <input
              id="c-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Aarav Deshmukh"
              className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand placeholder-sand/40 focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="c-email" className="text-sm font-medium text-sand">
              Email or phone
            </label>
            <input
              id="c-email"
              type="text"
              required
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="+91 98201 44120"
              className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand placeholder-sand/40 focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="c-msg" className="text-sm font-medium text-sand">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Private event, feedback, or coffee order inquiry..."
              className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 text-sand placeholder-sand/40 focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors resize-y"
            />
          </div>

          <button
            type="submit"
            className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] rounded-full w-fit hover:bg-terracotta/90 transition-colors cursor-pointer"
          >
            Send Message
          </button>

          {submitted && (
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-apricot font-medium"
            >
              Thanks! We got your message and will reply shortly.
            </p>
          )}
        </form>
      </section>
      <FaqSection
        id="contact-faq"
        heading="How do you visit or contact Muse Cafe in Kalyan?"
        items={PAGE_FAQS.contact ?? []}
      />
    </div>
  );
}
