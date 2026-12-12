import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { galleryAlbums, type GalleryAlbum, type GalleryShot } from '../data/galleryContent';

/* -------------------------------------------------------------------------- */
/*  Types & helpers                                                           */
/* -------------------------------------------------------------------------- */

type AlbumView = GalleryAlbum & { shots: GalleryShot[] };
type OpenShot = GalleryShot & { album: string; albumId: string; key: string };

const frameCycle = ['aspect-[4/5]', 'aspect-[3/2]', 'aspect-square', 'aspect-[5/4]', 'aspect-[4/3]'];
const stripWidth = ['w-[68vw] sm:w-72', 'w-[78vw] sm:w-96', 'w-[62vw] sm:w-80', 'w-[72vw] sm:w-[22rem]'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const smooth = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

const shotKey = (albumId: string, index: number, src: string) => `${albumId}-${index}-${src}`;

/** Curated album covers for the hero collage (one photo each, diverse programs). */
const HERO_COVER_IDS = [
  'vidyadaan',
  'ann-daan',
  'empowerher',
  'toy-distribution',
  'cleanup-drive',
  'celebrations',
] as const;

const heroCovers = HERO_COVER_IDS.map((id) => {
  const album = galleryAlbums.find((a) => a.id === id);
  const shot = album?.shots.find((s) => s.kind === 'photo');
  return shot?.src ?? null;
}).filter((src): src is string => Boolean(src));

type HeroSlot = {
  className: string;
  rotate: number;
  delay: number;
  floatDelay: string;
  start: number;
};

/** Centered fan — cards live inside a relative stage under the title. */
const heroSlots: HeroSlot[] = [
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

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

const Gallery: React.FC = () => {
  const [albumId, setAlbumId] = useState<string>(() => {
    if (typeof window === 'undefined') return 'all';
    const id = window.location.hash.replace('#', '');
    return galleryAlbums.some((a) => a.id === id) ? id : 'all';
  });
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const totalShots = useMemo(
    () => galleryAlbums.reduce((sum, album) => sum + album.shots.length, 0),
    []
  );

  const visibleAlbums = useMemo(
    () =>
      galleryAlbums
        .filter((a) => albumId === 'all' || a.id === albumId)
        .map((album) => ({ ...album, shots: album.shots }))
        .filter((a) => a.shots.length > 0),
    [albumId]
  );

  const matchCount = useMemo(
    () => visibleAlbums.reduce((sum, a) => sum + a.shots.length, 0),
    [visibleAlbums]
  );

  const flatShots = useMemo<OpenShot[]>(
    () =>
      visibleAlbums.flatMap((album) =>
        album.shots.map((shot, index) => ({
          ...shot,
          album: album.title,
          albumId: album.id,
          key: shotKey(album.id, index, shot.src),
        }))
      ),
    [visibleAlbums]
  );

  const activeIndex = activeKey ? flatShots.findIndex((s) => s.key === activeKey) : -1;
  const openedAlbum = albumId !== 'all';

  /* Close the lightbox if filtering removed the open shot. */
  useEffect(() => {
    if (activeKey && activeIndex < 0) setActiveKey(null);
  }, [activeKey, activeIndex]);

  /* Deep-link: keep the hash in sync with the open album. */
  useEffect(() => {
    const url = albumId === 'all' ? window.location.pathname + window.location.search : `#${albumId}`;
    window.history.replaceState(null, '', url);
  }, [albumId]);

  /* Keep the active chip centred in the scrolling nav. */
  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    el?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth() });
  }, [albumId]);

  const openAlbum = useCallback((id: string) => {
    setAlbumId(id);
    const top = (headerRef.current?.offsetHeight ?? 0) - 8;
    window.scrollTo({ top: Math.max(top, 0), behavior: smooth() });
  }, []);

  const closeBox = useCallback(() => setActiveKey(null), []);
  const stepBox = useCallback(
    (step: number) => {
      if (flatShots.length < 2 || activeIndex < 0) return;
      setActiveKey(flatShots[(activeIndex + step + flatShots.length) % flatShots.length].key);
    },
    [flatShots, activeIndex]
  );

  return (
    <div className="bg-[#f3efe8] text-neutral-900">
      {/* ------------------------------ Hero ------------------------------ */}
      <header
        ref={headerRef}
        aria-labelledby="gallery-hero"
        className="relative isolate overflow-hidden pb-28 pt-32 md:pb-40 md:pt-44"
      >
        <div
          className="absolute inset-0 -z-20 scale-105 bg-cover bg-center"
          style={{ backgroundImage: 'url("Ngo Images/Gallary hero.webp")' }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c1712]/90 via-[#1c1712]/70 to-[#1c1712]/30"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#f3efe8] to-transparent"
          aria-hidden
        />

        <div className="container-custom relative z-10 text-center">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-secondary-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-secondary-300" aria-hidden />
            {galleryAlbums.length} albums · {totalShots} moments
          </p>
          <h1 id="gallery-hero" className="mx-auto mb-3 max-w-4xl text-balance text-white drop-shadow-sm">
            Photo Gallery
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-white/85 md:mb-10 md:text-lg">
            Classrooms, kitchens, workshops, and the shore — moments from every program.
          </p>

          <HeroFloatingCollage />
        </div>
      </header>

      {/* --------------------------- Album chips --------------------------- */}
      <nav
        aria-label="Albums"
        className="sticky top-20 z-30 border-y border-[#e4ddd2] bg-[#f3efe8]/90 backdrop-blur-md md:top-24"
      >
        <div
          ref={navRef}
          className="container-custom flex gap-2 overflow-x-auto py-3 text-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <Chip
            active={albumId === 'all'}
            onClick={() => openAlbum('all')}
            count={galleryAlbums.reduce((s, a) => s + a.shots.length, 0)}
          >
            All albums
          </Chip>
          {galleryAlbums.map((album) => (
            <Chip
              key={album.id}
              active={albumId === album.id}
              disabled={album.shots.length === 0}
              onClick={() => openAlbum(album.id)}
              count={album.shots.length}
            >
              {album.title}
            </Chip>
          ))}
        </div>
      </nav>

      {/* ------------------------------ Body ------------------------------ */}
      <main className="container-custom py-8 md:py-12">
        <p className="sr-only" aria-live="polite">
          {matchCount} photos shown
        </p>

        {visibleAlbums.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg text-neutral-700">No photos in this album.</p>
            <button
              type="button"
              onClick={() => openAlbum('all')}
              className="mt-4 text-sm font-medium text-primary-800 underline decoration-primary-300 underline-offset-4 hover:decoration-primary-700"
            >
              View all albums
            </button>
          </div>
        ) : openedAlbum ? (
          visibleAlbums.map((album) => (
            <AlbumWall key={album.id} album={album} onOpen={setActiveKey} onBack={() => openAlbum('all')} />
          ))
        ) : (
          <div className="space-y-14 md:space-y-20">
            {visibleAlbums.map((album, i) => (
              <Filmstrip key={album.id} album={album} index={i} onOpen={setActiveKey} onExpand={openAlbum} />
            ))}
          </div>
        )}
      </main>

      {activeIndex >= 0 && (
        <Lightbox shots={flatShots} index={activeIndex} onClose={closeBox} onStep={stepBox} onJump={setActiveKey} />
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Chip                                                                      */
/* -------------------------------------------------------------------------- */

function Chip({
  active,
  disabled,
  count,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  count: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? 'border-primary-800 bg-primary-800 text-white shadow-sm'
          : 'border-[#e0d8cb] bg-white/60 text-neutral-600 hover:border-neutral-400 hover:text-neutral-900'
      }`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span className={`text-xs tabular-nums ${active ? 'text-white/70' : 'text-neutral-400'}`}>{count}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Filmstrip (all-albums view)                                               */
/* -------------------------------------------------------------------------- */

function Filmstrip({
  album,
  index,
  onOpen,
  onExpand,
}: {
  album: AlbumView;
  index: number;
  onOpen: (key: string) => void;
  onExpand: (id: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    measure();
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, [measure, album.shots.length]);

  const scrollBy = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: smooth() });

  return (
    <section aria-labelledby={`album-${album.id}`} className="border-t border-[#e3dbd0] pt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-display text-xs tracking-[0.22em] text-primary-700">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h2 id={`album-${album.id}`} className="mt-1 text-2xl md:text-3xl">
            {album.title}
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600 md:text-base">{album.summary}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden gap-2 md:flex">
            <ArrowButton dir="left" disabled={edge.start} onClick={() => scrollBy(-1)} />
            <ArrowButton dir="right" disabled={edge.end} onClick={() => scrollBy(1)} />
          </div>
          <button
            type="button"
            onClick={() => onExpand(album.id)}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary-800"
          >
            <span className="underline decoration-primary-300 underline-offset-4 group-hover:decoration-primary-700">
              Open album · {album.shots.length}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f3efe8] to-transparent transition-opacity ${
            edge.end ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          ref={scroller}
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
        >
          {album.shots.map((shot, i) => {
            const key = shotKey(album.id, i, shot.src);
            const width = i === 0 ? 'w-[84vw] sm:w-[28rem]' : stripWidth[i % stripWidth.length];
            return (
              <ShotButton
                key={key}
                shot={shot}
                shotId={key}
                onOpen={onOpen}
                eager={index === 0 && i < 2}
                className={`h-56 shrink-0 snap-start sm:h-72 lg:h-80 ${width}`}
                sizes="(min-width: 640px) 28rem, 84vw"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: 'left' | 'right'; disabled: boolean; onClick: () => void }) {
  const Icon = dir === 'left' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'left' ? 'Scroll left' : 'Scroll right'}
      className="rounded-full border border-[#d9d0c2] bg-white/70 p-2 text-neutral-700 transition hover:bg-white disabled:opacity-30"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Album wall (single album view)                                            */
/* -------------------------------------------------------------------------- */

function AlbumWall({
  album,
  onOpen,
  onBack,
}: {
  album: AlbumView;
  onOpen: (key: string) => void;
  onBack: () => void;
}) {
  return (
    <section aria-labelledby={`album-${album.id}`}>
      <button
        type="button"
        onClick={onBack}
        className="group mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary-800"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        <span className="underline decoration-primary-300 underline-offset-4 group-hover:decoration-primary-700">
          All albums
        </span>
      </button>
      <header className="mb-8 max-w-2xl md:mb-10">
        <h2 id={`album-${album.id}`} className="text-3xl md:text-5xl">
          {album.title}
        </h2>
        <p className="mt-3 text-neutral-600 md:text-lg">{album.summary}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.22em] text-neutral-400">{album.shots.length} moments</p>
      </header>

      <div className="columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3">
        {album.shots.map((shot, i) => {
          const key = shotKey(album.id, i, shot.src);
          return (
            <ShotButton
              key={key}
              shot={shot}
              shotId={key}
              onOpen={onOpen}
              eager={i < 3}
              fill
              className={`mb-3 w-full break-inside-avoid sm:mb-4 ${frameCycle[i % frameCycle.length]}`}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
            />
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shot tile                                                                 */
/* -------------------------------------------------------------------------- */

const ShotButton = memo(function ShotButton({
  shot,
  shotId,
  onOpen,
  className,
  sizes,
  eager = false,
  fill = false,
}: {
  shot: GalleryShot;
  shotId: string;
  onOpen: (key: string) => void;
  className: string;
  sizes: string;
  eager?: boolean;
  fill?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  /* Cached images can finish before React attaches onLoad. */
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  const isVideo = shot.kind === 'video';

  return (
    <button
      type="button"
      onClick={() => onOpen(shotId)}
      aria-label={shot.alt}
      className={`group relative overflow-hidden rounded-2xl bg-[#e4ddd2] text-left shadow-[0_10px_30px_-18px_rgba(40,28,16,0.7)] ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(40,28,16,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${className}`}
    >
      {isVideo ? (
        <span className="flex h-full min-h-[9rem] w-full flex-col justify-end bg-gradient-to-br from-[#2c231b] to-[#14110e] p-4 sm:p-5">
          <span className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur transition-transform duration-300 group-hover:scale-110">
            <Play className="h-5 w-5 translate-x-px text-white" aria-hidden />
          </span>
          <span className="line-clamp-2 text-sm font-medium text-white">{shot.alt}</span>
        </span>
      ) : (
        <>
          {!loaded && !failed && <span className="absolute inset-0 animate-pulse bg-[#e4ddd2]" aria-hidden />}
          {failed ? (
            <span className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-neutral-500">
              Image unavailable
            </span>
          ) : (
            <img
              ref={imgRef}
              src={shot.src}
              alt={shot.alt}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              sizes={sizes}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                loaded ? 'opacity-100' : 'opacity-0'
              } ${fill ? 'absolute inset-0' : ''}`}
            />
          )}
          {/* Hover caption (hover-capable devices only) */}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between gap-3 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 pt-14 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:flex">
            <span className="line-clamp-2 text-sm text-white">{shot.alt}</span>
            <Maximize2 className="h-4 w-4 shrink-0 text-white/90" aria-hidden />
          </span>
        </>
      )}
    </button>
  );
});

/* -------------------------------------------------------------------------- */
/*  Lightbox                                                                  */
/* -------------------------------------------------------------------------- */

function Lightbox({
  shots,
  index,
  onClose,
  onStep,
  onJump,
}: {
  shots: OpenShot[];
  index: number;
  onClose: () => void;
  onStep: (step: number) => void;
  onJump: (key: string) => void;
}) {
  const shot = shots[index];
  const [ready, setReady] = useState(false);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => setReady(false), [shot.key]);

  /* Scroll lock, focus handling, keyboard. */
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  /* Preload neighbours for instant navigation. */
  useEffect(() => {
    [-1, 1].forEach((d) => {
      const n = shots[(index + d + shots.length) % shots.length];
      if (n && n.kind !== 'video') new Image().src = n.src;
    });
  }, [index, shots]);

  /* Keep the active thumbnail centred. */
  useEffect(() => {
    railRef.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth() });
  }, [shot.key]);

  const siblings = useMemo(
    () => shots.filter((s) => s.albumId === shot.albumId),
    [shots, shot.albumId]
  );

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0f0c0a]/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={shot.alt}
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 text-white/80 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs tabular-nums tracking-[0.2em]">
          {String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16">
        {shots.length > 1 && (
          <>
            <NavArrow dir="left" onClick={() => onStep(-1)} />
            <NavArrow dir="right" onClick={() => onStep(1)} />
          </>
        )}
        <figure
          className="flex max-h-full w-full max-w-5xl flex-col items-center"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          {shot.kind === 'video' ? (
            /\.(mp4|webm|ogg)(\?.*)?$/i.test(shot.src) ? (
              <video
                key={shot.key}
                controls
                playsInline
                preload="metadata"
                className="max-h-[62vh] w-full rounded-2xl bg-black sm:max-h-[68vh]"
                aria-label={shot.alt}
              >
                <source src={shot.src} type="video/mp4" />
              </video>
            ) : (
              <iframe
                key={shot.key}
                src={shot.src}
                title={shot.alt}
                className="aspect-video w-full rounded-2xl bg-black"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
          ) : (
            <img
              key={shot.key}
              src={shot.src}
              alt={shot.alt}
              decoding="async"
              onLoad={() => setReady(true)}
              className={`max-h-[62vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl transition-opacity duration-300 sm:max-h-[68vh] ${
                ready ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          <figcaption className="mt-4 text-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-secondary-300">{shot.album}</p>
            <p className="mx-auto mt-1 max-w-xl text-sm text-white/85">{shot.alt}</p>
          </figcaption>
        </figure>
      </div>

      {/* Thumbnail rail */}
      {siblings.length > 1 && (
        <div
          ref={railRef}
          className="flex gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:justify-center sm:px-6 [&::-webkit-scrollbar]:hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {siblings.map((s) => {
            const current = s.key === shot.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => onJump(s.key)}
                aria-label={s.alt}
                aria-current={current}
                className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-white/10 transition sm:h-14 sm:w-20 ${
                  current ? 'opacity-100 ring-2 ring-secondary-300' : 'opacity-50 hover:opacity-90'
                }`}
              >
                {s.kind === 'video' ? (
                  <Play className="m-auto h-4 w-4 text-white" aria-hidden />
                ) : (
                  <img src={s.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function NavArrow({ dir, onClick }: { dir: 'left' | 'right'; onClick: () => void }) {
  const Icon = dir === 'left' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={dir === 'left' ? 'Previous photo' : 'Next photo'}
      className={`absolute top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:block ${
        dir === 'left' ? 'left-4' : 'right-4'
      }`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero floating collage                                                     */
/* -------------------------------------------------------------------------- */

function HeroFloatingCollage() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || heroCovers.length < 2) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 4200);
    return () => window.clearInterval(id);
  }, [reduce]);

  if (!heroCovers.length) return null;

  return (
    <div
      className="relative mx-auto h-52 w-full max-w-lg sm:h-64 md:h-72 md:max-w-2xl"
      aria-hidden
    >
      {heroSlots.map((slot, index) => {
        const src = heroCovers[(slot.start + tick) % heroCovers.length] ?? heroCovers[0];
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
              ease: [0.22, 1, 0.36, 1],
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
                  transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
          </motion.figure>
        );
      })}
    </div>
  );
}

export default Gallery;