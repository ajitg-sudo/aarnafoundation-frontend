import React from 'react';
import Hero from '../components/home/Hero';
import MissionSection from '../components/home/MissionSection';
import ImpactSection from '../components/home/ImpactSection';
import ProgramsSection from '../components/home/ProgramsSection';
import LeftoverFoodSection from '../components/home/LeftoverFoodSection';
import TeamSection from '../components/home/TeamSection';
import GalleryPreview from '../components/home/GalleryPreview';
import DonateSection from '../components/home/DonateSection';
import VolunteerSection from '../components/home/VolunteerSection';
import InternSection from '../components/home/InternSection';
import ContactSection from '../components/home/ContactSection';
import Clients from '../components/home/Clients';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <MissionSection />
      <ImpactSection />
      <ProgramsSection />
      <LeftoverFoodSection />
      <TeamSection />
      <GalleryPreview />
      <VolunteerSection />
      <InternSection />
      <DonateSection />
      <Clients/>
      <ContactSection />
    </>
  );
};

export default Home;