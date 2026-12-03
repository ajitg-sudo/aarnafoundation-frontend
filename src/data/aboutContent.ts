import { publicAsset } from '../lib/publicAssets';

export const aboutOverview = {
  tagline: 'Empowering communities and transforming lives since 2013',
  intro:
    'Aarna Foundation is a human-centered NGO working for the social development of underprivileged children, orphans, and their families across India through education, empowerment, and community-driven programs.',
};

export const impactGlance = {
  eyebrow: 'Impact at a glance',
  title: 'Together, we are creating change.',
  stats: [
    { value: '950+', label: 'Children Educated' },
    { value: '2000+', label: 'Girls & Women Empowered' },
    { value: '100+', label: 'Active Community Volunteers' },
    { value: '500+', label: 'Projects in Education, Healthcare & Empowerment' },
  ],
  highlight: {
    value: '8000+',
    label: 'Families Nourished',
  },
  note: 'From 1 to 8000+ families — every number is a life touched.',
  credit: 'This is the impact YOU helped us create at Aarna Foundation.',
};

export const ourStory = {
  image: publicAsset('Ngo Images/Logo.webp'),
  imageAlt: 'Aarna Foundation',
  paragraphs: [
    'Aarna Foundation was established in year 2013 by Shweta Pramod Saroj, with a mission to provide free education to underprivileged children in Thane. Starting with just 3 kids, the foundation now supports 30+ students and works to empower youth through education, supplies, and periodic engagement activities.',
    'Aarna foundation is a development organization. Its a non-government, not-for-profit and nonsectarian, non-partisan organization working for social development of underprivileged children, Orphans and their family. It\'s a human-centered NGO. Aarna foundation could also be labeled as an implementing organization which designs and implements various developmental projects.',
    'Aarna Foundation works in the field of education, initiating school reform through The School Project, and providing a supplemental education through Aarna\'s center. We are also working for the women empowerment and special classes and coaching has been organized at Aarna centres to train Woman on various courses.',
  ],
};

export const visionMission = {
  vision:
    'Aarna Foundation envisions a compassionate and equitable society where every underprivileged child, youth, woman and elder has access to food, education and healthcare to live a life of dignity.',
  missionPoints: [
    'Empower underprivileged communities through our core pillars of Anna Daan, Vidya Daan and Jeevan Daan — livelihood support, relevant education and innovative healthcare.',
    'Deploy the best possible methodology and technology for achieving ideal SROI (Social Return on Investment), and practice and promote transparency and good governance across all initiatives.',
    'Link corporate competitiveness with social development through structured CSR partnerships, employee engagement and sustainable giving models.',
    'Sensitize and mobilize privileged citizens, youth and corporates to create civic-driven change and build a culture of conscious sharing.',
  ],
};

type JourneyMilestone = {
  type: 'milestone';
  year: string;
  title: string;
  description: string;
  impact?: string;
  impactLabel?: string;
};

type JourneyPhase = {
  type: 'phase';
  id: string;
  title: string;
  span: string;
};

export const milestones: Array<JourneyMilestone | JourneyPhase> = [
  {
    type: 'milestone',
    year: '2011',
    title: 'The First Step',
    description:
      'Founded by Shweta Pramod Saroj. The journey began with just 2 children and a big belief.',
  },
  {
    type: 'milestone',
    year: '2014',
    title: 'Finding Its Shape',
    description: 'Registered as an NGO. Vidhyadaan launched, supporting about 50 children.',
  },
  {
    type: 'milestone',
    year: '2015 to 2017',
    title: 'Nourishing Lives',
    description:
      'Anndaan begins, serving fresh meals. Vidhyadaan grows to about 150 children.',
  },
  {
    type: 'milestone',
    year: '2018 to 2020',
    title: 'A School of Our Own',
    description:
      'Aarna School opens. The School Bachao Programme reaches 250+ children.',
  },
  {
    type: 'milestone',
    year: '2020',
    title: 'Standing with Families',
    description: 'COVID-19 relief: 5,000 food kits, reaching about 6 lakh families.',
  },
  {
    type: 'milestone',
    year: '2021 to 2023',
    title: 'Care Beyond the Classroom',
    description: 'Jeevandaan for TB patients: monthly grocery kits for about 75 patients.',
  },
  {
    type: 'milestone',
    year: '2024',
    title: 'Strengthening the Roots',
    description:
      'Deeper impact across every programme, with stronger systems and closer family engagement.',
  },
  {
    type: 'milestone',
    year: '2025',
    title: 'Widening the Circle',
    description:
      'New volunteers, partners and well wishers join. Awareness drives and skill building bring more people in.',
  },
  {
    type: 'milestone',
    year: '2026',
    title: 'Looking Ahead',
    description:
      'Growing with purpose to reach more children, families and communities with CSR partners.',
  },
];

export const teamMembers = [
  {
    id: 'shweta-saroj',
    name: 'Shweta Pramod Saroj',
    role: 'Founder',
    description:
      'Shweta Saroj, an entrepreneur and philanthropist, founded Aarna Foundation, ABC Pre-School, and Aarna English High School. She empowers underprivileged women and children through education and support, with impactful work in rural and tribal areas like Khopoli. Her leadership drives transformative change, ensuring communities thrive with dignity and opportunity.',
    activities: [
      'Empowering widows, beggars, and waste-picking women with resources and opportunities',
      'Supporting over 750 orphan and single-parent children through education and care',
      'Promoting accessible, quality education via ABC Pre-School and Aarna English High School',
      'Driving rural and tribal development through initiatives in areas like Khopoli',
    ],
    image: publicAsset('Ngo Images/Founder image - Copy.webp'),
  },
  {
    id: 'sunny-saroj',
    name: 'Sunny Saroj',
    role: 'Director',
    description:
      'Sunny Saroj, the Director of Aarna Foundation, is a visionary leader who, despite losing his eyesight, inspires hope and resilience. He champions the rights of marginalized groups, including underprivileged women, widows, and the transgender community, fostering inclusion and empowerment through education and support.',
    activities: [
      'Advocating for the rights and dignity of the transgender community',
      'Ensuring access to education and employment for underprivileged women and widows',
      'Providing emotional and social support to marginalized individuals',
      'Leading initiatives to create a more inclusive society through Aarna Foundation',
    ],
    image: publicAsset('Ngo Images/Secretory image - copy.webp'),
  },
  {
    id: 'nikita-devaliya',
    name: 'Mrs. Nikita Hitesh Devaliya',
    role: 'Head - Partnership & Events',
    description:
      "Seasoned management professional with 12+ years' experience in Corporate HR & Event industry. Beyond her expertise in stakeholder relations and presentation skills, she brings a strong corporate discipline to the social sector. She is deeply driven by a sense of duty towards society. She believes true success lies not just in professional milestones, but in the ability to uplift others. At Aarna Foundation, she channels this experience into building meaningful partnerships and curating community events - where every collaboration becomes a catalyst for change.",
    activities: [
      'Building meaningful partnerships that catalyze community change',
      'Curating community events with strong stakeholder engagement',
      'Bringing corporate HR and event discipline to the social sector',
      'Driving impact through duty towards society and uplifting others',
    ],
    image: publicAsset('Ngo Images/nikita-maam.jpg'),
  },
  {
    id: 'rahul',
    name: 'Mr. Rahul',
    role: 'Head – CSR',
    description:
      'Mr. Rahul is a corporate professional with over 15 years of experience across multiple American and British organisations. Having studied at a top 10 business school in the United Kingdom, he brings both national and international exposure to his work. Alongside his professional journey, he has a deep interest in astronomy and cosmology. He joined Aarna with the purpose of giving back to society by contributing his expertise, experience and strategic perspective. He is especially committed to supporting the founders, Shweta and Sunny; in strengthening and expanding the meaningful grassroots work they have been leading for more than a decade.',
    activities: [
      'Contributing strategic CSR expertise from 15+ years in global organisations',
      'Supporting founders Shweta and Sunny in strengthening grassroots programs',
      'Bringing national and international perspective from UK business education',
      'Helping expand meaningful community work built over more than a decade',
    ],
    image: publicAsset('Ngo Images/mr-rahul.jpg'),
  },
];

export const aboutSubPages = [
  {
    title: 'Who We Are',
    path: '/about-us/who-we-are',
    description: 'Discover our story, vision, mission, and the journey that shaped Aarna Foundation.',
  },
  {
    title: 'Our Team',
    path: '/about-us/our-team',
    description: 'Meet the leaders and changemakers driving our mission forward every day.',
  },
];
