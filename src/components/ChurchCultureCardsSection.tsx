"use client";

import { useRef } from "react";
import Link from "next/link";
import { CHURCH_CULTURE_CARDS } from "@/data/pagesData";
import { useStackedCards } from "@/hooks/useStackedCards";

// Timings from Webflow IX2 a-23 "Church cards 3D".
const STACK_STEPS = [
  { start: 0, end: 10 },
  { start: 13, end: 23 },
  { start: 26, end: 36 },
  { start: 39, end: 49 },
  { start: 52, end: 62 },
  { start: 65, end: 75 },
];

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
            {CHURCH_CULTURE_CARDS.map((card) => {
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
                  className={`church-cards-parent ${card.indexClass}`}
                >
                  <div className={`church-cards ${card.indexClass}`}>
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
                      className={`church-image-card-wrapper ${card.indexClass}`}
                    />
                    <div className={`card-shadow ${card.shadowClass}`} />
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
