import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { isLightTopPage, NAVBAR_EASE } from './navConfig';
import { useNavbarScroll } from './useNavbarScroll';
import NavbarLogo from './NavbarLogo';
import DesktopNav from './DesktopNav';
import DonateDropdown from './DonateDropdown';
import MobileMenu from './MobileMenu';
import './navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const openMenuCount = useRef(0);
  const location = useLocation();
  const reduce = Boolean(useReducedMotion());

  const forceVisible = mobileOpen || desktopDropdownOpen;
  const { isScrolled } = useNavbarScroll(forceVisible);
  const lightPage = isLightTopPage(location.pathname);
  const solid = isScrolled || mobileOpen || lightPage;

  useEffect(() => {
    setMobileOpen(false);
    openMenuCount.current = 0;
    setDesktopDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleDropdownOpenChange = useCallback((open: boolean) => {
    openMenuCount.current = Math.max(0, openMenuCount.current + (open ? 1 : -1));
    setDesktopDropdownOpen(openMenuCount.current > 0);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Top-of-page scrim for link contrast over hero imagery */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            solid ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <div
          className={`relative mx-auto transition-[max-width,margin,padding,background-color,border-radius,box-shadow,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            solid
              ? 'mx-3 mt-3 max-w-6xl rounded-full border border-black/5 bg-white/80 px-4 py-2 shadow-[0_8px_30px_rgba(18,18,18,0.08),0_2px_8px_rgba(18,18,18,0.04)] backdrop-blur-xl sm:mx-4 sm:px-5 lg:mx-auto'
              : 'mx-auto mt-0 max-w-none rounded-none border border-transparent bg-transparent px-4 py-3.5 sm:px-6 md:py-4'
          }`}
        >
          <div className="grid grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
            <div className="justify-self-start">
              <NavbarLogo solid={solid} compact={solid} />
            </div>

            <DesktopNav solid={solid} onDropdownOpenChange={handleDropdownOpenChange} />

            <div className="justify-self-end">
              <div className="hidden lg:block">
                <DonateDropdown solid={solid} onOpenChange={handleDropdownOpenChange} />
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((value) => !value)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 focus-visible:ring-offset-2 ${
                  solid
                    ? 'bg-neutral-100 text-neutral-800'
                    : 'bg-black/30 text-white backdrop-blur-sm'
                }`}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                <span className="relative h-5 w-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={mobileOpen ? 'close' : 'open'}
                      className="absolute inset-0 flex items-center justify-center"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.8 }}
                      transition={{ duration: reduce ? 0.01 : 0.18, ease: NAVBAR_EASE }}
                    >
                      {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
