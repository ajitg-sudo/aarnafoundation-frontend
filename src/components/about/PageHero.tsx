import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  actions?: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHero({
  title,
  subtitle,
  eyebrow = 'Aarna Foundation',
  actions,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-hero-title"
      className="relative isolate flex min-h-[50vh] items-center overflow-hidden pt-24 md:min-h-[55vh] md:pt-28"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_40%)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-primary-300/20 blur-3xl"
      />

      <div className="container-custom py-12 text-center md:py-16">
        <motion.p
          className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-50 ring-1 ring-white/20 backdrop-blur"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
          {eyebrow}
        </motion.p>

        <motion.h1
          id="page-hero-title"
          className="mx-auto mb-5 max-w-4xl text-balance text-white"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
        >
          {title}
        </motion.h1>

        <motion.p
          className={`mx-auto max-w-3xl text-lg text-white/90 md:text-xl ${actions ? 'mb-8' : ''}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease }}
        >
          {subtitle}
        </motion.p>

        {actions ? (
          <motion.div
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
          >
            {actions}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
