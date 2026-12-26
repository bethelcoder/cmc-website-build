import { VALUES_MARQUEE } from "@/data/siteData";

export default function ValuesMarqueeSection() {
  return (
    <section className="section bg-white">
      <div className="top-cover bg-white" />
      <div className="marquee-container border-bottom">
        {[1, 2].map((trackNum) => (
          <div
            key={trackNum}
            className={`maruqee-collection-list is-${trackNum} w-dyn-list`}
            aria-hidden={trackNum === 2 ? "true" : undefined}
          >
            <div role="list" className="marquee-track w-dyn-items">
              {VALUES_MARQUEE.map((value) => (
                <div
                  key={`${trackNum}-${value}`}
                  role="listitem"
                  className="marquee-content w-dyn-item"
                >
                  <div className="marquee-text">{value}</div>
                  <div className="marquee-text rectangle">–</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
