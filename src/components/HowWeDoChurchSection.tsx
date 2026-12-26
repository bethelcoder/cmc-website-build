"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Splide from "@splidejs/splide";
import { HOW_WE_DO_CHURCH_CARDS } from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

export default function HowWeDoChurchSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    if (!sliderRef.current) return;

    const splide = new Splide(sliderRef.current, {
      perPage: 3,
      perMove: 1,
      focus: 0,
      type: "slide",
      gap: "2em",
      arrows: true,
      pagination: false,
      speed: 600,
      dragAngleThreshold: 30,
      autoWidth: false,
      rewind: true,
      rewindSpeed: 400,
      waitForTransition: false,
      updateOnMove: true,
      trimSpace: false,
      breakpoints: {
        991: { perPage: 2 },
        767: { perPage: 1 },
        479: { perPage: 1 },
      },
    });

    splide.mount();

    return () => {
      splide.destroy();
    };
  }, []);

  return (
    <section id="how-we-do-church" className="section is-noise">
      <div className="container-md is-slider">
        <div
          ref={sliderRef}
          id="change-cursor"
          className="splide splide__2 how-we-do-church"
        >
          <h2 className="text-size-h1 text-color-white">How we do church</h2>

          <div
            className={`splide__track is-black-v w-dyn-list${
              grabbing ? " change-cursor" : ""
            }`}
            onMouseDown={() => setGrabbing(true)}
            onMouseUp={() => setGrabbing(false)}
            onMouseLeave={() => setGrabbing(false)}
          >
            <ul role="list" className="splide__list flex-l-t-h w-dyn-items">
              {HOW_WE_DO_CHURCH_CARDS.map((card) => {
                const isInternal = card.buttonHref.startsWith("/");
                return (
                  <li
                    key={card.id}
                    role="listitem"
                    className="splide__slide splide__slide-2 w-dyn-item"
                  >
                    <div className="how-we-do_content-wrapper">
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                    {isInternal ? (
                      <Link
                        href={card.buttonHref}
                        className="button ghost-style w-button"
                      >
                        {card.buttonLabel}
                      </Link>
                    ) : (
                      <a
                        href={card.buttonHref}
                        target={
                          card.buttonHref.startsWith("mailto:")
                            ? undefined
                            : "_blank"
                        }
                        rel={
                          card.buttonHref.startsWith("mailto:")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="button ghost-style w-button"
                      >
                        {card.buttonLabel}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="splide__arrows">
            <button
              type="button"
              aria-label="Previous card"
              className="splide__arrow splide__arrow--prev"
              style={{ background: "transparent", border: "none", padding: 0 }}
            >
              <img src={assetPath("/images/left-arrow.svg")} alt="Previous" />
            </button>
            <button
              type="button"
              aria-label="Next card"
              className="splide__arrow splide__arrow--next"
              style={{ background: "transparent", border: "none", padding: 0 }}
            >
              <img src={assetPath("/images/right-arrow.svg")} alt="Next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
