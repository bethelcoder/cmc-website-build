import Link from "next/link";
import { CHURCH_LIFE_CARDS } from "@/data/pagesData";

export default function ChurchLifeCardsSection() {
  return (
    <section className="section bg-linen">
      <div className="church-buttons-wrpaper">
        {CHURCH_LIFE_CARDS.map((card) => (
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
          <div className="church-cards-wrapper">
            {CHURCH_LIFE_CARDS.map((card) => {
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
