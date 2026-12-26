"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

interface SubpageHeroProps {
  title: string;
  bgClass?: "bg-linen" | "bg-white";
  sizeClass?: "is-md" | "is-big";
  image?: string;
  imageAlt?: string;
  useVideo?: boolean;
}

export default function SubpageHero({
  title,
  bgClass = "bg-linen",
  sizeClass = "is-md",
  image,
  imageAlt = "",
  useVideo = false,
}: SubpageHeroProps) {
  const headerRef = useRef<HTMLElement>(null);
  const textParentRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textParentRef.current,
        { opacity: 0, y: "8vh" },
        { opacity: 1, y: 0, duration: 1.0, delay: 1.65, ease: "power3.out" }
      );

      // Scroll-driven heading parallax & subtle shadow fade (matches IX2 a-71)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      tl.to(textParentRef.current, { y: "-8vh", ease: "none" }, 0).to(
        shadowRef.current,
        { opacity: 0.25, ease: "none" },
        0
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={headerRef} className={`hero-section ${bgClass}`}>
      <div className="hero-img-wrapper">
        {useVideo ? (
          <div className="video-background w-background-video w-background-video-atom">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={assetPath("/images/hero-video-poster.jpg")}
              style={{
                backgroundImage: `url(${assetPath("/images/hero-video-poster.jpg")})`,
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
            >
              <source src={assetPath("/videos/hero-bg.mp4")} type="video/mp4" />
              <source
                src={assetPath("/videos/hero-bg.webm")}
                type="video/webm"
              />
            </video>
          </div>
        ) : image ? (
          <img
            src={assetPath(image)}
            loading="eager"
            alt={imageAlt || title}
            className="hero-image"
          />
        ) : null}
      </div>

      <div ref={textParentRef} className="super-text-parent">
        <h1 className={`super-text ${sizeClass}`}>{title}</h1>
      </div>

      <div ref={shadowRef} className="hero-shadow" style={{ opacity: 0 }} />
    </header>
  );
}
