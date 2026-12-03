import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Activity } from 'lucide-react';
import { withFreeGlow } from '../ui/FreeGlowText';
import { publicAsset } from '../../lib/publicAssets';

const ProgramsSection: React.FC = () => {
  const programs = [
    {
      id: 'free-ambulance-seva',
      icon: (
        <img
          src="/Ngo Images/Free Ambulance Icon.svg"
          alt="Ambulance icon"
          className="h-7 w-9 object-contain"
        />
      ),
      title: 'Free Ambulance Seva',
      description: 'A new initiative to make emergency ambulance support available without financial delay for families in crisis.',
      image: publicAsset('new-img/ambulance-seva/Aarna Foundation Ambulance Collage.png'),
      link: '/free-ambulance-seva',
    },
    {
      id: 'Vidyadaan',
      icon: <BookOpen className="h-6 w-6 text-primary-500" />,
      title: 'Vidyadaan',
      description: 'Providing access to quality education, school supplies, and learning support for underprivileged children.',
      image: 'Ngo Images/Vidyadaan.webp',
      link: '/programs#Vidyadaan',
    },
    {
      id: 'Jeevan Daan',
      icon: <Activity className="h-6 w-6 text-primary-500" />,
      title: 'Jeevan Daan',
      description: 'Distributing nutritious meals to the hungry, homeless, and those in crisis.',
      image: 'Ngo Images/Jeevandaan1.webp',
      link: '/programs#Jeevan Daan',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="section bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="mb-4 text-neutral-900">Our Programs</h2>
          <p className="text-neutral-600 text-lg">
            Through our diverse programs, we address the most pressing needs of communities
            across India, creating lasting impact and positive change.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {programs.map((program) => (
            <motion.div 
              key={program.id}
              className="card group h-full flex flex-col"
              variants={cardVariants}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center mb-3">
                  {program.icon}
                  <h3 className="text-xl font-semibold ml-2">
                    {program.id === 'free-ambulance-seva'
                      ? withFreeGlow(program.title)
                      : program.title}
                  </h3>
                </div>
                <p className="text-neutral-600 mb-4 flex-grow">{program.description}</p>
                <Link
                  to={program.link}
                  className="btn btn-primary mt-auto w-fit px-5"
                >
                  Learn More
                  <ArrowRight size={18} className="ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link to="/programs" className="btn btn-primary px-8">
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
