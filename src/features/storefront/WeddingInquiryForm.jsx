import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DELIVERY_CORRIDOR, GUEST_COUNT_OPTIONS } from '../../constants/catalog';
import { buildWeddingInquiryMessage, openWhatsApp } from '../../api';
import { useCart, useToast } from '../../store';
import { BUTTON_BASE, BUTTON_VARIANTS } from '../../components/ui';
import { Reveal } from '../../components/motion';

export default function WeddingInquiryForm() {
  const { sleeveEnabled, sleeveText } = useCart();
  const { showToast } = useToast();

  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState(GUEST_COUNT_OPTIONS[0]);
  const [city, setCity] = useState('Gurugram');
  const [feedback, setFeedback] = useState(
    'Direct dispatch from Bhiwani. Quick quote on WhatsApp.'
  );

  const syncedSleeveName = sleeveEnabled ? sleeveText.trim() : '';

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = buildWeddingInquiryMessage({
      eventDate,
      guestCount,
      city,
      sleeveName: syncedSleeveName,
    });
    const opened = openWhatsApp(message);
    if (opened) {
      setFeedback(`Quote summary ready for ${city} (${guestCount}) — opening WhatsApp.`);
    } else {
      showToast({
        type: 'error',
        message: 'WhatsApp number is not configured in environment variables.',
      });
    }
  };

  return (
    <div id="weddings" className="scroll-mt-24 lg:col-span-6 h-full">
      <Reveal className="h-full bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-md sm:p-lg md:p-xl shadow-[0_12px_36px_rgba(43,22,14,0.06)] flex flex-col justify-between gap-lg">
        <div>
          <h2 className="font-headline text-headline-md text-espresso-brown mb-xs">
            Quick Wedding &amp; Event Inquiry
          </h2>
          <p className="font-body text-body-md text-cocoa-gray">
            Hosting a sangeet, reception, or corporate gathering? Request bulk pricing and custom sleeves directly on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-md"
        >
          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Event Date</span>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-md bg-pure-white/90 border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Guest Count</span>
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="w-full rounded-md bg-pure-white/90 border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            >
              {GUEST_COUNT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-xs sm:col-span-2">
            <span className="font-body text-label-lg text-espresso-brown">City</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-md bg-pure-white/90 border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            >
              {DELIVERY_CORRIDOR.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
              <option value="Other City">Other City</option>
            </select>
          </label>

          <div className="sm:col-span-2 rounded-lg bg-ivory-cream/80 border border-warm-oat-border px-md py-sm">
            <p className="font-body text-label-sm text-cocoa-gray">
              {syncedSleeveName ? (
                <>
                  Custom sleeve synced:{' '}
                  <strong className="text-espresso-brown">&ldquo;{syncedSleeveName}&rdquo;</strong>
                </>
              ) : (
                <>
                  Need custom wedding hashtags on cups?{' '}
                  <a href="#custom-sleeves" className="underline text-espresso-brown hover:text-terracotta-hover">
                    Enable sleeve previewer
                  </a>
                </>
              )}
            </p>
          </div>

          <div className="sm:col-span-2 pt-xs flex flex-col gap-sm">
            <button
              type="submit"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} w-full shadow-md shadow-terracotta-orange/20`}
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Get Quote on WhatsApp</span>
            </button>
            <p className="font-body text-label-sm text-cocoa-gray text-center">
              {feedback}
            </p>
          </div>
        </form>
      </Reveal>
    </div>
  );
}
