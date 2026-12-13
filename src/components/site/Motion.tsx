'use client';

import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Site-wide motion, driven by data attributes so the markup stays server-rendered:
 *
 *   data-hero      first section of a page; its direct children enter in sequence on load
 *   data-reveal    element fades and rises into place when scrolled into view
 *   data-stagger   direct children fade and rise in one after another when scrolled into view
 *   data-parallax  element drifts slightly against the scroll (desktop only)
 *   data-magnetic  element leans toward the pointer on hover (mouse and trackpad only)
 *
 * All content is visible in the HTML. Nothing is hidden by CSS unless the inline script in the
 * root layout has added `motion-init` to <html>, and that class is removed here (or after a
 * timeout if this script never runs). People who prefer reduced motion get no animation at all.
 */

const INIT_CLASS = 'motion-init';
let firstRun = true;

export default function Motion() {
  const pathname = usePathname();

  useGSAP(
    (_context, contextSafe) => {
      const root = document.documentElement;
      // On the first load, play the hero entrance only if the pre-paint class is still there.
      // If the fallback timer already revealed the page, don't hide it again.
      const playHero = !firstRun || root.classList.contains(INIT_CLASS);
      firstRun = false;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          finePointer: '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { motion, desktop, finePointer } = ctx.conditions as Record<string, boolean>;
          if (!motion) return;
          const cleanups: Array<() => void> = [];
          // Reveals use opacity (not autoAlpha/visibility) so content stays in the accessibility
          // tree and focusable. If keyboard focus lands inside something not yet revealed, finish it.
          const pending = new Map<Element, gsap.core.Tween>();
          const onFocusIn = (e: FocusEvent) => {
            const target = e.target as Element | null;
            if (!target) return;
            pending.forEach((tween, el) => {
              if (el.contains(target)) {
                tween.progress(1);
                pending.delete(el);
              }
            });
          };
          document.addEventListener('focusin', onFocusIn);
          cleanups.push(() => document.removeEventListener('focusin', onFocusIn));

          // Hero entrance
          const hero = document.querySelector<HTMLElement>('[data-hero]');
          if (hero && playHero) {
            const items = gsap.utils.toArray<HTMLElement>(hero.children);
            const heading = items.find((el) => el.tagName === 'H1');
            const rest = items.filter((el) => el !== heading);
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            // The heading only moves (never fades) so it is painted at first render for LCP.
            // fromTo, not from: the pre-paint CSS may already hold the start state.
            if (heading) tl.fromTo(heading, { y: 28 }, { y: 0, duration: 1 }, 0);
            tl.fromTo(rest, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 }, 0.08);
          }

          // Single reveals
          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
            const tween = gsap.from(el, {
              opacity: 0,
              y: 32,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              onComplete: () => pending.delete(el),
            });
            pending.set(el, tween);
          });

          // Staggered groups
          gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
            const children = gsap.utils.toArray<HTMLElement>(group.children);
            if (!children.length) return;
            const tween = gsap.from(children, {
              opacity: 0,
              y: 28,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: { trigger: group, start: 'top 85%', once: true },
              onComplete: () => pending.delete(group),
            });
            pending.set(group, tween);
          });

          // Gentle parallax on large media
          if (desktop) {
            gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
              gsap.fromTo(
                el,
                { y: 36 },
                {
                  y: -36,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
                },
              );
            });
          }

          // Magnetic buttons
          if (finePointer) {
            gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((el) => {
              const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
              const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
              const onMove = contextSafe!((e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
                yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
              });
              const onLeave = contextSafe!(() => {
                xTo(0);
                yTo(0);
              });
              el.addEventListener('pointermove', onMove);
              el.addEventListener('pointerleave', onLeave);
              cleanups.push(() => {
                el.removeEventListener('pointermove', onMove);
                el.removeEventListener('pointerleave', onLeave);
              });
            });
          }

          return () => cleanups.forEach((fn) => fn());
        },
      );

      // Initial states are now applied inline by GSAP, so the pre-paint CSS can go.
      root.classList.remove(INIT_CLASS);

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
