"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { CHURCH_CULTURE_CARDS } from "@/data/pagesData";
import { useStackedCards } from "@/hooks/useStackedCards";

// Webflow IX2 a-23 "Church cards 3D" gives each of its 6 cards 13% of the scroll
// range and animates for 10%. The range is one screen longer than the number of
// cards, so scale those timings to keep the same pace with more cards.
const PACE = 7 / (CHURCH_CULTURE_CARDS.length + 1);
const STACK_STEPS = CHURCH_CULTURE_CARDS.map((_, i) => ({
  start: i * 13 * PACE,
  end: (i * 13 + 10) * PACE,
}));

export default function ChurchCultureCardsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useStackedCards(wrapperRef, {
    selector: ".church-cards",
    steps: STACK_STEPS,
    darkenLastStep: false,
  });

  return (
    <section className="section bg-linen">
      <div className="church-buttons-wrpaper">
        {CHURCH_CULTURE_CARDS.map((card) => (
          <a
            key={`btn-${card.id}`}
            href={`#${card.anchorId}`}
            className="wide-button-parent w-inline-block"
          >
            <div className="button wide-style">
              <div>{card.buttonLabel}</div>
            </div>
            <div className="wide-shadow" />
          </a>
        ))}
      </div>

      <div className="church-track border-bottom">
        <div className="chruch-camera">
          <div ref={wrapperRef} className="church-cards-wrapper">
            {CHURCH_CULTURE_CARDS.map((card, i) => {
              const renderAction = (
                href: string,
                label: string,
                className: string
              ) => {
                if (href.startsWith("/") && !href.startsWith("//")) {
                  return (
                    <Link href={href} className={className}>
                      {label}
                    </Link>
                  );
                }
                const isExternal = href.startsWith("http");
                return (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={className}
                  >
                    {label}
                  </a>
                );
              };

              return (
                <div
                  key={card.id}
                  id={card.anchorId}
                  className="church-cards-parent"
                  style={
                    {
                      "--stack": i / (CHURCH_CULTURE_CARDS.length - 1),
                    } as CSSProperties
                  }
                >
                  <div className="church-cards">
                    <div className="church-content-wrapper">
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
                      <div className="church-content-block">
                        <p>{card.description}</p>
                        <div className="buttons-container">
                          {renderAction(
                            card.primaryHref,
                            card.primaryLabel,
                            "button w-button"
                          )}
                          {renderAction(
                            card.secondaryHref,
                            card.secondaryLabel,
                            "button transparent-style w-button"
                          )}
                        </div>
                      </div>
                    </div>

                    <img
                      src={card.image}
                      loading="lazy"
                      alt={card.title}
                      className="church-image-card-wrapper"
                    />
                    <div className="card-shadow" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
