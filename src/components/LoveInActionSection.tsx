"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LoveInActionSection() {
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parentEl = parentRef.current;
    if (!parentEl) return;

    const ctx = gsap.context(() => {
      // Exact scroll-scrubbed choreography matching Webflow IX2 a-101
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: parentEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Set initial states
      gsap.set(".circle", { width: "0em", height: "0em", opacity: 0 });
      gsap.set(".love-p .sp", { opacity: 0, yPercent: 55 });
      gsap.set(".love-in-action-heaidng .sp", { opacity: 0, yPercent: 50 });

      // 20% -> 36%: Circle expands 0 -> 36em, fades in by 32%
      tl.to(".circle", { opacity: 1, duration: 12, ease: "sine.out" }, 20);
      tl.to(
        ".circle",
        { width: "36em", height: "36em", duration: 16, ease: "sine.out" },
        20
      );

      // 27% -> 35%: "our mission is love in action" staggered words
      const phraseWords = [
        { sel: ".sp._1", start: 27, end: 30, y: 60 },
        { sel: ".sp._2", start: 28, end: 31, y: 60 },
        { sel: ".sp._3", start: 29, end: 32, y: 50 },
        { sel: ".sp._4", start: 30, end: 33, y: 50 },
        { sel: ".sp._5", start: 31, end: 34, y: 50 },
        { sel: ".sp._6", start: 32, end: 35, y: 50 },
      ];
      phraseWords.forEach(({ sel, start, end, y }) => {
        tl.fromTo(
          sel,
          { opacity: 0, yPercent: y },
          { opacity: 1, yPercent: 0, duration: end - start, ease: "sine.out" },
          start
        );
      });

      // 36% -> 52%: Giant letters "LOVE", "IN", "ACTION"
      const letters = [
        { sel: ".sp.l1", start: 36, end: 41, y: 60 },
        { sel: ".sp.l2", start: 37, end: 42, y: 50 },
        { sel: ".sp.l3", start: 38, end: 43, y: 40 },
        { sel: ".sp.l4", start: 39, end: 44, y: 30 },
        { sel: ".sp.i1", start: 41, end: 46, y: 40 },
        { sel: ".sp.i2", start: 42, end: 47, y: 40 },
        { sel: ".sp.a1", start: 43, end: 47, y: 60 },
        { sel: ".sp.a2", start: 44, end: 48, y: 50 },
        { sel: ".sp.a3", start: 45, end: 49, y: 45 },
        { sel: ".sp.a4", start: 46, end: 50, y: 40 },
        { sel: ".sp.a5", start: 47, end: 51, y: 35 },
        { sel: ".sp.s6", start: 48, end: 52, y: 30 },
      ];
      letters.forEach(({ sel, start, end, y }) => {
        tl.fromTo(
          sel,
          { opacity: 0, yPercent: y },
          { opacity: 1, yPercent: 0, duration: end - start, ease: "sine.out" },
          start
        );
      });

      // 52% -> 100%: Circle expands massively to 250em and fades out, container shifts up
      tl.to(
        ".circle",
        {
          width: "250em",
          height: "250em",
          opacity: 0,
          duration: 48,
          ease: "power1.inOut",
        },
        52
      );
      tl.to(
        ".love-in-action-container",
        { yPercent: -10, duration: 100, ease: "none" },
        0
      );
    }, parentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="mission" className="section is-gray">
      <div ref={parentRef} className="love-in-action-parent">
        <div className="love-in-action-container">
          <div className="sticky-center">
            <div className="love-p-wrap">
              <p className="love-p">
                <span className="sp _1">our</span>{" "}
                <span className="sp _2">mission</span>{" "}
                <span className="sp _3">is</span>
                <br />
                <span className="sp _4">love</span>{" "}
                <span className="sp _5">in</span>{" "}
                <span className="sp _6">action</span>
              </p>
            </div>
            <div className="circle" />
          </div>

          <div className="text-animation-box is-love">
            <p className="love-in-action-heaidng is-love">
              <span className="sp l1">l</span>
              <span className="sp l2">o</span>
              <span className="sp l3">v</span>
              <span className="sp l4">e</span>
            </p>
          </div>

          <div className="text-animation-box is-in">
            <p className="love-in-action-heaidng is-in">
              <span className="sp i1">i</span>
              <span className="sp i2">n</span>
            </p>
          </div>

          <div className="text-animation-box is-action">
            <p className="love-in-action-heaidng is-action">
              <span className="sp a1">a</span>
              <span className="sp a2">c</span>
              <span className="sp a3">t</span>
              <span className="sp a4">i</span>
              <span className="sp a5">o</span>
              <span className="sp s6">n</span>
            </p>
          </div>
        </div>
      </div>
      <div className="bottom-cover bg-linen" />
      <div className="top-cover bg-linen" />
    </section>
  );
}
