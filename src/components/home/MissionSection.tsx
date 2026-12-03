import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Apple, BookOpen, Handshake, Users } from 'lucide-react';
import { visionMission } from '../../data/aboutContent';

const values = [
  {
    icon: BookOpen,
    title: 'Education',
    description: 'We provide education to underprivileged and marginalized communities across India.',
  },
  {
    icon: Handshake,
    title: 'Empowerment',
    description: 'We support women’s growth through education, skills, and health access programs.',
  },
  {
    icon: Apple,
    title: 'Nutrition',
    description: 'We deliver meals and care to those facing illness and hunger.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We believe in the power of collective action and community leadership.',
  },
];

const MissionSection: React.FC = () => {
  const reduce = Boolean(useReducedMotion());

  return (
    <section className="section bg-white" aria-labelledby="vision-heading">
      <div className="container-custom">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              Our purpose
            </p>
            <h2 id="vision-heading" className="mb-5 max-w-xl text-neutral-900">
              Our Vision
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl">
              {visionMission.vision}
            </p>
          </div>
          <p className="border-l-2 border-primary-500 pl-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Four commitments shape every classroom, meal, and community we serve.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl bg-primary-100 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.li
                key={value.title}
                className="bg-white p-6 sm:p-7"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: reduce ? 0.01 : 0.4, delay: reduce ? 0 : index * 0.05 }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-widest text-primary-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-neutral-900">{value.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{value.description}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default MissionSection;
