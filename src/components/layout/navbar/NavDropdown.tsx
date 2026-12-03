import { useEffect, useRef, useState, type CSSProperties, type ComponentType } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  DROPDOWN_CLOSE_DELAY_MS,
  NAVBAR_EASE,
  closeOtherDropdowns,
  dropdownBus,
  isDropdownActive,
  type NavItem,
} from './navConfig';

type NavDropdownProps = {
  link: NavItem;
  solid: boolean;
  onOpenChange?: (open: boolean) => void;
};

type PanelPosition = {
  top: number;
  left: number;
  width: number;
};

function clampPanelPosition(trigger: DOMRect): PanelPosition {
  const pad = 16;
  const width = Math.min(window.innerWidth - pad * 2, 720);
  // Prefer right-aligning to the trigger so right-side items (Get Involved) stay on-screen.
  let left = trigger.right - width;
  left = Math.max(pad, Math.min(left, window.innerWidth - pad - width));
  return {
    top: trigger.bottom,
    left,
    width,
  };
}

export default function NavDropdown({ link, solid, onOpenChange }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const [panelPos, setPanelPos] = useState<PanelPosition | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRef = useRef(false);
  const onOpenChangeRef = useRef(onOpenChange);
  const location = useLocation();
  const reduce = Boolean(useReducedMotion());
  const active = isDropdownActive(location.pathname, link);
  const menuId = `nav:${link.path}`;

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

  const updatePanelPosition = () => {
    const el = containerRef.current;
    if (!el) return;
    setPanelPos(clampPanelPosition(el.getBoundingClientRect()));
  };

  const openMenu = () => {
    clearCloseTimer();
    closeOtherDropdowns(menuId);
    updatePanelPosition();
    setOpenState(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenState(false), DROPDOWN_CLOSE_DELAY_MS);
  };

  useEffect(() => {
    setOpenState(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional close on route change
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuId]);

  useEffect(() => {
    if (!open) return;
    const onReposition = () => updatePanelPosition();
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);
    return () => {
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    };
  }, [open]);

  const triggerClass = [
    'link-draw relative mx-2 inline-flex items-center gap-1 pb-1 pt-1 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 focus-visible:ring-offset-2',
    solid ? 'text-neutral-700 hover:text-neutral-900' : 'text-white/90 hover:text-white',
    active && solid ? 'text-primary-600' : '',
    active && !solid ? 'text-white' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const children = link.children ?? [];

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-current={active ? 'page' : undefined}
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
        {link.name}
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-80 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
        {active && (
          <motion.span
            layoutId="nav-active-indicator"
            className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px ${
              solid ? 'bg-primary-600' : 'bg-white'
            }`}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </button>

      <AnimatePresence>
        {open && panelPos && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduce ? 0.01 : 0.22, ease: NAVBAR_EASE }}
            role="menu"
            className="fixed z-[60] pt-3 pointer-events-auto"
            style={
              {
                top: panelPos.top,
                left: panelPos.left,
                width: panelPos.width,
              } satisfies CSSProperties
            }
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xl">
              <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
                <div className="p-3 sm:p-4">
                  {!link.hideOverview && (
                    <MegaLink
                      to={link.path}
                      end
                      title="Overview"
                      description={`Explore ${link.name.toLowerCase()} at a glance.`}
                      index={0}
                      reduce={reduce}
                    />
                  )}
                  {children.map((child, index) => {
                    const Icon = child.icon;
                    return (
                      <MegaLink
                        key={child.path}
                        to={child.path}
                        title={child.name}
                        description={child.description}
                        icon={Icon}
                        index={link.hideOverview ? index : index + 1}
                        reduce={reduce}
                      />
                    );
                  })}
                </div>

                {link.featured && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: reduce ? 0 : 0.08, duration: reduce ? 0.01 : 0.25 }}
                    className="relative min-h-[180px] overflow-hidden border-t border-neutral-100 md:border-l md:border-t-0"
                  >
                    <img
                      src={link.featured.image}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/85 via-neutral-900/40 to-transparent" />
                    <div className="relative flex h-full min-h-[180px] flex-col justify-end p-5 text-white">
                      <p className="font-display text-lg font-semibold leading-snug">
                        {link.featured.title}
                      </p>
                      <p className="mt-1.5 text-sm text-white/80">{link.featured.description}</p>
                      <NavLink
                        to={link.featured.ctaPath}
                        role="menuitem"
                        className="mt-4 inline-flex w-fit items-center text-sm font-medium text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                      >
                        {link.featured.ctaLabel}
                      </NavLink>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MegaLink({
  to,
  end,
  title,
  description,
  icon: Icon,
  index,
  reduce,
}: {
  to: string;
  end?: boolean;
  title: string;
  description?: string;
  icon?: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  index: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : index * 0.03, duration: reduce ? 0.01 : 0.2, ease: NAVBAR_EASE }}
    >
      <NavLink
        to={to}
        end={end}
        role="menuitem"
        className={({ isActive }) =>
          `flex gap-3 rounded-xl px-3 py-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 ${
            isActive ? 'bg-primary-50' : 'hover:bg-neutral-50'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {Icon && (
              <span
                className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isActive ? 'bg-primary-100 text-primary-700' : 'bg-neutral-100 text-neutral-600'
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
                {title}
              </span>
              {description && (
                <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500">
                  {description}
                </span>
              )}
            </span>
          </>
        )}
      </NavLink>
    </motion.div>
  );
}
