import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { BookOpen, Handshake, Leaf, Users, Utensils } from 'lucide-react';
import { impactGlance } from '../../data/aboutContent';

const statIcons = [BookOpen, Users, Handshake, Leaf];

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.08, duration: 0.5 },
  }),
};

function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion || target === 0) {
      setCurrent(target);
      return;
    }

    const duration = 1800;
    let start: number | null = null;
    let frame = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, prefersReducedMotion, target]);

  const shown = match ? `${current}${suffix}` : value;

  return (
    <p ref={ref} className={`inline-grid ${className ?? ''}`} aria-label={value}>
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {value}
      </span>
      <span className="col-start-1 row-start-1 tabular-nums" aria-hidden>
        {shown}
      </span>
    </p>
  );
}

const ImpactSection = () => {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 py-14 sm:py-16 lg:py-20"
      aria-labelledby="impact-glance-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_42%)]" />
      <div className="container-custom relative">
        <motion.div
          className="mx-auto mb-8 max-w-3xl text-center md:mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeIn}
          custom={0}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-200 sm:text-sm">
            {impactGlance.eyebrow}
          </p>
          <h2 id="impact-glance-heading" className="text-white">
            {impactGlance.title}
          </h2>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {impactGlance.stats.map((item, index) => {
            const Icon = statIcons[index];

            return (
              <motion.article
                key={item.label}
                className="flex min-h-[10.5rem] flex-col items-center justify-center rounded-2xl bg-white px-6 py-7 text-center shadow-[0_12px_28px_rgba(0,35,30,0.18)] sm:px-7 sm:py-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeIn}
                custom={index + 1}
              >
                <Icon className="mb-3 h-8 w-8 text-secondary-600" aria-hidden />
                <CountUp
                  value={item.value}
                  className="font-display text-3xl font-bold leading-none tracking-tight text-primary-700 sm:text-4xl"
                />
                <p className="mt-3 max-w-[16rem] text-sm leading-snug text-secondary-700 sm:text-[15px]">
                  {item.label}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mx-auto mt-4 max-w-4xl rounded-2xl bg-white px-6 py-7 text-center shadow-[0_12px_28px_rgba(0,35,30,0.18)] ring-1 ring-white sm:mt-5 sm:px-8 sm:py-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          custom={5}
        >
          <Utensils className="mx-auto mb-3 h-8 w-8 text-secondary-600" aria-hidden />
          <CountUp
            value={impactGlance.highlight.value}
            className="font-display text-4xl font-bold leading-none tracking-tight text-primary-700 sm:text-5xl"
          />
          <p className="mt-3 text-lg font-medium text-secondary-700 sm:text-xl">
            {impactGlance.highlight.label}
          </p>
        </motion.div>

        <motion.div
          className="mx-auto mt-8 max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeIn}
          custom={6}
        >
          <p className="text-base italic text-white/90 sm:text-lg">{impactGlance.note}</p>
          <p className="mt-2 text-sm font-medium text-secondary-200 sm:text-base">{impactGlance.credit}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;
