import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DELIVERY_CORRIDOR } from '../data/constants';
import { buildWeddingInquiryMessage, openWhatsApp } from '../lib/whatsapp';

export default function WeddingInquiryForm() {
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('200 – 500 Guests');
  const [city, setCity] = useState('Gurugram');
  const [sleeveName, setSleeveName] = useState('');
  const [feedback, setFeedback] = useState(
    'Direct factory dispatch from Bhiwani. Quick quote on WhatsApp.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildWeddingInquiryMessage({
      eventDate,
      guestCount,
      city,
      sleeveName,
    });
    setFeedback(`Quote summary ready for ${city} (${guestCount}) — opening WhatsApp.`);
    openWhatsApp(message);
  };

  return (
    <section id="weddings" className="max-w-7xl mx-auto px-lg pb-3xl">
      <div className="bg-pure-white border border-warm-oat-border rounded-lg p-lg md:p-xl">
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
            <span className="font-body text-label-lg text-espresso-brown">
              Event Date
            </span>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">
              Guest Count
            </span>
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            >
              <option value="200 – 500 Guests">200 – 500 Guests</option>
              <option value="500 – 1,000 Guests">500 – 1,000 Guests</option>
              <option value="1,000 – 2,500 Guests">1,000 – 2,500 Guests</option>
              <option value="2,500+ Guests">2,500+ Guests</option>
            </select>
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">
              City
            </span>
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

          <div className="md:col-span-2 lg:col-span-4 pt-sm flex flex-wrap items-center justify-between gap-md">
            <p className="font-body text-body-md text-cocoa-gray">{feedback}</p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-sm rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-xl py-md font-body text-label-lg transition-colors duration-state-change"
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Get Quote on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
