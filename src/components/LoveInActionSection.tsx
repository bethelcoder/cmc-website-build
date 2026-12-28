"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MISSION_CONTENT } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

// Stylesheet positions for the giant words: top left, middle right, bottom.
const WORD_POSITIONS = ["is-love", "is-in", "is-action"];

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

      // 27% -> 35%: small centre phrase, word by word
      gsap.utils.toArray<HTMLElement>(".love-p .sp").forEach((word, i) => {
        tl.fromTo(
          word,
          { opacity: 0, yPercent: 55 },
          { opacity: 1, yPercent: 0, duration: 3, ease: "sine.out" },
          27 + i
        );
      });

      // 36% -> 52%: giant words, letter by letter
      gsap.utils
        .toArray<HTMLElement>(".love-in-action-heaidng .sp")
        .forEach((letter, i) => {
          tl.fromTo(
            letter,
            { opacity: 0, yPercent: 50 },
            { opacity: 1, yPercent: 0, duration: 5, ease: "sine.out" },
            36 + i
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
                {MISSION_CONTENT.phrase.map((line, lineIdx) => (
                  <Fragment key={lineIdx}>
                    {lineIdx > 0 && <br />}
                    {line.map((word, wordIdx) => (
                      <Fragment key={wordIdx}>
                        <span className="sp">{word}</span>{" "}
                      </Fragment>
                    ))}
                  </Fragment>
                ))}
              </p>
            </div>
            <div className="circle" />
          </div>

          {MISSION_CONTENT.words.map((word, wordIdx) => (
            <div
              key={word}
              className={`text-animation-box ${WORD_POSITIONS[wordIdx]}`}
            >
              <p
                className={`love-in-action-heaidng ${WORD_POSITIONS[wordIdx]}`}
              >
                {[...word].map((letter, letterIdx) => (
                  <span key={letterIdx} className="sp">
                    {letter}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="bottom-cover bg-linen" />
      <div className="top-cover bg-linen" />
    </section>
  );
}
