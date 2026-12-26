"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PageTransitionProps {
  subtitle?: string;
}

export default function PageTransition({
  subtitle = "welcome home",
}: PageTransitionProps) {
  const [hidden, setHidden] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.add("no-scroll-transition");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("no-scroll-transition");
          setHidden(true);
        },
      });

      // Exact IX2 a-81 timings:
      // Slide transition text left (-100%), then scale down curtain background
      tl.to([text1Ref.current, text2Ref.current], {
        xPercent: -100,
        duration: 1.5,
        ease: "power4.inOut",
        delay: 0.15,
      }).to(
        bgRef.current,
        {
          scale: 0,
          duration: 0.75,
          ease: "power2.inOut",
        },
        "-=0.1"
      );
    });

    return () => {
      document.body.classList.remove("no-scroll-transition");
      ctx.revert();
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className="transition"
      style={{ display: "block", pointerEvents: "none" }}
      aria-hidden="true"
    >
      <div className="transition-content">
        <div
          ref={bgRef}
          className="transition-bg"
          style={{ transformOrigin: "50% 50%" }}
        >
          <div className="transition-text-wrap is-transition">
            <div
              ref={text1Ref}
              className="page-transition-text is-soul-church is--home"
            >
              soul church
            </div>
          </div>
          <div className="transition-text-wrap is-transition">
            <div ref={text2Ref} className="page-transition-text is-home">
              {subtitle}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
