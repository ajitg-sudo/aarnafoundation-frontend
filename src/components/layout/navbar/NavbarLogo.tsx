import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { logos } from '../../../lib/publicAssets';
import { brand } from './navConfig';

type NavbarLogoProps = {
  solid: boolean;
  compact?: boolean;
};

export default function NavbarLogo({ solid, compact = false }: NavbarLogoProps) {
  const [logoSrc, setLogoSrc] = useState(solid ? logos.default : logos.white);

  useEffect(() => {
    setLogoSrc(solid ? logos.default : logos.white);
  }, [solid]);

  const handleError = () => {
    setLogoSrc((current) => {
      if (current === logos.white) return logos.default;
      if (current === logos.default) return logos.fallback;
      return current;
    });
  };

  return (
    <NavLink
      to="/"
      className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 focus-visible:ring-offset-2 rounded-md"
      aria-label={`${brand.name} home`}
    >
      <img
        src={logoSrc}
        alt={brand.name}
        className={`w-auto max-w-[220px] object-contain object-left transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact ? 'h-11 md:h-12' : 'h-14 md:h-16'
        }`}
        onError={handleError}
      />
    </NavLink>
  );
}
