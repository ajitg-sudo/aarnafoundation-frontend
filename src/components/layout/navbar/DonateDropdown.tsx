import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Heart } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  DROPDOWN_CLOSE_DELAY_MS,
  NAVBAR_EASE,
  closeOtherDropdowns,
  donateLinks,
  dropdownBus,
} from './navConfig';

type DonateDropdownProps = {
  solid: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function DonateDropdown({ solid, onOpenChange }: DonateDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRef = useRef(false);
  const onOpenChangeRef = useRef(onOpenChange);
  const location = useLocation();
  const reduce = Boolean(useReducedMotion());
  const active = location.pathname.startsWith('/donate');
  const menuId = 'nav:donate';

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const setOpenState = (next: boolean) => {
    if (openRef.current === next) return;
    openRef.current = next;
    setOpen(next);
    onOpenChangeRef.current?.(next);
  };

  const openMenu = () => {
    clearCloseTimer();
    closeOtherDropdowns(menuId);
    setOpenState(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenState(false), DROPDOWN_CLOSE_DELAY_MS);
  };

  useEffect(() => {
    setOpenState(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenState(false);
      }
    }
    function handleCloseOthers(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== menuId) setOpenState(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    dropdownBus?.addEventListener('navbar:close-dropdowns', handleCloseOthers);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      dropdownBus?.removeEventListener('navbar:close-dropdowns', handleCloseOthers);
      clearCloseTimer();
    };
  }, []);

  const sweepVariant = solid ? 'btn-sweep-solid' : 'btn-sweep-light';

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={`btn-sweep ${sweepVariant} inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-[transform,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 focus-visible:ring-offset-2 ${
          active && solid ? 'ring-2 ring-primary-500/30' : ''
        }`}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => {
          if (open) setOpenState(false);
          else openMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpenState(false);
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            openMenu();
          }
        }}
      >
        <span className="btn-sweep-shine" aria-hidden />
        <span className="btn-sweep-label inline-flex items-center gap-2">
          <Heart className="h-3.5 w-3.5 fill-current" aria-hidden />
          I want to Donate
          <ChevronDown
            className={`h-3.5 w-3.5 opacity-90 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: reduce ? 0.01 : 0.2, ease: NAVBAR_EASE }}
            role="menu"
            className="absolute right-0 top-full z-50 w-64 pt-5 pointer-events-auto"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <div className="rounded-2xl border border-black/5 bg-white py-2 shadow-xl">
              {donateLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    role="menuitem"
                    className={({ isActive }) =>
                      `flex gap-3 px-3.5 py-2.5 transition-colors focus:outline-none focus-visible:bg-neutral-50 ${
                        isActive ? 'bg-primary-50' : 'hover:bg-neutral-50'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {Icon && (
                          <span
                            className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              isActive
                                ? 'bg-primary-100 text-primary-700'
                                : 'bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden />
                          </span>
                        )}
                        <span className="min-w-0">
                          <span
                            className={`block text-sm font-medium ${
                              isActive ? 'text-primary-700' : 'text-neutral-900'
                            }`}
                          >
                            {item.name}
                          </span>
                          {item.description && (
                            <span className="mt-0.5 block text-xs text-neutral-500">
                              {item.description}
                            </span>
                          )}
                        </span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
