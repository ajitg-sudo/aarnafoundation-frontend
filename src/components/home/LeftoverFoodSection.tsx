import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicAsset } from '../../lib/publicAssets';

const LeftoverFoodSection: React.FC = () => {
  return (
    <section className="section bg-white" aria-labelledby="leftover-food-heading">
      <div className="container-custom">
        <div className="overflow-hidden rounded-3xl bg-primary-50 ring-1 ring-primary-100 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              Food initiative
            </p>
            <h2 id="leftover-food-heading" className="mb-3 max-w-xl text-neutral-900">
              Leftover Food – Turning Surplus into Smiles
            </h2>
            <p className="mb-5 text-base font-medium text-primary-800 sm:text-lg">
              Every Meal Matters. Every Contribution Makes a Difference.
            </p>

            <div className="mb-8 max-w-xl space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                At Aarna Foundation, we believe that no food should go to waste when someone is in
                need of a meal. Our Leftover Food Initiative focuses on collecting safe, fresh, and
                untouched surplus food from households, restaurants, hotels, events, and other
                sources, and distributing it to underprivileged individuals and families.
              </p>
              <p>
                Through this initiative, we aim to bridge the gap between food surplus and hunger by
                ensuring that perfectly good food reaches people who need it most. What may be
                leftover for some can become a valuable meal for someone else.
              </p>
            </div>

            <Link to="/programs#Leftover Food" className="btn btn-primary w-fit px-6">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-full">
            <img
              src={publicAsset('new-img/annadaan/opt/sharing-rations.jpg')}
              alt="Surplus food being shared with people in need"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeftoverFoodSection;
