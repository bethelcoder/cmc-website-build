"use client";

import { useEffect, useRef, useState } from "react";
import Splide from "@splidejs/splide";
import { assetPath } from "@/lib/assetPath";

export interface SliderCardItem {
  id: string;
  title?: string;
  description: string;
  buttonLabel?: string;
  buttonHref?: string;
  bgColor?: string;
}

interface CardSliderProps {
  heading: string;
  items: SliderCardItem[];
  variant?: "default" | "shrink" | "colorful";
  id?: string;
}

export default function CardSlider({
  heading,
  items,
  variant = "default",
  id,
}: CardSliderProps) {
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
    <section id={id} className="section is-noise">
      <div
        className={`container-md${variant !== "shrink" ? " is-slider" : ""}`}
      >
        <div
          ref={sliderRef}
          className="splide splide__2 how-we-do-church"
        >
          <h2 className="text-size-h1 text-color-white">{heading}</h2>

          <div
            className={`splide__track is-black-v w-dyn-list${
              grabbing ? " change-cursor" : ""
            }`}
            onMouseDown={() => setGrabbing(true)}
            onMouseUp={() => setGrabbing(false)}
            onMouseLeave={() => setGrabbing(false)}
          >
            <ul role="list" className="splide__list flex-l-t-h w-dyn-items">
              {items.map((item) =>
                variant === "colorful" ? (
                  <li
                    key={item.id}
                    role="listitem"
                    className="splide__slide colorful-items w-dyn-item"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <p>{item.description}</p>
                  </li>
                ) : (
                  <li
                    key={item.id}
                    role="listitem"
                    className={`splide__slide splide__slide-2${
                      variant === "shrink" ? " is-shrink" : ""
                    } w-dyn-item`}
                  >
                    <div className="how-we-do_content-wrapper">
                      {item.title && (
                        <h3
                          className={
                            variant === "shrink" ? "size-height-85" : undefined
                          }
                        >
                          {item.title}
                        </h3>
                      )}
                      <p>{item.description}</p>
                    </div>
                    {item.buttonLabel && item.buttonHref && (
                      <a
                        href={item.buttonHref}
                        target={
                          item.buttonHref.startsWith("mailto:")
                            ? undefined
                            : "_blank"
                        }
                        rel={
                          item.buttonHref.startsWith("mailto:")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="button ghost-style w-button"
                      >
                        {item.buttonLabel}
                      </a>
                    )}
                  </li>
                )
              )}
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
