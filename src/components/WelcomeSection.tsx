"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WELCOME_CONTENT } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export default function WelcomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const splitInstances: SplitType[] = [];
    const ctx = gsap.context(() => {
      const targets = [headingRef.current, bodyRef.current].filter(
        Boolean
      ) as HTMLElement[];

      targets.forEach((el) => {
        const split = new SplitType(el, { types: "words,chars", tagName: "span" });
        splitInstances.push(split);

        gsap.set(el, { opacity: 1 });

        const tl = gsap.timeline({ paused: true });
        tl.from(split.words, {
          opacity: 0,
          x: "1em",
          duration: 0.6,
          ease: "power2.out",
          delay: 0.2,
          stagger: { amount: 0.25 },
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => tl.play(),
          onLeaveBack: () => {
            tl.progress(1);
            tl.pause();
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section ref={sectionRef} id="welcome" className="section is-welcome">
      <div className="top-cover bg-white is-fix" />
      <div className="custom-container">
        <div className="white-component">
          <div className="white-content-wrapper">
            <h1 ref={headingRef} text-split="" className="text-size-h1">
              {WELCOME_CONTENT.heading}
            </h1>
            <div className="custom-content-margin">
              <p ref={bodyRef} text-split="" className="p-md">
                {WELCOME_CONTENT.body}
              </p>
            </div>
          </div>

          <div className="white-image-wrapper">
            <img
              src={WELCOME_CONTENT.image}
              loading="lazy"
              width={579}
              alt={WELCOME_CONTENT.imageAlt}
              className="white-image"
            />
          </div>
        </div>
      </div>
      <div className="container-md" />
    </section>
  );
}
