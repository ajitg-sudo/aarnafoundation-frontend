import React, { useEffect, useRef, useState } from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';

const address =
  'Gulmohar Society, Shop no -1, Near Sankalp School, Opp. Aai Mata Mandir, Patilwadi, Savarkar Nagar, Thane (W)-400606, Maharashtra';

const mapsPlace = 'https://www.google.com/maps/place/Aarna+Foundation+NGO/@19.2064423,72.9533907,17z';

const mapsEmbed =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.7425861570987!2d72.95339067520861!3d19.20644228202517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b90ce9a08baf%3A0xa15c51be089558d8!2sAarna%20Foundation%20NGO!5e0!3m2!1sen!2sin!4v1749327441787!5m2!1sen!2sin';

const whatsappLink = `https://wa.me/919594096655?text=${encodeURIComponent(
  'Hello Aarna Foundation, I would like to get in touch regarding your programs.'
)}`;

const emails = [
  'corporate@aarnafoundation.org',
  'founders@aarnafoundation.org',
];

const channels = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9594096655',
    href: 'tel:+919594096655',
    external: false,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us on WhatsApp',
    href: whatsappLink,
    external: true,
  },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/aarnafoundation/' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/aarnafoundationindia/?hl=en' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/aarna-foundation-1370aa177/?originalSubdomain=in' },
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@aarnafoundation7546/featured' },
];

const ContactSection: React.FC = () => {
  const [isMapVisible, setIsMapVisible] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = mapRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section bg-neutral-50" aria-labelledby="contact-heading">
      <div className="container-custom">
        <div className="mb-8 max-w-xl sm:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
            Contact
          </p>
          <h2 id="contact-heading" className="text-neutral-900">
            Get in Touch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Have questions about our programs or want to get involved? We typically respond within 24 hours.
          </p>
        </div>

        <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-5">
          <div className="flex flex-col rounded-3xl bg-white p-4 ring-1 ring-neutral-200 sm:p-6">
            <ul className="divide-y divide-neutral-100">
              <li>
                <div className="flex items-start gap-4 rounded-2xl px-2 py-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">
                      Email
                    </span>
                    <span className="mt-1 flex flex-col gap-1">
                      {emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="break-words text-sm font-medium text-neutral-800 transition-colors hover:text-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:text-base"
                        >
                          {email}
                        </a>
                      ))}
                    </span>
                  </span>
                </div>
              </li>
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 rounded-2xl px-2 py-4 transition-colors hover:bg-primary-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700 ring-1 ring-primary-100 transition-colors group-hover:bg-primary-600 group-hover:text-white group-hover:ring-primary-600">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block break-words text-sm font-medium text-neutral-800 sm:text-base">
                          {channel.value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto flex items-center gap-2 border-t border-neutral-100 px-2 pt-5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-500 ring-1 ring-neutral-200 transition-colors hover:bg-primary-50 hover:text-primary-700 hover:ring-primary-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex min-h-[22rem] flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200">
            <div ref={mapRef} className="relative min-h-[16rem] flex-1 bg-primary-50">
              {isMapVisible ? (
                <iframe
                  src={mapsEmbed}
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  title="Aarna Foundation Location"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-primary-800">
                  <MapPin className="mr-2 h-4 w-4" aria-hidden />
                  Map loading
                </div>
              )}
            </div>

            <a
              href={mapsPlace}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 border-t border-neutral-100 px-4 py-4 transition-colors hover:bg-primary-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 sm:px-5 sm:py-5"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">
                  Find us
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-neutral-700">
                  {address}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
