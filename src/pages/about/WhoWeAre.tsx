import { motion } from 'framer-motion';
import { Award, Users } from 'lucide-react';
import JourneyTimeline from '../../components/about/JourneyTimeline';
import PageHero from '../../components/about/PageHero';
import { ourStory, visionMission } from '../../data/aboutContent';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function WhoWeAre() {
  return (
    <>
      <PageHero
        title="Who We Are"
        subtitle="Our story, purpose, and the path we have taken to serve communities across India."
      />

      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="order-2 lg:order-1"
            >
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">
                Our Story
              </span>
              <h2 className="text-neutral-900 mb-6">Building hope through action</h2>
              <div className="space-y-4">
                {ourStory.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-neutral-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="order-1 lg:order-2"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-neutral-200/80">
                <img
                  src={ourStory.image}
                  alt={ourStory.imageAlt}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-primary-50">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <span className="inline-block text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">
              Purpose
            </span>
            <h2 className="text-primary-700 mb-4">Our Vision & Mission</h2>
            <p className="text-neutral-600 text-lg">
              Guided by compassion and commitment, we work to uplift the most vulnerable.
            </p>
          </motion.div>

          <div className="space-y-6 lg:space-y-8">
            <motion.article
              className="bg-white p-8 rounded-2xl shadow-sm border border-primary-100 hover:shadow-md transition-shadow"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="bg-primary-100 p-3.5 rounded-xl inline-flex mb-5">
                <Users className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-neutral-900">Our Vision</h3>
              <p className="text-neutral-700 text-lg leading-relaxed max-w-4xl">
                {visionMission.vision}
              </p>
            </motion.article>

            <motion.article
              className="bg-white p-8 rounded-2xl shadow-sm border border-primary-100 hover:shadow-md transition-shadow"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="bg-primary-100 p-3.5 rounded-xl inline-flex mb-5">
                <Award className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-6 text-neutral-900">Our Mission</h3>
              <ul className="grid gap-4 sm:gap-5">
                {visionMission.missionPoints.map((point) => (
                  <li
                    key={point.slice(0, 40)}
                    className="flex items-start gap-3.5 rounded-xl bg-primary-50/70 px-4 py-3.5 text-neutral-700"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-primary-500 to-primary-600"
                      aria-hidden
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      <JourneyTimeline />
    </>
  );
}
