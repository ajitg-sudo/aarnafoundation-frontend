import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { donateLinks, isDropdownActive, NAVBAR_EASE, navLinks } from './navConfig';
import NavbarLogo from './NavbarLogo';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const location = useLocation();
  const reduce = Boolean(useReducedMotion());
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const next: Record<string, boolean> = {};
    navLinks.forEach((link) => {
      if (link.children && isDropdownActive(location.pathname, link)) {
        next[link.path] = true;
      }
    });
    setExpandedMenus(next);
  }, [open, location.pathname]);

  const toggleMenu = (path: string) => {
    setExpandedMenus((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-neutral-900/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.22 }}
            onClick={onClose}
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduce ? 0.01 : 0.28, ease: NAVBAR_EASE }}
            className="absolute inset-0 flex flex-col bg-white"
          >
            <div className="flex items-center justify-between gap-4 border-b border-neutral-100 px-4 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
              <NavbarLogo solid compact />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-2"
              aria-label="Mobile primary"
            >
              {navLinks.map((link, index) =>
                link.children ? (
                  <motion.div
                    key={link.path}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.04 + index * 0.03,
                      duration: reduce ? 0.01 : 0.22,
                      ease: NAVBAR_EASE,
                    }}
                    className="border-b border-neutral-100"
                  >
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between py-4 text-lg font-medium transition-colors focus:outline-none focus-visible:text-primary-600 ${
                        isDropdownActive(location.pathname, link)
                          ? 'text-primary-600'
                          : 'text-neutral-900'
                      }`}
                      aria-expanded={!!expandedMenus[link.path]}
                      onClick={() => toggleMenu(link.path)}
                    >
                      {link.name}
                      <ChevronDown
                        className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${
                          expandedMenus[link.path] ? 'rotate-180' : ''
                        }`}
                        aria-hidden
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {expandedMenus[link.path] && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: reduce ? 0.01 : 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-0.5 pb-4 pl-1">
                            {!link.hideOverview && (
                              <NavLink
                                to={link.path}
                                end
                                className={({ isActive }) => mobileSubLinkClass(isActive)}
                                aria-current={
                                  location.pathname === link.path ? 'page' : undefined
                                }
                              >
                                Overview
                              </NavLink>
                            )}
                            {link.children.map((child) => (
                              <NavLink
                                key={child.path}
                                to={child.path}
                                className={({ isActive }) => mobileSubLinkClass(isActive)}
                                aria-current={
                                  location.pathname === child.path ? 'page' : undefined
                                }
                              >
                                {child.name}
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={link.path}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.04 + index * 0.03,
                      duration: reduce ? 0.01 : 0.22,
                      ease: NAVBAR_EASE,
                    }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.end}
                      className={({ isActive }) => mobileLinkClass(isActive)}
                      aria-current={
                        (link.end
                          ? location.pathname === link.path
                          : location.pathname === link.path ||
                            location.pathname.startsWith(`${link.path}/`))
                          ? 'page'
                          : undefined
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                )
              )}
            </nav>

            <div className="sticky bottom-0 space-y-2 border-t border-neutral-100 bg-white px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                I want to Donate
              </p>
              {donateLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 ${
                    item.path.includes('monetary')
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'border border-neutral-200 text-neutral-800 hover:bg-neutral-50'
                  }`}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function mobileLinkClass(isActive: boolean) {
  return `block border-b border-neutral-100 py-4 text-lg font-medium transition-colors ${
    isActive ? 'text-primary-600' : 'text-neutral-900'
  }`;
}

function mobileSubLinkClass(isActive: boolean) {
  return `block rounded-lg px-3 py-2.5 text-base transition-colors ${
    isActive ? 'bg-primary-50 font-medium text-primary-600' : 'text-neutral-600'
  }`;
}
