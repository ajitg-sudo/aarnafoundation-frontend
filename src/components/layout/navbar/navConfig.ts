import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Building2,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Images,
  LayoutGrid,
  Newspaper,
  Users,
  UserRound,
} from 'lucide-react';
import { publicAsset } from '../../../lib/publicAssets';

export type NavChild = {
  name: string;
  path: string;
  description?: string;
  icon?: LucideIcon;
};

export type NavFeatured = {
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaPath: string;
};

export type NavItem = {
  name: string;
  path: string;
  end?: boolean;
  children?: NavChild[];
  hideOverview?: boolean;
  featured?: NavFeatured;
};

export type DonateLink = {
  name: string;
  path: string;
  description?: string;
  icon?: LucideIcon;
};

export const brand = {
  name: 'Aarna Foundation',
  subtitle: 'EMPOWERING COMMUNITIES',
} as const;

export const navLinks: NavItem[] = [
  { name: 'Home', path: '/', end: true },
  {
    name: 'About Us',
    path: '/about-us',
    children: [
      {
        name: 'Who We Are',
        path: '/about-us/who-we-are',
        description: 'Our story, mission, and the communities we serve.',
        icon: Building2,
      },
      {
        name: 'Our Team',
        path: '/about-us/our-team',
        description: 'Meet the people driving change every day.',
        icon: Users,
      },
    ],
    featured: {
      title: 'Learn who we are',
      description: 'Discover how Aarna Foundation builds lasting impact across education, dignity, and opportunity.',
      image: publicAsset('new-img/vidyaadaan/opt/classroom.jpg'),
      ctaLabel: 'Explore About Us',
      ctaPath: '/about-us',
    },
  },
  { name: 'Our Programs', path: '/programs' },
  { name: 'CSR', path: '/csr' },
  { name: 'Blog', path: '/blog' },
  { name: 'Gallery', path: '/gallery' },
  {
    name: 'Get Involved',
    path: '/get-involved',
    hideOverview: true,
    children: [
      {
        name: 'Intern',
        path: '/get-involved/intern',
        description: 'Grow with hands-on experience in social impact.',
        icon: GraduationCap,
      },
      {
        name: 'Volunteer',
        path: '/get-involved/volunteer',
        description: 'Give your time where it matters most.',
        icon: HandHeart,
      },
    ],
    featured: {
      title: 'Join the movement',
      description: 'Whether you intern or volunteer, your energy fuels real change on the ground.',
      image: publicAsset('new-img/toy-distribution/opt/volunteer-child.jpg'),
      ctaLabel: 'Get Involved',
      ctaPath: '/get-involved/volunteer',
    },
  },
];

export const donateLinks: DonateLink[] = [
  {
    name: 'Monetary Donation',
    path: '/donate/monetary',
    description: 'Support programs with a secure contribution.',
    icon: HeartHandshake,
  },
  {
    name: 'In-Kind Donation',
    path: '/donate/in-kind',
    description: 'Donate supplies, goods, or services directly.',
    icon: HandHeart,
  },
];

/** Optional icons for flat mobile/desktop reference (unused by mega panels). */
export const navIconMap: Record<string, LucideIcon> = {
  '/': LayoutGrid,
  '/about-us': Building2,
  '/programs': BookOpen,
  '/csr': HeartHandshake,
  '/blog': Newspaper,
  '/gallery': Images,
  '/get-involved': UserRound,
};

export function isDropdownActive(pathname: string, link: NavItem): boolean {
  if (pathname === link.path) return true;
  return pathname.startsWith(`${link.path}/`);
}

export function isLightTopPage(pathname: string): boolean {
  return /^\/blog\/.+/.test(pathname);
}

/** Ensures only one desktop dropdown is open at a time. */
export const dropdownBus = typeof window !== 'undefined' ? new EventTarget() : null;

export function closeOtherDropdowns(except: string): void {
  dropdownBus?.dispatchEvent(new CustomEvent('navbar:close-dropdowns', { detail: except }));
}

export const NAVBAR_EASE = [0.22, 1, 0.36, 1] as const;
export const DROPDOWN_CLOSE_DELAY_MS = 120;
