import { useEffect, useRef, useState } from 'react';

const SCROLL_SOLID_AT = 16;

export type NavbarScrollState = {
  isScrolled: boolean;
  /** Always false — header stays visible while scrolling. */
  isHidden: boolean;
};

/**
 * Tracks solid vs transparent header state.
 * Smart-hide is disabled so the bar remains visible on scroll.
 */
export function useNavbarScroll(_forceVisible = false): NavbarScrollState {
  const [isScrolled, setIsScrolled] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      setIsScrolled(window.scrollY > SCROLL_SOLID_AT);
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { isScrolled, isHidden: false };
}
