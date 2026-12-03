import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white pt-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:gap-8 lg:grid-cols-4">
          {/* Organization Info */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <span className="ml-2 font-display font-bold text-xl">Aarna Foundation</span>
            </div>
            <p className="text-neutral-300 mb-4">
              Empowering communities and transforming lives through education, 
              healthcare, and sustainable development initiatives across India.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/aarnafoundation/" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/aarnafoundationindia/?hl=en" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aarna-foundation-1370aa177/?originalSubdomain=in" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.youtube.com/@aarnafoundation7546/featured" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-neutral-300 hover:text-primary-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about-us" className="text-neutral-300 hover:text-primary-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/about-us/who-we-are" className="text-neutral-300 hover:text-primary-400 transition-colors">Who We Are</Link>
              </li>
              <li>
                <Link to="/about-us/our-team" className="text-neutral-300 hover:text-primary-400 transition-colors">Our Team</Link>
              </li>
              <li>
                <Link to="/programs" className="text-neutral-300 hover:text-primary-400 transition-colors">Our Programs</Link>
              </li>
              <li>
                <Link to="/csr" className="text-neutral-300 hover:text-primary-400 transition-colors">CSR</Link>
              </li>
              <li>
                <Link to="/blog" className="text-neutral-300 hover:text-primary-400 transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-neutral-300 hover:text-primary-400 transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/get-involved/intern" className="text-neutral-300 hover:text-primary-400 transition-colors">Intern</Link>
              </li>
              <li>
                <Link to="/get-involved/volunteer" className="text-neutral-300 hover:text-primary-400 transition-colors">Volunteer</Link>
              </li>
              <li>
                <Link to="/donate/monetary" className="text-neutral-300 hover:text-primary-400 transition-colors">Monetary Donation</Link>
              </li>
              <li>
                <Link to="/donate/in-kind" className="text-neutral-300 hover:text-primary-400 transition-colors">In-Kind Donation</Link>
              </li>
              <li>
                <Link to="/tax-exemption" className="text-neutral-300 hover:text-primary-400 transition-colors">Tax Exemption</Link>
              </li>
              <li>
                <Link to="/free-ambulance-seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Free Ambulance Seva</Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="min-w-0">
            <h3 className="text-lg font-semibold mb-4">Our Programs</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/free-ambulance-seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Free Ambulance Seva</Link>
              </li>
              <li>
                <Link to="/programs#Vidyadaan" className="text-neutral-300 hover:text-primary-400 transition-colors">Vidyadaan</Link>
              </li>
              <li>
                <Link to="/programs#Jeevan-Daan" className="text-neutral-300 hover:text-primary-400 transition-colors">Jeevan Daan</Link>
              </li>
              <li>
                <Link to="/programs#Anndaan" className="text-neutral-300 hover:text-primary-400 transition-colors">Ann Daan</Link>
              </li>
              <li>
                <Link to="/programs#Leftover Food" className="text-neutral-300 hover:text-primary-400 transition-colors">Leftover Food</Link>
              </li>
              <li>
                <Link to="/programs#Women-Empowerment" className="text-neutral-300 hover:text-primary-400 transition-colors">Women Empowerment</Link>
              </li>
              <li>
                <Link to="/programs#Swachhta-Seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Swachhta Seva</Link>
              </li>
              <li>
                <Link to="/programs#donation-drive" className="text-neutral-300 hover:text-primary-400 transition-colors">Donation Drive</Link>
              </li>
              <li>
                <Link to="/programs#School-Bachao" className="text-neutral-300 hover:text-primary-400 transition-colors">School Bachao</Link>
              </li>
              <li>
                <Link to="/programs#Celebrate-Your-Birthday" className="text-neutral-300 hover:text-primary-400 transition-colors">Celebrate Your Birthday</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="text-primary-500 mr-2 mt-1 flex-shrink-0" />
                <span className="text-neutral-300">
                  Gulmohar Society, Shop no -1, Near Sankalp School, Opp. Aai Mata Mandir, Patilwadi, Savarkar Nagar,<br />
                  Thane (W)-400606. Maharashtra
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-primary-500 mr-2 flex-shrink-0" />
                <a href="tel:+911234567890" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  +91 9594096655
                </a>
              </li>
              <li className="flex items-start">
                <Mail size={20} className="text-primary-500 mr-2 mt-1 flex-shrink-0" />
                <span className="flex flex-col gap-1">
                  <a href="mailto:corporate@aarnafoundation.org" className="text-neutral-300 hover:text-primary-400 transition-colors">
                    corporate@aarnafoundation.org
                  </a>
                  <a href="mailto:founders@aarnafoundation.org" className="text-neutral-300 hover:text-primary-400 transition-colors">
                    founders@aarnafoundation.org
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      <div className="relative mt-12">
        <div className="relative overflow-hidden border-y border-white/15 bg-primary-700/35 pb-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-white/[0.05] to-primary-900/20" />
          <div className="pointer-events-none absolute -left-16 top-1/2 h-40 w-72 -translate-y-1/2 rounded-full bg-primary-300/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 top-1/2 h-40 w-72 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
     
            <p
              aria-hidden
              className="select-none whitespace-nowrap py-8 text-center font-display font-semibold uppercase leading-none tracking-[0.04em] text-white/40 text-[clamp(1.15rem,4.6vw,6.25rem)] [text-shadow:0_1px_0_rgba(255,255,255,0.16)] sm:py-10 md:py-12"
            >
              Aarna Foundation
            </p>
          </div>

          <div className="relative border-t border-white/20">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="absolute left-1/2 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-primary-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-200"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <p className="py-6 text-center text-sm text-neutral-400">
          © 2025 Aarna Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
};


export default Footer;
