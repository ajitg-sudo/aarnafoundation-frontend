import { motion } from 'framer-motion';
import ApplicationForm from '../../components/forms/ApplicationForm';
import PageHero from '../../components/about/PageHero';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Volunteer = () => {
  return (
    <div className="scroll-smooth">
      <PageHero
        title="Volunteer"
        subtitle="Make a difference in your community. Fill in the form below — it only takes a few minutes."
      />

      <section className="section bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <ApplicationForm formType="volunteer" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
