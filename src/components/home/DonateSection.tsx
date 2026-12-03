import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, Heart, Landmark, School, Utensils } from 'lucide-react';

const donationOptions = [
  {
    icon: School,
    title: 'Education Program',
    description: 'Support education initiatives for underprivileged children.',
  },
  {
    icon: Activity,
    title: 'Healthcare Program',
    description: 'Help provide medical services to communities in need.',
  },
  {
    icon: Utensils,
    title: 'Nutrition Program',
    description: 'Ensure nutritious meals for children in our care.',
  },
  {
    icon: Landmark,
    title: 'Women Empowerment',
    description: 'Empower women through education, skill training, and health awareness.',
  },
];

const DonateSection: React.FC = () => {
  const reduce = Boolean(useReducedMotion());

  return (
    <section className="section bg-primary-50">
      <div className="container-custom">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-primary-100 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700 px-6 py-10 text-white sm:px-10 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <Heart className="h-6 w-6 fill-current" aria-hidden />
              </span>
              <h2 className="mb-4 max-w-md text-white">Make a Difference Today</h2>
              <p className="mb-8 max-w-md text-base text-white/90 sm:text-lg">
                Your contribution, no matter the size, can transform lives and communities.
                Choose where you would like your donation to make an impact.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/donate/monetary"
                  className="btn w-full bg-white text-primary-700 hover:bg-primary-50 focus:ring-white sm:w-auto"
                >
                  Donate Now
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Link>
                <Link
                  to="/donate/in-kind"
                  className="btn w-full border border-white/40 text-white hover:bg-white/10 focus:ring-white sm:w-auto"
                >
                  Give In-Kind
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2">
            {donationOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={option.title}
                  className="flex h-full flex-col border-primary-100 p-6 sm:p-7 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: reduce ? 0.01 : 0.45, delay: reduce ? 0 : index * 0.06 }}
                >
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 ring-1 ring-primary-100">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-neutral-900">{option.title}</h3>
                  <p className="mb-5 flex-grow text-sm leading-relaxed text-neutral-600">
                    {option.description}
                  </p>
                  <Link
                    to="/donate/monetary"
                    className="inline-flex w-fit items-center text-sm font-medium text-primary-700 transition-colors hover:text-primary-800"
                  >
                    Donate
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
