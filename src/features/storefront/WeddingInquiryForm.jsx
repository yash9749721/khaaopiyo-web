import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DELIVERY_CORRIDOR, GUEST_COUNT_OPTIONS } from '../../constants/catalog';
import { buildWeddingInquiryMessage, openWhatsApp } from '../../api';
import { useToast } from '../../store';
import { BUTTON_BASE, BUTTON_VARIANTS } from '../../components/ui';

export default function WeddingInquiryForm() {
  const { showToast } = useToast();
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState(GUEST_COUNT_OPTIONS[0]);
  const [city, setCity] = useState('Gurugram');
  const [sleeveName, setSleeveName] = useState('');
  const [feedback, setFeedback] = useState(
    'Direct factory dispatch from Bhiwani. Quick quote on WhatsApp.'
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = buildWeddingInquiryMessage({
      eventDate,
      guestCount,
      city,
      sleeveName,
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
    <section id="weddings" className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl">
      <div className="bg-pure-white border border-warm-oat-border rounded-lg p-md sm:p-lg md:p-xl">
        <div className="max-w-2xl mb-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown mb-xs">
            Quick Wedding &amp; Event Inquiry
          </h2>
          <p className="font-body text-body-md text-cocoa-gray">
            Hosting a sangeet, reception, or corporate gathering? Request bulk pricing and custom sleeves directly on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md items-end"
        >
          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Event Date</span>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Guest Count</span>
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            >
              {GUEST_COUNT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">City</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            >
              {DELIVERY_CORRIDOR.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
              <option value="Other City">Other City</option>
            </select>
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">
              Custom Sleeve Name
            </span>
            <input
              type="text"
              value={sleeveName}
              onChange={(e) => setSleeveName(e.target.value)}
              placeholder="e.g. #AaravKiRiya"
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <div className="md:col-span-2 lg:col-span-4 pt-md flex flex-col items-center text-center gap-sm">
            <button
              type="submit"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} w-full sm:w-auto px-xl`}
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Get Quote on WhatsApp</span>
            </button>
            <p className="font-body text-label-sm text-cocoa-gray">{feedback}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
