import { VALUES_MARQUEE } from "@/data/siteData";

interface ValuesMarqueeSectionProps {
  variant?: "light" | "dark";
}

export default function ValuesMarqueeSection({
  variant = "light",
}: ValuesMarqueeSectionProps) {
  const isDark = variant === "dark";
  return (
    <section className={`section ${isDark ? "bg-grey-v2" : "bg-white"}`}>
      {!isDark && <div className="top-cover bg-white" />}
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
                  <div
                    className={`marquee-text${isDark ? " text-color-white" : ""}`}
                  >
                    {value}
                  </div>
                  <div
                    className={`marquee-text rectangle${
                      isDark ? " text-color-white" : ""
                    }`}
                  >
                    –
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
