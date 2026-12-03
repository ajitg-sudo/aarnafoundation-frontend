import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users } from 'lucide-react';
import PageHero from '../components/about/PageHero';
import ImpactSection from '../components/home/ImpactSection';
import { aboutOverview, aboutSubPages } from '../data/aboutContent';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const pageIcons = {
  'Who We Are': BookOpen,
  'Our Team': Users,
};

export default function About() {
  return (
    <>
      <PageHero
        title="About Aarna Foundation"
        subtitle={aboutOverview.tagline}
        actions={
          <>
            <Link to="/about-us/who-we-are" className="btn w-full bg-white text-primary-700 hover:bg-primary-50 sm:w-auto">
              Who We Are
            </Link>
            <Link
              to="/about-us/our-team"
              className="btn w-full border border-white/40 text-white hover:bg-white/10 sm:w-auto"
            >
              Meet Our Team
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <p className="text-lg md:text-xl text-neutral-700 leading-relaxed">
              {aboutOverview.intro}
            </p>
          </motion.div>
        </div>
      </section>

      <ImpactSection />

      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-3">Explore More About Us</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Learn about our journey, values, and the people behind our work.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {aboutSubPages.map((page) => {
              const Icon = pageIcons[page.title as keyof typeof pageIcons];

              return (
                <motion.div
                  key={page.path}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                >
                  <Link
                    to={page.path}
                    className="group block h-full rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-50 text-primary-600 mb-5 group-hover:bg-primary-100 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-primary-700 transition-colors">
                      {page.title}
                    </h3>
                    <p className="text-neutral-600 mb-5">{page.description}</p>
                    <span className="inline-flex items-center gap-2 text-primary-600 font-medium">
                      Read more
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
