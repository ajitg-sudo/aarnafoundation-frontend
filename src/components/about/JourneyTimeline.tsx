import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, Calendar } from 'lucide-react';
import { milestones } from '../../data/aboutContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TimelineMilestone = {
  type: 'milestone';
  year: string;
  title: string;
  description: string;
  impact?: string;
  impactLabel?: string;
  index: number;
};

const timelineItems = (() => {
  let index = 0;
  return milestones.map((item) => {
    if (item.type === 'phase') return item;
    const entry: TimelineMilestone = { ...item, index };
    index += 1;
    return entry;
  });
})();

// Small vertical offsets (desktop only) so cards don't sit on a rigid grid
const STAGGER = ['', 'md:mt-6', 'md:mt-2', 'md:mt-10'];

/**
 * NEW: splits "25,000+ Ration Kits Distributed" into
 *   value = "25,000+", label = "Ration Kits Distributed"
 * Also handles "₹5+ Cr CSR Funds Deployed". Returns null if there is no
 * leading number (the card then shows the text as a plain label).
 */
function splitImpact(impact: string): { value: string; label: string } | null {
  const m = impact.match(/^(₹?\s?[\d,.]+\+?(?:\s?(?:Cr|L|K|M))?)\s+(.+)$/);
  return m ? { value: m[1].trim(), label: m[2].trim() } : null;
}

function showParts(item: HTMLElement) {
  item.querySelectorAll('[data-journey-card], [data-journey-node], [data-journey-chip], [data-journey-link]').forEach((part) => {
    gsap.set(part, { clearProps: 'transform,opacity,visibility' });
  });
}

export default function JourneyTimeline() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      /* ---------- Winding path through every node ---------- */
      const track = root.querySelector<HTMLElement>('[data-journey-track]');
      const svg = root.querySelector<SVGSVGElement>('[data-journey-svg]');
      const base = root.querySelector<SVGPathElement>('[data-journey-base]');
      const prog = root.querySelector<SVGPathElement>('[data-journey-progress]');
      const dot = root.querySelector<SVGGElement>('[data-journey-dot]');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let pts: { x: number; y: number }[] = [];
      let len = 0;

      const build = () => {
        if (!track || !svg || !base || !prog) return;
        const tr = track.getBoundingClientRect();
        pts = Array.from(root.querySelectorAll<HTMLElement>('[data-journey-node]')).map((n) => {
          const r = n.getBoundingClientRect();
          return { x: r.left + r.width / 2 - tr.left, y: r.top + r.height / 2 - tr.top };
        });
        if (pts.length < 2) return;

        let d = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 1; i < pts.length; i += 1) {
          const a = pts[i - 1];
          const b = pts[i];
          const my = (a.y + b.y) / 2;
          d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
        }

        svg.setAttribute('width', String(tr.width));
        svg.setAttribute('height', String(tr.height));
        svg.setAttribute('viewBox', `0 0 ${tr.width} ${tr.height}`);
        base.setAttribute('d', d);
        prog.setAttribute('d', d);
        len = prog.getTotalLength();
        prog.style.strokeDasharray = String(len);
        prog.style.strokeDashoffset = reduced ? '0' : String(len);
      };

      const render = (p: number) => {
        if (!track || !prog || !len || pts.length < 2) return;
        const yMark = p * track.offsetHeight;
        let lo = 0;
        let hi = len;
        for (let i = 0; i < 22; i += 1) {
          const mid = (lo + hi) / 2;
          if (prog.getPointAtLength(mid).y < yMark) lo = mid;
          else hi = mid;
        }
        const L = yMark >= pts[pts.length - 1].y ? len : yMark <= pts[0].y ? 0 : lo;
        prog.style.strokeDashoffset = String(len - L);
        if (dot) {
          const pt = prog.getPointAtLength(L);
          dot.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
          dot.setAttribute('opacity', p > 0 ? '1' : '0');
        }
      };

      build();

      if (reduced) {
        const ro = new ResizeObserver(build);
        if (track) ro.observe(track);
        return () => ro.disconnect();
      }

      ScrollTrigger.config({ ignoreMobileResize: true });

      if (track) {
        const st = ScrollTrigger.create({
          trigger: track,
          start: 'top 60%',
          end: 'bottom 60%',
          onUpdate: (self) => render(self.progress),
          onRefresh: (self) => {
            build();
            render(self.progress);
          },
        });
        render(st.progress);
      }
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      if (track) ro.observe(track);
      /* ---------- end of path code ---------- */

      const heading = root.querySelector('[data-journey-heading]');
      if (heading) {
        gsap.from(heading, {
          y: 16,
          duration: 0.5,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
        });
      }

      const items = gsap.utils.toArray<HTMLElement>('[data-journey-item]');
      items.forEach((item) => {
        delete item.dataset.shown;
        const node = item.querySelector('[data-journey-node]');
        const link = item.querySelector<HTMLElement>('[data-journey-link]');
        const card = item.querySelector('[data-journey-card]');
        const chip = item.querySelector('[data-journey-chip]');
        const ping = item.querySelector('[data-journey-ping]');

        const timeline = gsap.timeline({
          paused: true,
          onComplete: () => showParts(item),
        });

        if (node) {
          timeline.from(
            node,
            { scale: 0.82, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false },
            0
          );
        }
        if (link) {
          timeline.from(
            link,
            {
              scaleX: 0,
              duration: 0.3,
              ease: 'power2.out',
              immediateRender: false,
              transformOrigin: link.dataset.origin || 'center center',
            },
            0
          );
        }
        if (card) {
          timeline.from(card, { y: 16, duration: 0.45, ease: 'power3.out', immediateRender: false }, 0);
        }
        if (chip) {
          timeline.from(chip, { y: 8, duration: 0.3, ease: 'power2.out', immediateRender: false }, 0.08);
        }

        /* NEW: count-up on the big impact number */
        const countEl = item.querySelector<HTMLElement>('[data-journey-count]');
        if (countEl) {
          // The real value always comes from the data-final attribute, never from
          // the current text, so React StrictMode's double-run can't corrupt it.
          const finalText = countEl.dataset.final ?? '';
          const found = finalText.match(/[\d,]+(\.\d+)?/);
          const textNode = countEl.firstChild; // update this node in place; React keeps owning it
          if (found && textNode) {
            const target = parseFloat(found[0].replace(/,/g, ''));
            const before = finalText.slice(0, found.index);
            const after = finalText.slice((found.index ?? 0) + found[0].length);
            const state = { v: 0 };
            timeline.fromTo(
              state,
              { v: 0 },
              {
                v: target,
                duration: 1.4,
                ease: 'power3.out',
                immediateRender: false,
                onUpdate: () => {
                  textNode.nodeValue = before + Math.round(state.v).toLocaleString('en-US') + after;
                },
                onComplete: () => {
                  textNode.nodeValue = finalText;
                },
              },
              0.2
            );
          }
        }

        const play = () => {
          if (item.dataset.shown === 'true') return;
          item.dataset.shown = 'true';
          if (ping) {
            ping.classList.remove('opacity-0');
            ping.classList.add('animate-ping', 'opacity-60');
            window.setTimeout(() => {
              ping.classList.remove('animate-ping', 'opacity-60');
              ping.classList.add('opacity-0');
            }, 700);
          }
          timeline.play();
        };

        ScrollTrigger.create({
          trigger: item,
          start: 'top 95%',
          once: true,
          onEnter: play,
        });

        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) play();
      });

      return () => {
        ro.disconnect();
        // put every number back to its real value if the effect is torn down mid-animation
        root.querySelectorAll<HTMLElement>('[data-journey-count]').forEach((el) => {
          if (el.firstChild && el.dataset.final) el.firstChild.nodeValue = el.dataset.final;
        });
      };
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="section relative bg-gradient-to-b from-primary-50/70 via-white to-white"
    >
      <div className="container-custom relative">
        <div data-journey-heading className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <h2 className="mb-4">Our Journey, 2011 to 2026</h2>
          <span
            className="mx-auto mb-4 block h-1 w-16 rounded-full bg-gradient-to-r from-primary-400 to-primary-700"
            aria-hidden
          />
          <p className="text-lg text-neutral-600">
            From 2 children to a growing circle of care
          </p>
        </div>

        <div data-journey-track className="relative mx-auto max-w-5xl">
          <svg
            data-journey-svg
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <path
              data-journey-base
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="2 8"
              strokeLinecap="round"
              className="text-primary-200"
            />
            <path
              data-journey-progress
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              className="text-primary-500"
            />
            <g data-journey-dot opacity="0" className="text-primary-500">
              <circle r="16" fill="currentColor" opacity="0.18" />
              <circle r="7" fill="#fff" stroke="currentColor" strokeWidth="3" />
            </g>
          </svg>

          <div className="flex flex-col gap-8 sm:gap-10">
            {timelineItems.map((item) => {
              if (item.type === 'phase') {
                return (
                  <div key={item.id} data-journey-item className="relative pl-12 pt-1 md:pl-0 md:pt-12">
                    <div
                      data-journey-node
                      className="absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary-700 shadow-md ring-4 ring-white md:left-[calc(50%-16px)] md:top-0"
                    >
                      <Award className="h-4 w-4 text-white" />
                    </div>
                    <div data-journey-card className="md:mx-auto md:max-w-lg md:text-center">
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 px-5 py-5 text-white shadow-lg shadow-primary-900/10 sm:px-6">
                        <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10" aria-hidden />
                        <p className="relative mb-1 text-sm font-semibold uppercase tracking-wider text-primary-100">
                          {item.span}
                        </p>
                        <h3 className="relative text-xl font-semibold text-white">{item.title}</h3>
                      </div>
                    </div>
                  </div>
                );
              }

              const onLeft = item.index % 2 === 0;
              const isTarget = item.impactLabel === 'Target';
              const stat = item.impact ? splitImpact(item.impact) : null;

              return (
                <div
                  key={`${item.year}-${item.title}`}
                  data-journey-item
                  className={`relative pl-12 md:pl-0 ${STAGGER[item.index % STAGGER.length]}`}
                >
                  <div
                    data-journey-node
                    className={`absolute left-0 top-0 z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-md ring-4 ring-white ${
                      isTarget ? 'bg-amber-500' : 'bg-primary-500'
                    } ${onLeft ? 'md:left-[calc(62%-16px)]' : 'md:left-[calc(38%-16px)]'}`}
                  >
                    <span
                      data-journey-ping
                      className={`absolute inset-0 rounded-full opacity-0 ${
                        isTarget ? 'bg-amber-400' : 'bg-primary-400'
                      }`}
                      aria-hidden
                    />
                    <Calendar className="relative h-4 w-4 text-white" />
                  </div>

                  <span
                    data-journey-link
                    data-origin={onLeft ? 'right center' : 'left center'}
                    aria-hidden
                    className={`absolute top-4 hidden h-px md:block md:w-[calc(18%-16px)] ${
                      isTarget ? 'bg-amber-400' : 'bg-primary-300'
                    } ${onLeft ? 'md:left-[44%] origin-right' : 'md:left-[calc(38%+16px)] origin-left'}`}
                  />

                  {/* CHANGED: removed md:text-right so text is left-aligned like the new design */}
                  <div data-journey-card className={`md:w-[44%] ${onLeft ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    {/* ================= NEW CARD DESIGN ================= */}
                    <article
                      className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${
                        isTarget
                          ? 'border-dashed border-amber-400 bg-amber-50/70'
                          : 'border-neutral-200/80 bg-white hover:border-primary-200'
                      }`}
                    >
                      {/* giant watermark year — first year only, so ranges stay off the copy */}
                      <span
                        aria-hidden
                        className={`pointer-events-none absolute -right-2 -top-4 select-none text-7xl font-black leading-none ${
                          isTarget ? 'text-amber-100' : 'text-neutral-100'
                        }`}
                      >
                        {item.year.slice(0, 4)}
                      </span>

                      <div className="relative">
                        <p
                          className={`mb-3 text-sm font-bold ${
                            isTarget ? 'text-amber-800' : 'text-primary-700'
                          }`}
                        >
                          {item.year}
                        </p>

                        <h3 className="text-lg font-semibold leading-snug text-neutral-900 sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                          {item.description}
                        </p>

                        {item.impact ? (
                          <div
                            data-journey-chip
                            className={`mt-4 inline-flex max-w-full items-baseline gap-2 rounded-xl px-4 py-2 ${
                              isTarget ? 'bg-amber-100' : 'bg-primary-50'
                            }`}
                          >
                            {stat ? (
                              <>
                                <span
                                  data-journey-count
                                  data-final={stat.value}
                                  className={`text-2xl font-extrabold tabular-nums ${
                                    isTarget ? 'text-amber-700' : 'text-primary-700'
                                  }`}
                                >
                                  {stat.value}
                                </span>
                                <span className="text-xs font-medium uppercase tracking-wide text-neutral-600">
                                  {stat.label}
                                </span>
                              </>
                            ) : (
                              <span
                                className={`text-sm font-semibold ${
                                  isTarget ? 'text-amber-700' : 'text-primary-700'
                                }`}
                              >
                                {item.impact}
                              </span>
                            )}
                          </div>
                        ) : null}
                      </div>
                    </article>
                    {/* =============== END NEW CARD DESIGN =============== */}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-12 max-w-xl text-center sm:mt-16">
            <ul className="mb-4 flex flex-wrap items-center justify-center gap-2">
              {['Education', 'Food', 'Care'].map((pillar) => (
                <li
                  key={pillar}
                  className="rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-800 ring-1 ring-primary-100"
                >
                  {pillar}
                </li>
              ))}
            </ul>
            <p className="text-base text-neutral-600 sm:text-lg">
              Every step was taken together, with the people who believed in it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}