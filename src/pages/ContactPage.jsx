import { useState } from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import siteData from '../data/site.json';
import contactData from '../data/contact.json';
import PageHero from '../components/ui/PageHero.jsx';

function getWhatsAppUrl(message, number) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const contact = siteData.contact;
  const copy = contactData;
  const page = copy.getInTouch;

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    if (!formElement.reportValidity()) return;

    const message = [
      page.whatsappFormIntro,
      `${page.nameLabel}: ${form.name}`,
      `${page.phoneFieldLabel}: ${form.phone}`,
      `${page.messageLabel}: ${form.message || page.emptyValueFallback}`,
    ].join('\n');

    window.open(
      getWhatsAppUrl(message, contact.whatsappNumber),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        intro={copy.hero.intro}
        image={copy.hero.image}
        imageAlt={copy.hero.imageAlt}
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
            <div className="lg:pt-2">
              <p className="eyebrow mb-2">
                {page.eyebrow}
              </p>
              <h2 className="h2-section text-charcoal mb-3">
                {page.titleLine1}
                <br />
                <span className="accent">{page.titleLine2}</span>
              </h2>
              <p className="intro max-w-lg mb-6">
                {page.intro}
              </p>

              <a
                href={getWhatsAppUrl(page.whatsappDefaultMessage, contact.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal transition-colors"
              >
                {page.whatsappLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="mt-8 border-t border-border">
                <div className="py-4 border-b border-border">
                  <p className="eyebrow mb-2">
                    {page.phoneLabel}
                  </p>
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-charcoal hover:text-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{contact.phone}</span>
                    {page.phoneHint && (
                      <span className="text-xs text-stone font-normal">{page.phoneHint}</span>
                    )}
                  </a>
                </div>
                <div className="py-4 border-b border-border">
                  <p className="eyebrow mb-2">
                    {page.emailLabel}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-charcoal hover:text-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold break-all"
                  >
                    <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    {contact.email}
                  </a>
                </div>
                <div className="py-4 border-b border-border">
                  <p className="eyebrow mb-3">
                    {page.hoursLabel}
                  </p>
                  <div className="space-y-2">
                    {contact.hours.map((hours) => (
                      <div
                        key={hours.days}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Clock3 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-stone">{hours.days}</span>
                        <span className="ml-auto text-right text-charcoal font-medium">{hours.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="py-4">
                  <p className="eyebrow mb-2">
                    {page.storeLabel}
                  </p>
                  <p className="flex items-start gap-2 text-sm text-charcoal leading-relaxed">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    {contact.address}
                  </p>
                  <a
                    href={contact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 ml-6 text-xs font-semibold text-charcoal underline underline-offset-4 decoration-gold hover:text-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {page.directionsLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border rounded-2xl p-5 sm:p-7 shadow-[0_8px_22px_rgba(37,37,37,0.06)]">
              <p className="eyebrow mb-2">
                {page.formEyebrow}
              </p>
              <h2 className="h2-section text-charcoal mb-2">
                {page.formTitle}
                {page.formTitleAccent && (
                  <>
                    {' '}
                    <em className="accent">{page.formTitleAccent}</em>
                  </>
                )}
              </h2>
              <p className="intro mb-6">{page.formIntro}</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-charcoal mb-1.5">
                    {page.nameRequiredLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateForm}
                    placeholder={page.namePlaceholder}
                    required
                    autoComplete="name"
                    className="w-full px-3.5 py-3 bg-ivory/70 border border-border rounded-xl text-sm text-charcoal placeholder-stone/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-charcoal mb-1.5">
                    {page.phoneRequiredLabel}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateForm}
                    placeholder={page.phonePlaceholder}
                    required
                    pattern={copy.form.phonePattern}
                    title={copy.form.phonePatternMessage}
                    autoComplete="tel"
                    className="w-full px-3.5 py-3 bg-ivory/70 border border-border rounded-xl text-sm text-charcoal placeholder-stone/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-charcoal mb-1.5">
                    {page.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={updateForm}
                    placeholder={page.messagePlaceholder}
                    className="w-full px-3.5 py-3 bg-ivory/70 border border-border rounded-xl text-sm text-charcoal placeholder-stone/70 resize-y focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus:border-gold"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-charcoal text-white rounded-full text-sm font-semibold hover:bg-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal transition-colors"
                >
                  {page.sendLabel}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <p className="text-xs text-stone leading-relaxed">{page.note}</p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
