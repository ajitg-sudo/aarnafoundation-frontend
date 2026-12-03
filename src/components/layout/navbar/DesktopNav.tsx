import { NavLink, useLocation } from 'react-router-dom';
import { LayoutGroup, motion } from 'framer-motion';
import { isDropdownActive, navLinks } from './navConfig';
import NavDropdown from './NavDropdown';

type DesktopNavProps = {
  solid: boolean;
  onDropdownOpenChange?: (open: boolean) => void;
};

export default function DesktopNav({ solid, onDropdownOpenChange }: DesktopNavProps) {
  const location = useLocation();

  const activePath =
    navLinks.find((link) =>
      link.children
        ? isDropdownActive(location.pathname, link)
        : link.end
          ? location.pathname === link.path
          : location.pathname === link.path || location.pathname.startsWith(`${link.path}/`)
    )?.path ?? null;

  return (
    <LayoutGroup id="desktop-nav">
      <nav
        className="hidden items-center justify-center gap-x-1 xl:gap-x-2 lg:flex"
        aria-label="Primary"
      >
        {navLinks.map((link) =>
          link.children ? (
            <NavDropdown
              key={link.path}
              link={link}
              solid={solid}
              onOpenChange={onDropdownOpenChange}
            />
          ) : (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              aria-current={activePath === link.path ? 'page' : undefined}
              className={({ isActive }) => {
                const color = solid
                  ? isActive
                    ? 'text-primary-600'
                    : 'text-neutral-700 hover:text-neutral-900'
                  : isActive
                    ? 'text-white'
                    : 'text-white/90 hover:text-white';
                return `link-draw relative mx-2 inline-flex items-center pb-1 pt-1 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 focus-visible:ring-offset-2 ${color}`;
              }}
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px ${
                        solid ? 'bg-primary-600' : 'bg-white'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          )
        )}
      </nav>
    </LayoutGroup>
  );
}
