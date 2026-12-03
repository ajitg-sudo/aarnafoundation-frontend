import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-x-clip">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("Ngo Images/IMG-20250525-WA0005.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-neutral-900/70"></div>
      </div>

      <div className="container-custom relative z-10 py-20 min-w-0">
        <div className="max-w-3xl min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white mb-6 break-words"
          >
            Transforming Lives Through, <br />
            <span className="text-shine-primary">Education, Empowerment & Nourishment</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl"
          >
            We’re committed to uplifting underprivileged communities by providing education, empowering women, distributing food, and saving lives through our Jeevan Daan initiative.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full"
          >

            <Link 
              to="/programs" 
              className="btn bg-white text-primary-600 hover:bg-neutral-100 text-base px-8 py-3 w-full sm:w-auto justify-center"
            >
              Our Programs
            </Link>
            <Link
              to="/free-ambulance-seva"
              className="btn bg-white text-red-700 hover:bg-red-50 text-base px-8 py-3 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Free Ambulance Seva
              <img
                src="/Ngo Images/Free Ambulance Icon.svg"
                alt="Ambulance icon"
                className="ml-2 h-7 w-9 object-contain shrink-0"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <div className="flex flex-col items-center">
          <span className="text-white text-sm mb-2">Scroll to explore</span>
          <div className="w-[2px] h-12 bg-white/30 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 right-0 bottom-0 bg-white"
              initial={{ y: "-100%" }}
              animate={{ y: "100%" }}
              transition={{ 
                repeat: Infinity, 
                duration: 1.5,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
