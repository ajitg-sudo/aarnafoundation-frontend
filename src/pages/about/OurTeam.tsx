import { motion, useReducedMotion } from 'framer-motion';
import PageHero from '../../components/about/PageHero';
import { teamMembers } from '../../data/aboutContent';

const ease = [0.22, 1, 0.36, 1] as const;

export default function OurTeam() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.01 : 0.7, ease },
    },
  };

  const fadeSide = (_fromLeft: boolean) => ({
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.01 : 0.75, ease },
    },
  });

  return (
    <>
      <PageHero
        title="Our Team"
        subtitle="Meet the dedicated leaders who guide our mission and drive meaningful impact."
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary-50/40 to-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 18%, rgba(0,175,145,0.12), transparent 42%), radial-gradient(circle at 88% 72%, rgba(255,183,102,0.12), transparent 40%)',
          }}
        />

        <div className="container-custom relative section">
          <div className="space-y-12 md:space-y-16 lg:space-y-20">
            {teamMembers.map((member, index) => {
              const imageLeft = index % 2 === 0;

              return (
                <motion.article
                  key={member.id}
                  className="relative"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                >
                  <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Portrait */}
                    <motion.div
                      className={`relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-md ${
                        imageLeft ? 'lg:order-1 lg:justify-self-start' : 'lg:order-2 lg:justify-self-end'
                      }`}
                      variants={fadeSide(imageLeft)}
                    >
                      <div
                        className={`absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-primary-200/70 via-primary-100/40 to-secondary-200/50 blur-[1px] sm:-inset-4 ${
                          imageLeft ? 'rotate-[-2deg]' : 'rotate-[2deg]'
                        }`}
                        aria-hidden
                      />
                      <div
                        className={`absolute -bottom-4 ${
                          imageLeft ? '-right-3 sm:-right-5' : '-left-3 sm:-left-5'
                        } h-24 w-24 rounded-full bg-primary-400/20 blur-2xl sm:h-32 sm:w-32`}
                        aria-hidden
                      />
                      <div
                        className={`absolute -top-3 ${
                          imageLeft ? '-left-2 sm:-left-4' : '-right-2 sm:-right-4'
                        } h-16 w-16 rounded-full border border-primary-300/50 sm:h-20 sm:w-20`}
                        aria-hidden
                      />

                      <motion.div
                        className="group relative overflow-hidden rounded-[1.5rem] bg-neutral-100 shadow-[0_20px_50px_-24px_rgba(0,70,59,0.45)] ring-1 ring-white/80"
                        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/55 via-transparent to-transparent opacity-90" />
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-200">
                            {member.role}
                          </p>
                          <p className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                            {member.name}
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Copy */}
                    <motion.div
                      className={`lg:col-span-7 ${imageLeft ? 'lg:order-2' : 'lg:order-1'}`}
                      variants={fadeSide(!imageLeft)}
                    >
                      <div className="relative rounded-[1.5rem] border border-primary-100/80 bg-white/80 p-6 shadow-[0_12px_40px_-28px_rgba(0,70,59,0.35)] backdrop-blur-sm sm:p-8 lg:p-10">
                        <div
                          className="absolute top-0 left-6 h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-secondary-400 sm:left-8"
                          aria-hidden
                        />

                        <span className="mb-4 inline-flex items-center rounded-full bg-primary-50 px-3.5 py-1 text-sm font-medium text-primary-700 ring-1 ring-primary-100">
                          {member.role}
                        </span>

                        <h3 className="mb-4 text-2xl font-semibold text-neutral-900 md:text-3xl lg:text-[2rem]">
                          {member.name}
                        </h3>

                        <div className="mb-5 h-px w-16 bg-gradient-to-r from-primary-400 to-transparent" aria-hidden />

                        <p className="text-base leading-relaxed text-neutral-700 md:text-[1.05rem] md:leading-8">
                          {member.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
