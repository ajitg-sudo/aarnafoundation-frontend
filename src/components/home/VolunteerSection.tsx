import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicAsset } from '../../lib/publicAssets';

const volunteerBenefits = [
  { title: 'Real impact', text: 'Make a tangible difference in communities.' },
  { title: 'New skills', text: 'Gain experience you can carry forward.' },
  { title: 'Shared purpose', text: 'Meet people who care about the same work.' },
  { title: 'Meaningful work', text: 'Join projects that need hands on the ground.' },
];

const VolunteerSection: React.FC = () => {
  return (
    <section className="section bg-white" aria-labelledby="volunteer-heading">
      <div className="container-custom">
        <div className="overflow-hidden rounded-3xl bg-primary-50 ring-1 ring-primary-100 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              Get involved
            </p>
            <h2 id="volunteer-heading" className="mb-4 max-w-md text-neutral-900">
              Join Our Volunteer Network
            </h2>
            <p className="mb-8 max-w-lg text-base leading-relaxed text-neutral-700 sm:text-lg">
              Volunteering with Aarna Foundation is an opportunity to be part of meaningful change.
              We welcome individuals from all backgrounds who share our commitment to a more equitable society.
            </p>

            <ul className="mb-8 grid gap-4 sm:grid-cols-2">
              {volunteerBenefits.map((benefit) => (
                <li key={benefit.title} className="border-t border-primary-200 pt-3">
                  <p className="text-sm font-semibold text-neutral-900">{benefit.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{benefit.text}</p>
                </li>
              ))}
            </ul>

            <Link to="/get-involved/volunteer" className="btn btn-primary w-fit px-6">
              Become a Volunteer
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-full">
            <img
              src={publicAsset('Ngo Images/unnamed.webp')}
              alt="Volunteers working together"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <p className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 px-4 py-3 text-sm text-neutral-800 shadow-sm backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
              <span className="block font-semibold text-primary-800">50+ volunteers</span>
              <span className="text-neutral-600">already making a difference</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VolunteerSection;
