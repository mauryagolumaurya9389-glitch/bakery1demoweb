import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { ContactInquiry } from '../types/bakery';

interface FooterContactSectionProps {
  onOpenCustomizer: () => void;
  onSubmitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'submittedAt'>) => void;
}

export function FooterContactSection({
  onOpenCustomizer,
  onSubmitInquiry,
}: FooterContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onSubmitInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventDate,
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setPhone('');
    setEventDate('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#1F110B] text-[#F5EFE6]"
    >
      {/* Top Dark Floral CTA Banner matching Reference Bottom */}
      <div className="relative border-b border-[#F5EFE6]/10 py-20 sm:py-28">
        {/* Subtle floral corner accent images with contrast scrim */}
        <img
          src="/assets/cakes/floral-left.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute bottom-0 left-0 h-44 w-72 object-cover opacity-40 mix-blend-lighten select-none sm:h-56 sm:w-96"
        />
        <img
          src="/assets/cakes/floral-right.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute right-0 bottom-0 h-36 w-80 object-cover opacity-35 mix-blend-lighten select-none sm:h-48 sm:w-[28rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F110B]/92 via-[#1F110B]/70 to-[#1F110B]/92"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 text-center sm:px-8">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D5B387] uppercase">
            It&apos;s More Than Cake.
          </p>
          <h2 className="font-display mx-auto mt-2 max-w-2xl text-4xl leading-[1.06] font-normal tracking-wide text-[#FAF6F0] uppercase sm:text-5xl">
            MAKE SOMETHING
            <br />
            WORTH REMEMBERING.
          </h2>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#F5EFE6]/35 bg-[#2B170F]/85 px-8 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF6F0] uppercase transition-all duration-150 hover:border-[#F5EFE6] hover:bg-[#F5EFE6] hover:text-[#26150E]"
            >
              <span>Create Your Cake</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="font-script mt-6 text-xl text-[#D5B387]/90">
            Life is sweeter with cake ♡
          </p>
        </div>
      </div>

      {/* Contact Atelier & Inquiry Strip */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand & Atelier Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-display text-3xl font-semibold tracking-[0.14em] text-[#FAF6F0]">
                CAKÉ
              </span>
              <p className="mt-1 text-[11px] tracking-[0.22em] text-[#D5B387] uppercase">
                The Cake Experience
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5D7C6]/80">
                Handcrafted luxury cakes, custom tiered centerpieces, and private
                tasting consultations baked fresh to order.
              </p>

              <div className="mt-7 space-y-3 text-xs text-[#E5D7C6]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B387]" />
                  <span>14 Kala Ghoda Lane, Fort, Mumbai 400001 · Daily 9 AM – 9 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#D5B387]" />
                  <a href="tel:+919820144210" className="hover:text-[#FAF6F0]">
                    +91 98201 44210
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#D5B387]" />
                  <a href="mailto:atelier@cakeexperience.in" className="hover:text-[#FAF6F0]">
                    atelier@cakeexperience.in
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#home"
                aria-label="CAKÉ Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EFE6]/20 text-[#E5D7C6] transition-colors hover:border-[#F5EFE6] hover:text-[#FAF6F0]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#F5EFE6]/20 px-4 text-xs font-medium text-[#E5D7C6] transition-colors hover:border-[#F5EFE6] hover:text-[#FAF6F0]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>

          {/* Right Contact / Tasting Form */}
          <div className="rounded-3xl border border-[#F5EFE6]/12 bg-[#291710] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-normal text-[#FAF6F0]">
              Contact & Bespoke Consultations
            </h3>
            <p className="mt-1 text-xs text-[#E5D7C6]/75">
              Planning a wedding, milestone celebration, or corporate gifting? Write to our pastry chefs.
            </p>

            {sent ? (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#D5B387]/40 bg-[#352017] p-5 text-sm text-[#FAF6F0]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D5B387]" />
                <div>
                  <p className="font-semibold">Inquiry Received</p>
                  <p className="mt-0.5 text-xs text-[#E5D7C6]/85">
                    Our concierge team will reach out within 2 hours to confirm your tasting or order details.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-[#F5EFE6]/15 bg-[#1F110B] px-3.5 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#E5D7C6]/45 focus:border-[#D5B387] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    className="w-full rounded-xl border border-[#F5EFE6]/15 bg-[#1F110B] px-3.5 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#E5D7C6]/45 focus:border-[#D5B387] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="w-full rounded-xl border border-[#F5EFE6]/15 bg-[#1F110B] px-3.5 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#E5D7C6]/45 focus:border-[#D5B387] focus:outline-none"
                  />
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    aria-label="Event Date"
                    className="w-full rounded-xl border border-[#F5EFE6]/15 bg-[#1F110B] px-3.5 py-2.5 text-sm text-[#FAF6F0] focus:border-[#D5B387] focus:outline-none"
                  />
                </div>

                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your event, guest count, or flavor inspiration *"
                  aria-label="Message"
                  className="w-full rounded-xl border border-[#F5EFE6]/15 bg-[#1F110B] px-3.5 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#E5D7C6]/45 focus:border-[#D5B387] focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FAF6F0] px-7 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#26150E] uppercase transition-colors hover:bg-[#D5B387]"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F5EFE6]/10 pt-6 text-xs text-[#E5D7C6]/60 sm:flex-row">
          <p>© {new Date().getFullYear()} CAKÉ — The Cake Experience. Crafted fresh daily.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-[#FAF6F0]">Home</a>
            <a href="#cakes" className="hover:text-[#FAF6F0]">Menu</a>
            <a href="#about" className="hover:text-[#FAF6F0]">Craft</a>
            <a href="#reviews" className="hover:text-[#FAF6F0]">Reviews</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
