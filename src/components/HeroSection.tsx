"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Splide from "@splidejs/splide";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_SLIDES } from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const mainSliderRef = useRef<HTMLDivElement>(null);
  const thumbSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mainSliderRef.current || !thumbSliderRef.current) return;

    // Dual-synced Splide sliders (exact config from original inline scripts)
    const main = new Splide(mainSliderRef.current, {
      type: "fade",
      rewind: true,
      autoplay: true,
      pagination: false,
      arrows: false,
    });

    const thumbnails = new Splide(thumbSliderRef.current, {
      perPage: 1,
      perMove: 1,
      focus: 0,
      type: "slide",
      gap: "0vw",
      arrows: true,
      pagination: true,
      speed: 1200,
      dragAngleThreshold: 30,
      autoWidth: false,
      rewind: true,
      rewindSpeed: 700,
      autoplay: true,
      waitForTransition: false,
      updateOnMove: true,
      trimSpace: false,
    });

    main.sync(thumbnails);
    main.mount();
    thumbnails.mount();

    // Hero load animation (matching Webflow IX2 a-90 + a-7 initial desktop offset)
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 992px)", () => {
        gsap.fromTo(
          sliderContainerRef.current,
          { opacity: 0, y: "10vh" },
          {
            opacity: 1,
            y: "-4vh",
            duration: 1.1,
            delay: 1.75,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          heroSectionRef.current,
          { height: "110vh" },
          {
            height: "92vh",
            duration: 1.0,
            delay: 1.7,
            ease: "power3.out",
            clearProps: "height",
          }
        );

        // Scroll-driven thumbnail parallax & scale (IX2 a-7)
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        scrollTl
          .fromTo(
            sliderContainerRef.current,
            { y: "-4vh", scale: 1 },
            { y: "-4vh", scale: 0.9, ease: "none" },
            0
          )
          .to(shadowRef.current, { opacity: 0.25, ease: "none" }, 0);
      });

      mm.add("(max-width: 991px)", () => {
        gsap.fromTo(
          sliderContainerRef.current,
          { opacity: 0, y: "6vh" },
          { opacity: 1, y: 0, duration: 0.9, delay: 1.65, ease: "power3.out" }
        );
      });
    }, heroSectionRef);

    return () => {
      ctx.revert();
      thumbnails.destroy();
      main.destroy();
    };
  }, []);

  return (
    <header ref={heroSectionRef} className="hero-section">
      <div ref={sliderContainerRef} className="hero-slider-container">
        <div
          ref={thumbSliderRef}
          id="thumbnail-slider"
          className="splide is-thumbnail"
        >
          <p className="whats-on-splide">WHAT’S on</p>

          <div className="splide__track is-thumbnail w-dyn-list">
            <ul role="list" className="splide__list is-thumbnail w-dyn-items">
              {HERO_SLIDES.map((slide) => (
                <li
                  key={slide.id}
                  role="listitem"
                  className="splide__slide is-thumbnail w-dyn-item"
                >
                  <div className="splide-item">
                    <p className="splide-heading">{slide.title}</p>
                  </div>
                  <div className="splide-button-content-wrap">
                    <p className="p-md is-splide">{slide.description}</p>
                    {slide.buttonHref.startsWith("/") ? (
                      <Link
                        href={slide.buttonHref}
                        className="button is-splide w-button"
                      >
                        {slide.buttonLabel}
                      </Link>
                    ) : (
                      <a
                        href={slide.buttonHref}
                        className="button is-splide w-button"
                      >
                        {slide.buttonLabel}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="splide__arrows is-thumbnail">
            <button
              type="button"
              aria-label="Previous slide"
              className="splide__arrow splide__arrow--prev thumbnail-arrow-slider is-prev"
            >
              <img
                src={assetPath("/images/thumbnail-left-arrow.svg")}
                alt="Previous"
                className="splide-arrow_img"
              />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="splide__arrow splide__arrow--next thumbnail-arrow-slider is-next"
            >
              <img
                src={assetPath("/images/thumbnail-right-arrow.svg")}
                alt="Next"
                className="splide-arrow_img"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="hero-img-wrapper">
        <div ref={mainSliderRef} id="main-slider" className="splide is-hero">
          {/* Primary looping hero background video */}
          <div className="video-background is-home w-background-video w-background-video-atom">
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
              <source src={assetPath("/videos/hero-bg.webm")} type="video/webm" />
            </video>
          </div>

          <div className="splide__track is-hero w-dyn-list">
            <ul role="list" className="splide__list is-hero w-dyn-items">
              {HERO_SLIDES.map((slide) => (
                <li
                  key={slide.id}
                  role="listitem"
                  className="splide__slide is-hero w-dyn-item"
                >
                  {slide.image ? (
                    <img
                      src={slide.image}
                      loading="eager"
                      alt={slide.title}
                      className="hero-image"
                    />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        ref={shadowRef}
        className="hero-shadow desktop-hidden"
        style={{ opacity: 0 }}
      />
    </header>
  );
}
