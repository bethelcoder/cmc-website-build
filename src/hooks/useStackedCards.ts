import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Cards stop shrinking here, as deep as the original six-card stack goes. */
const MAX_DEPTH = 6;

interface StackedCardsOptions {
  /** Cards to animate, in stacking order. */
  selector: string;
  /** One step per card, as percentages of the wrapper's scroll range. */
  steps: { start: number; end: number }[];
  /** Whether the cards still darken on the last step. */
  darkenLastStep?: boolean;
  /** Screens the effect runs on. */
  media?: string;
}

/**
 * Scroll-driven card stack. In each step one more card joins the stack, and
 * every stacked card shrinks and darkens by 5%. Pass module-level constants for
 * the options: they are read once, on mount.
 */
export function useStackedCards(
  wrapperRef: RefObject<HTMLElement | null>,
  { selector, steps, darkenLastStep = true, media = "all" }: StackedCardsOptions
) {
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const mm = gsap.matchMedia(wrapper);
    mm.add(media, () => {
      const cards = gsap.utils.toArray<HTMLElement>(selector, wrapper);
      gsap.set(cards, { scale: 1, filter: "brightness(100%)" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrapper,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      steps.forEach(({ start, end }, step) => {
        const duration = end - start;
        const darken = darkenLastStep || step < steps.length - 1;
        cards.slice(0, step + 1).forEach((card, i) => {
          const depth = Math.min(step - i + 1, MAX_DEPTH);
          tl.to(card, { scale: 1 - depth * 0.05, duration }, start);
          if (darken) {
            tl.to(
              card,
              { filter: `brightness(${100 - depth * 5}%)`, duration },
              start
            );
          }
        });
      });

      // Pad the timeline to 100 so positions stay true percentages.
      tl.set({}, {}, 100);
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
