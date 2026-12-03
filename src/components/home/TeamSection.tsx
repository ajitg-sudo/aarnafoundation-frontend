import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { publicAsset } from '../../lib/publicAssets';

const teamMembers = [
  {
    name: 'Shweta Pramod Saroj',
    position: 'Founder',
    image: publicAsset('Ngo Images/Founder image.webp'),
  },
  {
    name: 'Sunny Saroj',
    position: 'Director',
    image: publicAsset('Ngo Images/Secretory image.webp'),
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const TeamSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.65,
        delay: prefersReducedMotion ? 0 : delay,
        ease,
      },
    },
  });

  const cardVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 36, scale: prefersReducedMotion ? 1 : 0.97 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.7,
        delay: prefersReducedMotion ? 0 : 0.12 + i * 0.12,
        ease,
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary-50/35 to-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(0,175,145,0.1), transparent 40%), radial-gradient(circle at 82% 75%, rgba(255,183,102,0.1), transparent 38%)',
        }}
        aria-hidden
      />

      <div className="container-custom relative section">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp(0)}
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-primary-600">
            Leadership
          </span>
          <h2 className="mb-4 text-neutral-900">Our Leadership Team</h2>
          <p className="text-lg text-neutral-600">
            Meet the dedicated individuals who guide our mission and drive our impact.
          </p>
        </motion.div>

        {/* Constrained width so portraits stay proportional on large screens */}
        <div className="mx-auto grid max-w-sm gap-7 sm:max-w-md md:max-w-3xl md:grid-cols-2 md:gap-8 lg:max-w-4xl lg:gap-10">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.name}
              className="group relative"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={cardVariants}
            >
              <div
                className={`pointer-events-none absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-primary-200/60 via-transparent to-secondary-200/50 opacity-70 blur-[1px] transition-opacity duration-500 group-hover:opacity-100 sm:-inset-2.5 ${
                  index % 2 === 0 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]'
                }`}
                aria-hidden
              />

              <Link
                to="/about-us/our-team"
                className="relative block overflow-hidden rounded-[1.35rem] bg-neutral-100 shadow-[0_18px_45px_-28px_rgba(0,70,59,0.5)] ring-1 ring-white/80 transition-shadow duration-500 hover:shadow-[0_24px_55px_-24px_rgba(0,70,59,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                aria-label={`Learn more about ${member.name}`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    loading="lazy"
                    width={480}
                    height={640}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/15 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary-200">
                      {member.position}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                      {member.name}
                    </h3>

                    <span className="mt-3 inline-flex translate-y-2 items-center gap-1.5 text-sm font-medium text-white/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View profile
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-10 flex justify-center md:mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp(0.2)}
        >
          <Link
            to="/about-us/our-team"
            className="group inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary-500/25 transition-all duration-300 hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            Meet the full team
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
