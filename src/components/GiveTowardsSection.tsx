"use client";

import { useRef } from "react";
import { GIVE_TOWARDS_CARDS } from "@/data/pagesData";
import { useStackedCards } from "@/hooks/useStackedCards";

// Timings from Webflow IX2 a-28 "Give towards cards 3D" (desktop only).
const STACK_STEPS = [
  { start: 0, end: 12 },
  { start: 14, end: 26 },
  { start: 28, end: 40 },
];

export default function GiveTowardsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useStackedCards(wrapperRef, {
    selector: ".give-towards-parent",
    steps: STACK_STEPS,
    media: "(min-width: 992px)",
  });

  return (
    <section className="section bg-linen border-bottom">
      <div className="container-md">
        <div ref={wrapperRef} className="get-towards-wrapper">
          <h2 className="text-size-h1">Give towards...</h2>

          {GIVE_TOWARDS_CARDS.map((card) => (
            <div
              key={card.id}
              className={`give-towards-parent ${card.parentClass}`}
            >
              <div className={`give-towards-card ${card.cardClass}`}>
                <div className="width-100">
                  <h3 className="cards-title">
                    {card.titleBreak ? (
                      <>
                        {card.titleBreak[0]}
                        <br />
                        {card.titleBreak[1]}
                      </>
                    ) : (
                      card.title
                    )}
                  </h3>
                  <div className="give-towrds-bottom-c">
                    {card.paragraphs ? (
                      <p>
                        {card.paragraphs.map((p, idx) => (
                          <span key={idx}>
                            {p}
                            {idx < card.paragraphs!.length - 1 && (
                              <>
                                <br />
                                <br />
                              </>
                            )}
                          </span>
                        ))}
                      </p>
                    ) : (
                      <p>{card.description}</p>
                    )}
                    <div className="buttons-container">
                      <a
                        href={card.learnMoreHref}
                        target={
                          card.learnMoreHref.startsWith("#")
                            ? undefined
                            : "_blank"
                        }
                        rel={
                          card.learnMoreHref.startsWith("#")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="button w-button"
                      >
                        learn more
                      </a>
                      <a
                        href={card.giveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button transparent-style w-button"
                      >
                        give
                      </a>
                    </div>
                  </div>
                </div>

                <div className="give-towards-img-wrapper">
                  <img
                    src={card.maskSvg}
                    loading="lazy"
                    alt=""
                    className="img-mask"
                  />
                  <img
                    src={card.image}
                    loading="lazy"
                    alt={card.title}
                    className={`second-card-img-mask${
                      card.imgFitClass ? ` ${card.imgFitClass}` : ""
                    }`}
                  />
                </div>
                <div className="card-shadow giving" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
