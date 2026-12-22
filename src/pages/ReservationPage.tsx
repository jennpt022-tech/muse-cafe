import { type FormEvent, useEffect, useState } from 'react';
import { CafeImage } from '../components/CafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  GUEST_OPTIONS,
  IMAGES,
  PAGE_PATHS,
  SEATING_OPTIONS,
  TIME_SLOTS,
  type PageId,
  type SavedReservation,
} from '../data/museData';
import { PAGE_FAQS } from '../data/seoData';

const STORAGE_KEY = 'muse_cafe_last_reservation';

function getDefaultDate(): string {
  const designDefault = '2026-12-26';
  const today = new Date().toISOString().slice(0, 10);
  return today > designDefault ? today : designDefault;
}

function loadSavedReservation(): SavedReservation | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedReservation;
    if (!parsed?.id || !parsed?.date || !parsed?.timeSlot) return null;
    return parsed;
  } catch {
    return null;
  }
}

interface ReservationPageProps {
  onNavigate?: (page: PageId) => void;
}

export function ReservationPage({ onNavigate }: ReservationPageProps) {
  const [date, setDate] = useState(getDefaultDate);
  const [guests, setGuests] = useState<string>(GUEST_OPTIONS[0]);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [seating, setSeating] = useState<string>(SEATING_OPTIONS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    setConfirmed(loadSavedReservation());
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) return;

    const refCode = `MC-${Math.floor(1000 + Math.random() * 9000)}`;
    const reservation: SavedReservation = {
      id: refCode,
      date,
      guests,
      timeSlot,
      seating,
      name: name.trim(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    setConfirmed(reservation);
    setJustSubmitted(true);
  };

  const handleRelease = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setConfirmed(null);
    setJustSubmitted(false);
    setName('');
    setPhone('');
  };

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          Table Reservations
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1]">
          Book a table at Muse Cafe in Kalyan.
        </h1>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          id="reserve-form"
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-surface rounded-3xl p-6 sm:p-8 border border-sand/15 flex flex-col gap-5"
        >
          <h2 className="font-headline text-2xl font-bold text-sand">
            Reserve Your Seating
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="r-date" className="text-sm font-medium text-sand">
                Date
              </label>
              <input
                id="r-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setJustSubmitted(false);
                }}
                required
                className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand tabular-nums focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="r-guests"
                className="text-sm font-medium text-sand"
              >
                Guests
              </label>
              <select
                id="r-guests"
                value={guests}
                onChange={(e) => {
                  setGuests(e.target.value);
                  setJustSubmitted(false);
                }}
                className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
              >
                {GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-sand">Time slot</span>
            <div
              role="radiogroup"
              aria-label="Time slot"
              className="flex flex-wrap gap-2"
            >
              {TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setTimeSlot(slot);
                      setJustSubmitted(false);
                    }}
                    className={`font-mono text-xs font-semibold px-4 py-2.5 min-h-[40px] rounded-full tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-apricot text-charcoal'
                        : 'bg-charcoal text-sand border border-sand/20 hover:border-apricot/50'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="r-seating"
              className="text-sm font-medium text-sand"
            >
              Seating preference
            </label>
            <select
              id="r-seating"
              value={seating}
              onChange={(e) => {
                setSeating(e.target.value);
                setJustSubmitted(false);
              }}
              className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
            >
              {SEATING_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="r-name" className="text-sm font-medium text-sand">
                Full name
              </label>
              <input
                id="r-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setJustSubmitted(false);
                }}
                placeholder="Rhea Kulkarni"
                className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand placeholder-sand/40 focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="r-phone"
                className="text-sm font-medium text-sand"
              >
                Phone number
              </label>
              <input
                id="r-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setJustSubmitted(false);
                }}
                placeholder="+91 98201 44120"
                className="bg-charcoal border border-sand/20 rounded-xl px-4 py-2.5 min-h-[44px] text-sand placeholder-sand/40 tabular-nums focus:border-apricot focus:outline-none focus:ring-1 focus:ring-apricot transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] rounded-full w-fit hover:bg-terracotta/90 transition-colors cursor-pointer"
          >
            Confirm Table
          </button>

          {(justSubmitted || confirmed) && confirmed && (
            <div
              role="status"
              aria-live="polite"
              className="border-t border-sand/15 pt-4 flex flex-col gap-2"
            >
              <p className="text-sm text-apricot font-medium">
                Table held! See you at Muse Cafe near Birla College.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-sand/75 font-mono tabular-nums">
                <span>
                  {confirmed.id} · {confirmed.date} · {confirmed.timeSlot} ·{' '}
                  {confirmed.guests} · {confirmed.seating}
                </span>
                <button
                  type="button"
                  onClick={handleRelease}
                  className="text-sand/70 hover:text-apricot underline underline-offset-4 cursor-pointer"
                >
                  Release hold
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="h-64 rounded-3xl overflow-hidden border border-sand/20 bg-surface">
            <CafeImage
              src={IMAGES.eveningPatio.src}
              alt={IMAGES.eveningPatio.alt}
              width={IMAGES.eveningPatio.width}
              height={IMAGES.eveningPatio.height}
              className="w-full h-full object-cover"
              fallbackTitle="Muse Cafe Patio Seating"
              eager
            />
          </div>
          <div className="bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-3">
            <h2 className="font-headline text-xl font-bold">
              Walk-ins &amp; Group Holds
            </h2>
            <p className="text-sm text-sand/75 text-pretty leading-relaxed">
              We hold reserved tables for 15 minutes past your booking time.
              Walk-in seating is always open for solo coffee runs.
            </p>
            <p className="text-xs text-sand/75 pt-2 border-t border-sand/10">
              Preview dishes before you arrive on the{' '}
              <a
                href={PAGE_PATHS.menu}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('menu');
                }}
                className="text-apricot hover:underline underline-offset-4"
              >
                Muse Cafe menu
              </a>{' '}
              or check{' '}
              <a
                href={PAGE_PATHS.contact}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="text-apricot hover:underline underline-offset-4"
              >
                parking and directions
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <FaqSection
        id="reservation-faq"
        heading="Questions about booking a table at Muse Cafe?"
        items={PAGE_FAQS['book-a-table'] ?? []}
      />
    </div>
  );
}
