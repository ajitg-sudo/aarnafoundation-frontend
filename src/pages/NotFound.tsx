import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowRight } from 'lucide-react';

const links = [
  { to: '/programs', label: 'Our Programs' },
  { to: '/about-us', label: 'About Us' },
  { to: '/donate/monetary', label: 'Donate' },
];

export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found | Aarna Foundation';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_42%)]" />

      <div className="container-custom relative z-10">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary-200">
            Error 404
          </p>
          <p className="mt-4 font-display text-7xl font-bold leading-none tracking-tight text-white sm:text-8xl">
            404
          </p>
          <h1 className="mt-6 text-3xl text-white sm:text-4xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
            This page does not exist or may have moved. Head back home, or choose one of the pages below.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn btn-secondary px-6 py-3">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/programs"
              className="btn border border-white/30 bg-white/10 px-6 py-3 text-white hover:bg-white/20 focus:ring-white"
            >
              Explore Programs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <nav aria-label="Helpful links" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-secondary-100 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
