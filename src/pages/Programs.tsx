import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  BookOpen,
  Activity,
  Users,
  Apple,
  Recycle,
  Gift,
  Puzzle,
  Building2,
  Shirt,
  UtensilsCrossed,
  Heart,
  ChevronRight,
  Pencil,
  MonitorSmartphone,
  Home,
  Sofa,
  Stethoscope,
} from 'lucide-react';
import { publicAsset } from '../lib/publicAssets';

const ease = [0.22, 1, 0.36, 1] as const;

/** Curated program photos for the hero collage (Gallery-style fan). */
const programHeroCovers = [
  publicAsset('Ngo Images/Vidyadaan.webp'),
  publicAsset('Ngo Images/anndan02.webp'),
  publicAsset('Ngo Images/EmpowerHer.jpg'),
  publicAsset('new-img/toy-distribution/opt/kids-gathering.jpg'),
  publicAsset('Ngo Images/Clean project2.webp'),
  publicAsset('Ngo Images/Bday1.webp'),
];

type ProgramHeroSlot = {
  className: string;
  rotate: number;
  delay: number;
  floatDelay: string;
  start: number;
};

const programHeroSlots: ProgramHeroSlot[] = [
  {
    className: 'left-[2%] top-[18%] z-[1] w-[28%] sm:left-[4%] sm:w-[24%]',
    rotate: -14,
    delay: 0,
    floatDelay: '0s',
    start: 0,
  },
  {
    className: 'left-[18%] top-[6%] z-[2] w-[30%] sm:left-[20%] sm:w-[26%]',
    rotate: -7,
    delay: 0.08,
    floatDelay: '0.4s',
    start: 1,
  },
  {
    className: 'left-[35%] top-0 z-[4] w-[32%] sm:w-[28%]',
    rotate: 2,
    delay: 0.16,
    floatDelay: '0.8s',
    start: 2,
  },
  {
    className: 'right-[18%] top-[6%] z-[3] w-[30%] sm:right-[20%] sm:w-[26%]',
    rotate: 8,
    delay: 0.24,
    floatDelay: '1.2s',
    start: 3,
  },
  {
    className: 'right-[2%] top-[18%] z-[1] w-[28%] sm:right-[4%] sm:w-[24%]',
    rotate: 14,
    delay: 0.32,
    floatDelay: '1.6s',
    start: 4,
  },
  {
    className: 'left-[42%] bottom-0 z-[5] hidden w-[26%] sm:block',
    rotate: -3,
    delay: 0.4,
    floatDelay: '0.6s',
    start: 5,
  },
];

function slideFromSide(_fromLeft: boolean, reduced: boolean | null): Variants {
  return {
    hidden: {
      opacity: 0,
      y: reduced ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0.01 : 0.75,
        ease,
      },
    },
  };
}

const donationDriveCommon = {
  title: 'DECLUTTER FOR A CAUSE — Old is Gold for Someone in Need',
  description:
    "Join Aarna Foundation's sustainable donation drive. We collect old and new clothes, toys, stationery, home appliances, medical appliances, and electronic items, etc. in working condition. Every donation is sorted, cleaned, and directly delivered to 1000+ underprivileged beneficiaries in Mumbai — giving your items a second life and purpose, with 80G receipt and impact report.",
  highlights: [
    'Clothes, toys, stationery, home appliances, medical appliances, electronics, and more — in working condition',
    'Every donation is sorted, cleaned, and delivered to 1000+ underprivileged beneficiaries in Mumbai',
    '80G receipt and impact report provided',
  ],
};

const donationCategories = [
  { id: 'toys', label: 'Toys', icon: Puzzle },
  { id: 'clothes', label: 'Clothes', icon: Shirt },
  { id: 'stationery', label: 'Stationery', icon: Pencil },
  { id: 'utensils', label: 'Utensils', icon: UtensilsCrossed },
  { id: 'electronics', label: 'Electronics', icon: MonitorSmartphone },
  { id: 'home-appliances', label: 'Home Appliances', icon: Home },
  { id: 'furniture', label: 'Furniture', icon: Sofa },
  { id: 'medical-equipment', label: 'Medical Equipment', icon: Stethoscope },
];

const toyDonationFrames = [
  {
    src: '/new-img/toy-distribution/opt/kids-gathering.jpg',
    alt: 'Children and volunteers gathered during a toy donation drive',
    width: 1280,
    height: 963,
    sizes: '(min-width: 1024px) 28rem, (min-width: 640px) 55vw, 100vw',
    position: 'object-[center_42%]',
    frame:
      'col-span-2 aspect-[16/10] sm:col-span-4 sm:col-start-1 sm:row-span-4 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/toy-distribution/opt/volunteer-child.jpg',
    alt: 'A volunteer sharing a toy with a child',
    width: 720,
    height: 1280,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_28%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/toy-distribution/opt/holding-toys.jpg',
    alt: 'Children holding donated toys after the distribution',
    width: 720,
    height: 960,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_30%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/toy-distribution/opt/toy-handout.jpg',
    alt: 'Toys being handed out during a community donation drive',
    width: 900,
    height: 677,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-center',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-1 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/toy-distribution/opt/group-smiles.jpg',
    alt: 'Children smiling with toys received at the drive',
    width: 900,
    height: 677,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-[center_40%]',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-3 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/toy-distribution/opt/sharing-moment.jpg',
    alt: 'A sharing moment between a volunteer and children at the toy drive',
    width: 900,
    height: 677,
    sizes: '(min-width: 640px) 18vw, 100vw',
    position: 'object-center',
    frame:
      'col-span-2 aspect-[16/9] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
];

const DonationDriveSection: React.FC<{ slideVariants: Variants; imageOnLeft?: boolean }> = ({
  slideVariants,
  imageOnLeft = false,
}) => {
  return (
    <motion.div
      id="donation-drive"
      className="scroll-mt-32"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '-40px' }}
      variants={slideVariants}
    >
      <div className="rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50/80 via-white to-neutral-50 p-6 md:p-10 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white shadow-md">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-neutral-900">Donation Drive</h3>
              <p className="text-neutral-600 text-sm md:text-base">
                Declutter for a cause — old is gold for someone in need.
              </p>
            </div>
          </div>
          <Link to="/donate/in-kind" className="btn btn-primary self-start md:self-auto shrink-0">
            Donate Items
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" aria-label="Donation categories">
          {donationCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.id}
                className="flex flex-col items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-3.5 text-center text-neutral-700"
              >
                <Icon className="h-5 w-5 text-primary-500" />
                <span className="text-xs sm:text-sm font-medium leading-tight">{category.label}</span>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-8 grid md:grid-cols-2 gap-8 items-center ${
            imageOnLeft ? 'md:grid-flow-col-dense' : ''
          }`}
        >
          <div className={imageOnLeft ? 'md:order-2' : ''}>
            <h4 className="text-xl font-semibold text-neutral-900 mb-3">{donationDriveCommon.title}</h4>
            <p className="program-dropcap mb-6 leading-relaxed text-neutral-700">
              {donationDriveCommon.description}
            </p>

            <h5 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 mb-3">
              How it works
            </h5>
            <ul className="space-y-2.5 mb-6">
              {donationDriveCommon.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ChevronRight className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`min-w-0 ${imageOnLeft ? 'md:order-1' : ''}`}>
            <PhotoCollage
              label="Toy donation drive"
              frames={toyDonationFrames}
              className="grid-cols-2 sm:grid-cols-6 sm:grid-rows-6 sm:aspect-[6/5]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const annadaanFrames = [
  {
    src: '/new-img/annadaan/opt/drive-line.jpg',
    alt: 'Volunteers gathered around sacks of grain during an Ann Daan food drive',
    width: 1280,
    height: 960,
    sizes: '(min-width: 1024px) 28rem, (min-width: 640px) 55vw, 100vw',
    position: 'object-center',
    frame:
      'col-span-2 aspect-[16/10] sm:col-span-4 sm:col-start-1 sm:row-span-4 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/annadaan/opt/loaded-van.jpg',
    alt: 'A van packed with grain and flour kits ready for Ann Daan delivery',
    width: 960,
    height: 720,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_62%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/annadaan/opt/packing-kits.jpg',
    alt: 'Volunteers filling ration bags with staples for families',
    width: 960,
    height: 953,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[68%_center]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/annadaan/opt/sorting-grain.jpg',
    alt: 'Volunteers sorting bags of rice and pulses on a distribution table',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-[center_40%]',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-1 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/annadaan/opt/volunteers.jpg',
    alt: 'Aarna Foundation volunteers preparing food kits together',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-[center_35%]',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-3 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/annadaan/opt/sharing-rations.jpg',
    alt: 'A volunteer handing a ration bag to a community member',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 18vw, 100vw',
    position: 'object-center',
    frame:
      'col-span-2 aspect-[16/9] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
];

const vidyadaanFrames = [
  {
    src: '/new-img/vidyaadaan/opt/classroom.jpg',
    alt: 'Children and volunteers studying together on the floor at a Vidyadaan centre',
    width: 1100,
    height: 825,
    sizes: '(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw',
    position: 'object-center',
    frame:
      'col-span-2 aspect-[16/10] sm:col-span-2 sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/tutoring.jpg',
    alt: 'A volunteer helping children with their notebooks',
    width: 800,
    height: 449,
    sizes: '(min-width: 640px) 14vw, 50vw',
    position: 'object-[center_45%]',
    frame:
      'aspect-[4/5] sm:col-span-1 sm:col-start-3 sm:row-span-1 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/centre-banner.jpg',
    alt: 'A mentor sitting with children beside the Vidyadaan centre banner',
    width: 719,
    height: 1280,
    sizes: '(min-width: 640px) 14vw, 50vw',
    position: 'object-[center_28%]',
    frame:
      'aspect-[4/5] sm:col-span-1 sm:col-start-4 sm:row-span-1 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/whiteboard.jpg',
    alt: 'A volunteer teaching words on a whiteboard while a student holds her drawings',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 14vw, 50vw',
    position: 'object-[center_30%]',
    frame:
      'aspect-[4/5] sm:col-span-1 sm:col-start-3 sm:row-span-1 sm:row-start-2 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/supplies.jpg',
    alt: 'Children and volunteers holding up packets of school supplies',
    width: 900,
    height: 675,
    sizes: '(min-width: 640px) 14vw, 50vw',
    position: 'object-center',
    frame:
      'aspect-[4/5] sm:col-span-1 sm:col-start-4 sm:row-span-1 sm:row-start-2 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/veranda.jpg',
    alt: 'Schoolchildren reading along a veranda during a Vidyadaan session',
    width: 1100,
    height: 825,
    sizes: '(min-width: 640px) 24vw, 50vw',
    position: 'object-[center_58%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-1 sm:row-span-1 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/desks.jpg',
    alt: 'Students writing at desks with families standing beside them',
    width: 800,
    height: 533,
    sizes: '(min-width: 640px) 14vw, 50vw',
    position: 'object-[center_42%]',
    frame:
      'aspect-[4/5] sm:col-span-1 sm:col-start-3 sm:row-span-1 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/vidyaadaan/opt/floor-class.jpg',
    alt: 'A large group of children learning on the floor with volunteer tutors',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 14vw, 100vw',
    position: 'object-center',
    frame:
      'col-span-2 aspect-[16/10] sm:col-span-1 sm:col-start-4 sm:row-span-1 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
];

const empowerHerFrames = [
  {
    src: '/new-img/woman-empowerment/opt/workshop.jpg',
    alt: 'Women learning tailoring together in an EmpowerHer sewing workshop',
    width: 1280,
    height: 960,
    sizes: '(min-width: 1024px) 28rem, (min-width: 640px) 55vw, 100vw',
    position: 'object-[center_62%]',
    frame:
      'col-span-2 aspect-[16/10] sm:col-span-4 sm:col-start-1 sm:row-span-4 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/woman-empowerment/opt/mentoring.jpg',
    alt: 'A trainer guiding a woman as she sews fabric on a machine',
    width: 900,
    height: 1196,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_32%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/woman-empowerment/opt/at-machine.jpg',
    alt: 'A participant seated at a sewing machine during tailoring training',
    width: 900,
    height: 1200,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_28%]',
    frame:
      'aspect-[4/5] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-3 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/woman-empowerment/opt/finished-piece.jpg',
    alt: 'A mentor standing with a trainee beside her sewing machine',
    width: 800,
    height: 1063,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-[center_30%]',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-1 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/woman-empowerment/opt/lesson.jpg',
    alt: 'A trainer holding a handwritten chart during a tailoring class',
    width: 800,
    height: 1067,
    sizes: '(min-width: 640px) 16vw, 50vw',
    position: 'object-[center_42%]',
    frame:
      'aspect-square sm:col-span-2 sm:col-start-3 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
  {
    src: '/new-img/woman-empowerment/opt/sewing-room.jpg',
    alt: 'Women gathered around sewing machines in the training room',
    width: 800,
    height: 600,
    sizes: '(min-width: 640px) 18vw, 100vw',
    position: 'object-[center_58%]',
    frame:
      'col-span-2 aspect-[16/9] sm:col-span-2 sm:col-start-5 sm:row-span-2 sm:row-start-5 sm:aspect-auto sm:h-full',
  },
];

const swachhtaFrames = [
  {
    src: '/new-img/beach-cleanup/new-1.jpeg',
    alt: 'Aarna Foundation volunteers collecting waste along the beach during a Swachhta Seva drive',
    width: 1024,
    height: 768,
    sizes: '(min-width: 1024px) 36rem, (min-width: 640px) 50vw, 100vw',
    position: 'object-[center_45%]',
    frame: 'col-span-2 aspect-[16/9]',
  },
  {
    src: '/new-img/beach-cleanup/new-2.jpeg',
    alt: 'Volunteer beside the Aarna Foundation banner at a beach cleanup drive',
    width: 768,
    height: 1024,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_25%]',
    frame: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: '/new-img/beach-cleanup/new-3.jpeg',
    alt: 'Volunteers with collected waste bags along the shoreline',
    width: 768,
    height: 1024,
    sizes: '(min-width: 640px) 18vw, 50vw',
    position: 'object-[center_20%]',
    frame: 'aspect-[4/5] sm:aspect-square',
  },
];

const PhotoCollage: React.FC<{
  label: string;
  frames: typeof annadaanFrames;
  className: string;
}> = ({ label, frames, className }) => (
  <div className={`grid min-w-0 gap-2 sm:gap-2.5 ${className}`} aria-label={label}>
    {frames.map((frame) => (
      <figure
        key={frame.src}
        className={`group relative min-h-0 overflow-hidden rounded-xl bg-neutral-100 shadow-sm ring-1 ring-black/5 ${frame.frame}`}
      >
        <img
          src={frame.src}
          alt={frame.alt}
          width={frame.width}
          height={frame.height}
          sizes={frame.sizes}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100 group-hover:scale-[1.04] ${frame.position}`}
        />
      </figure>
    ))}
  </div>
);

const Programs: React.FC = () => {
  const programs = [
    {
      id: 'free-ambulance-seva',
      icon: (
        <img
          src="/Ngo Images/Free Ambulance Icon.svg"
          alt="Ambulance icon"
          className="h-10 w-12 object-contain"
        />
      ),
      title: 'Ambulance Seva',
      description: 'Ambulance Seva is Aarna Foundation’s emergency support initiative to ensure that families can access urgent ambulance help without losing time to financial stress. The service is being built for moments when immediate transport can make all the difference, especially for people who cannot afford high private ambulance charges.',
      activities: [
        'Responding faster when families face a medical emergency',
        'Reducing delays caused by urgent fundraising during a crisis',
        'Supporting fuel, maintenance, and operational readiness through donations',
        'Making emergency transport more accessible for people with limited means',
      ],
      image: publicAsset('new-img/ambulance-seva/Aarna Foundation Ambulance Collage.png'),
      link: '/free-ambulance-seva',
      ctaLabel: 'Read the Story',
    },
    {
      id: 'Vidyadaan',
      icon: <BookOpen className="h-10 w-10 text-primary-500" />,
      title: 'Vidyadaan',
      description: 'Vidyaa Daan is Aarna Foundations flagship initiative dedicated to providing free educational support to underprivileged children. Recognizing education as a transformative force, the program aims to ensure that every child, regardless of their socio-economic background, has access to quality learning opportunities.',
      activities: [
        'Providing essential school supplies.',
        'Operating multiple centers where free educational sessions are conducted.',
        'Extending educational support to over 950 children across five slum.',
        'Incorporating sessions that teach life skills.',
      ],
      image: 'Ngo Images/Vidyadaan.webp',
    },
    {
      id: 'Jeevan Daan',
      icon: <Activity className="h-10 w-10 text-primary-500" />,
      title: 'Jeevan Daan',
      description: 'Jeevan Daan is a compassionate initiative by Aarna Foundation aimed at providing essential nutritional support to individuals suffering from severe illnesses. Recognizing that proper nutrition is vital for recovery, especially for those who cannot afford it, the program ensures that patients receive the necessary dietary assistance during their treatment phases.',
      activities: [
        'Mobile health clinics reaching remote villages',
        'Regular health camps offering free check-ups and medications',
        'Health awareness and education campaigns',
        'Support for critical illness treatments'
      ],
       image: 'Ngo Images/Jeevandaan2.webp',
    },
    {
      id: 'Anndaan',
      icon: <Apple className="h-10 w-10 text-primary-500" />,
      title: 'Anndaan',
      description: 'Ann Daan is a heartfelt initiative by Aarna Foundation aimed at combating hunger by providing nutritious meals to the underprivileged. Recognizing the profound impact of food security on overall well-being, the program facilitates food donations, especially on significant occasions like the death anniversaries of loved ones, turning personal remembrances into acts of compassion.',
      activities: [
        'Organizing food distribution drives',
        'Encouraging individuals and organizations to participate in food donation',
        'We provide food for underprivileged people',
      ],
      image: 'Ngo Images/anndan02.webp',
    },
    {
      id: 'Leftover Food',
      icon: <UtensilsCrossed className="h-10 w-10 text-primary-500" />,
      title: 'Leftover Food – Turning Surplus into Smiles',
      description:
        'Every Meal Matters. Every Contribution Makes a Difference. At Aarna Foundation, we believe that no food should go to waste when someone is in need of a meal. Our Leftover Food Initiative focuses on collecting safe, fresh, and untouched surplus food from households, restaurants, hotels, events, and other sources, and distributing it to underprivileged individuals and families. Through this initiative, we aim to bridge the gap between food surplus and hunger by ensuring that perfectly good food reaches people who need it most. What may be leftover for some can become a valuable meal for someone else.',
      activities: [
        'Collecting safe, fresh, and untouched surplus food',
        'Partnering with households, restaurants, hotels, and events',
        'Distributing surplus meals to underprivileged individuals and families',
        'Bridging the gap between food surplus and hunger',
      ],
      image: publicAsset('new-img/annadaan/opt/sharing-rations.jpg'),
    },
    {
      id: 'EmpowerHer',
      icon: <Users className="h-10 w-10 text-primary-500" />,
      title: 'EmpowerHer',
      description: 'EmpowerHer is one of our flagship programs aimed at providing tailoring and sewing skills to women such as widows, single mothers, rag-pickers, domestic workers, and trans women from slum and tribal areas, including the Khopoli tribal village. Spanning 3 months, the project not only trains participants in garment-making but also connects them to opportunities for self-employment, group enterprises, or work in local manufacturing units and boutiques. By the end of each training cycle, participants walk away with tangible skills, a certification, and a fully stocked sewing kit to begin their journey toward financial independence.',
      activities: [
        'Basic & advanced sewing techniques',
        'Designing ethnic wear, bags, and handcrafted accessories',
        'Garment construction and alteration',
        'Conducting awareness campaigns and workshops to educate communities',
      ],
      image: 'Ngo Images/EmpowerHer.jpg',
    },
    {
      id: 'Swachhta Seva',
      icon: <Recycle className="h-10 w-10 text-primary-500" />,
      title: 'Swachhta Seva',
      description: 'Swachhta Seva is Aarna Foundations dedicated program aimed at promoting cleanliness, hygiene, and environmental sustainability in underserved communities. Recognizing the profound impact of a clean environment on public health and well-being, the initiative focuses on mobilizing community efforts to maintain and improve sanitation standards',
      activities: [
        'Organizing regular cleanliness campaigns in public spaces, slums, and schools',
        'Implementing systems for proper waste collection, segregation, and disposal',
      ],
      image: 'Ngo Images/Clean project2.webp',
    },
    {
      id: 'School Bachao',
      icon: <Building2 className="h-10 w-10 text-primary-500" />,
      title: 'School Bachao',
      description: 'Aarna foundation started “The School Bachao” to save the education of 400 Children’s by giving them the best quality education. By mid of May 2018, The school was almost completed and ready to support the social cause . The Project was at the pace of light and finally our kids was ready to fly by spreading their wings to enter a New School “Aarna English School".',
      activities: [
        'Seating for 450 children (3 kids per bench).',
        'Enable practical science education for students.',
        'Enhance learning through digital tools.',
        'Provide computer access for student learning.',
      ],
      image: 'Ngo Images/School bachao.jpg',
    },
    {
      id: 'Celebrate Events with us',
      icon: <Gift className="h-10 w-10 text-primary-500" />,
      title: 'Celebrate Events with us',
      description: 'At Aarna foundation, a Birthday celebration is one of the ways to keep yourself and others happy by celebrating with orphanage children. We welcome you to celebrate birthday with our kids and leave with them a memorable moments which keep them happy for a long time.',
      activities: [
        'You can celebrate your birthdays, children’s birthday, friend’s birthday, family special occasion and many other important events with our orphanage children in Thane.',
      ],
      image: 'Ngo Images/Bday1.webp',
    },

  ];

  const prefersReducedMotion = useReducedMotion();

  const fadeIn = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.01 : 0.6, ease },
    },
  };

  return (
    <>
      {/* Hero — aligned with Gallery page language */}
      <header
        aria-labelledby="programs-hero"
        className="relative isolate overflow-hidden pb-28 pt-32 md:pb-40 md:pt-44"
      >
        <div
          className="absolute inset-0 -z-20 scale-105 bg-cover bg-center"
          style={{ backgroundImage: `url("${publicAsset('Ngo Images/ProgramHero.jpg')}")` }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c1712]/90 via-[#1c1712]/70 to-[#1c1712]/30"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-white to-transparent"
          aria-hidden
        />

        <div className="container-custom relative z-10 text-center">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-secondary-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-secondary-300" aria-hidden />
            {programs.length} programs · lasting community impact
          </p>
          <h1 id="programs-hero" className="mx-auto mb-3 max-w-4xl text-balance text-white drop-shadow-sm">
            Our Programs
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-white/85 md:mb-10 md:text-lg">
            Education, nutrition, dignity, and care — initiatives that meet communities where they are.
          </p>

          <ProgramsHeroCollage />
        </div>
      </header>

      {/* Programs Overview */}
      <section className="section bg-white overflow-x-hidden">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-4">Creating Lasting Change</h2>
            <p className="text-neutral-600 text-lg">
              Our programs are designed to address the root causes of poverty and inequality,
              creating sustainable solutions that empower communities to thrive.
            </p>
          </motion.div>

          {/* Individual Programs */}
          <div className="space-y-20">
            {(() => {
              let layoutIndex = 0;

              return programs.flatMap((program) => {
                const sections: React.ReactNode[] = [];

                if (program.id === 'School Bachao') {
                  const fromLeft = layoutIndex % 2 === 0;
                  sections.push(
                    <DonationDriveSection
                      key="donation-drive"
                      slideVariants={slideFromSide(fromLeft, prefersReducedMotion)}
                      imageOnLeft={layoutIndex % 2 === 1}
                    />
                  );
                  layoutIndex += 1;
                }

                const imageOnLeft = layoutIndex % 2 === 1;
                const fromLeft = layoutIndex % 2 === 0;

                sections.push(
                  <motion.div
                    key={program.id}
                    id={program.id}
                    className={`grid md:grid-cols-2 gap-10 items-center ${
                      imageOnLeft ? 'md:grid-flow-col-dense' : ''
                    }`}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2, margin: '-40px' }}
                    variants={slideFromSide(fromLeft, prefersReducedMotion)}
                  >
                    <div className={imageOnLeft ? 'md:order-2' : ''}>
                      <div className="flex items-center mb-4">
                        {program.icon}
                        <h3 className="text-2xl font-semibold ml-3">
                          {program.title}
                        </h3>
                      </div>
                      <p className="program-dropcap mb-6 text-neutral-700">{program.description}</p>

                      <h4 className="text-lg font-medium mb-3">Key Activities:</h4>
                      <ul className="space-y-2 mb-6">
                        {program.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-primary-500 mr-2">•</span>
                            <span className="text-neutral-700">{activity}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        to={program.link || '/get-involved/volunteer'}
                        className={
                          program.link
                            ? 'btn bg-red-600 text-white hover:bg-red-700'
                            : 'btn btn-primary'
                        }
                      >
                        {program.ctaLabel || 'Get Involved'}
                      </Link>
                    </div>

                    <div className={imageOnLeft ? 'md:order-1' : ''}>
                      {program.id === 'Anndaan' ? (
                        <PhotoCollage
                          label="Ann Daan food distribution"
                          frames={annadaanFrames}
                          className="grid-cols-2 sm:grid-cols-6 sm:grid-rows-6 sm:aspect-[6/5]"
                        />
                      ) : program.id === 'Vidyadaan' ? (
                        <PhotoCollage
                          label="Vidyadaan learning sessions"
                          frames={vidyadaanFrames}
                          className="grid-cols-2 sm:grid-cols-4 sm:grid-rows-3 sm:aspect-[4/3]"
                        />
                      ) : program.id === 'EmpowerHer' ? (
                        <PhotoCollage
                          label="EmpowerHer tailoring workshops"
                          frames={empowerHerFrames}
                          className="grid-cols-2 sm:grid-cols-6 sm:grid-rows-6 sm:aspect-[6/5]"
                        />
                      ) : program.id === 'Swachhta Seva' ? (
                        <PhotoCollage
                          label="Swachhta Seva cleanup drive"
                          frames={swachhtaFrames}
                          className="grid-cols-2"
                        />
                      ) : program.id === 'Leftover Food' ? (
                        <figure className="w-full overflow-hidden rounded-2xl bg-neutral-950 shadow-md ring-1 ring-neutral-200/80">
                          <video
                            controls
                            playsInline
                            preload="metadata"
                            poster={program.image}
                            className="aspect-video w-full bg-black object-contain"
                            aria-label="Leftover Food – Turning Surplus into Smiles"
                          >
                            <source
                              src={publicAsset('videos/leftover-food-video.mp4')}
                              type="video/mp4"
                            />
                          </video>
                        </figure>
                      ) : (
                        <img
                          src={program.image}
                          alt={program.title}
                          className="w-full h-auto rounded-lg shadow-md"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </motion.div>
                );

                layoutIndex += 1;
                return sections;
              });
            })()}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <motion.h2 
            className="mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Support Our Programs
          </motion.h2>
          
          <motion.p 
            className="text-white/90 text-xl max-w-3xl mx-auto mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Your contribution can help us extend the reach of our programs and create a greater impact.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link to="/donate/monetary" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3">
              Make a Donation
            </Link>
            <Link to="/get-involved/volunteer" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3">
              Partner With Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

function ProgramsHeroCollage() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || programHeroCovers.length < 2) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 4200);
    return () => window.clearInterval(id);
  }, [reduce]);

  if (!programHeroCovers.length) return null;

  return (
    <div
      className="relative mx-auto h-52 w-full max-w-lg sm:h-64 md:h-72 md:max-w-2xl"
      aria-hidden
    >
      {programHeroSlots.map((slot, index) => {
        const src =
          programHeroCovers[(slot.start + tick) % programHeroCovers.length] ??
          programHeroCovers[0];
        return (
          <motion.figure
            key={index}
            className={`absolute aspect-[4/5] overflow-hidden rounded-2xl bg-white/90 p-[3px] shadow-[0_20px_45px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/40 ${slot.className}`}
            style={{ rotate: slot.rotate }}
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: reduce ? 0.01 : 0.65,
              delay: reduce ? 0 : slot.delay,
              ease,
            }}
          >
            <div
              className="gallery-hero-float relative h-full w-full overflow-hidden rounded-[0.85rem] bg-neutral-800"
              style={{ ['--float-delay' as string]: slot.floatDelay }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={src}
                  src={src}
                  alt=""
                  width={320}
                  height={400}
                  sizes="(min-width: 768px) 180px, 28vw"
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: reduce ? 0.01 : 0.45, ease }}
                />
              </AnimatePresence>
            </div>
          </motion.figure>
        );
      })}
    </div>
  );
}

export default Programs;
