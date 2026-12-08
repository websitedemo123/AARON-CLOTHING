import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C86D51] mb-2">
            Client Concierge
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-neutral-900 mb-3">
            Contact & Showrooms
          </h1>
          <div className="w-16 h-[2px] bg-[#E69A7B] mx-auto mb-4" />
          <p className="text-sm sm:text-base text-neutral-600">
            Visit our Dhaka flagship showrooms for bespoke sizing assistance or write to our client team regarding online orders and seasonal collections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Showrooms */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 bg-[#F8F8F7] border border-neutral-200">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C86D51] mb-2">
                Banani Flagship
              </p>
              <h2 className="font-serif text-xl font-semibold text-neutral-900 mb-4">
                Aaron Clothing — Banani Road 11
              </h2>
              <div className="space-y-3 text-sm text-neutral-600">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
                  <span>House 42, Road 11, Block F, Banani, Dhaka 1213</span>
                </p>
                <p className="flex items-center gap-3 tabular-nums">
                  <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>+880 1700-004820</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>Open Daily · 10:30 AM — 9:30 PM</span>
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#F8F8F7] border border-neutral-200">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C86D51] mb-2">
                Dhanmondi Atelier
              </p>
              <h2 className="font-serif text-xl font-semibold text-neutral-900 mb-4">
                Aaron Clothing — Satmasjid Road
              </h2>
              <div className="space-y-3 text-sm text-neutral-600">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
                  <span>Level 2, House 78, Satmasjid Road, Dhanmondi, Dhaka 1209</span>
                </p>
                <p className="flex items-center gap-3 tabular-nums">
                  <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>+880 1700-004821</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>Open Daily · 11:00 AM — 9:30 PM</span>
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 border border-neutral-200 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-neutral-900 mb-6">
              Send an Inquiry
            </h2>

            {submitted ? (
              <div className="p-6 bg-[#F8F8F7] border border-neutral-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-xl font-semibold text-neutral-900">
                  Message Received
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  Thank you for reaching out to Aaron Clothing. Our Dhaka client care desk responds to all inquiries within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#C86D51] hover:underline"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Farhan Rahman"
                      className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    Message or Style Code
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about sizing, order status, or availability..."
                    className="w-full p-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 px-8 bg-neutral-950 hover:bg-[#C86D51] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  Submit Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
