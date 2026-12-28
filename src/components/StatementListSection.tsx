import type { StatementGroup } from "@/data/pagesData";

interface StatementListSectionProps {
  id?: string;
  groups: StatementGroup[];
}

/** Always-open version of the FAQ layout: standard page heading on one side, lined statements on the other. */
export default function StatementListSection({
  id,
  groups,
}: StatementListSectionProps) {
  return (
    <section id={id} className="section bg-linen">
      <div className="top-cover bg-linen" />
      <div className="container-md">
        {groups.map((group, index) => (
          <div
            key={group.id}
            className="faq-component"
            style={index > 0 ? { paddingTop: 0 } : undefined}
          >
            <h2 className="text-size-h1">
              {group.headingLines.map((line) => (
                <span key={line} style={{ display: "block", whiteSpace: "nowrap" }}>
                  {line}{" "}
                </span>
              ))}
            </h2>
            <div className="faq-container">
              <div role="list" className="faq-collection-list">
                {group.items.map((item) => (
                  <div key={item.id} role="listitem" className="faq-drop-down">
                    <div className="drop-down-toggle">
                      <h3 className="daq-title">{item.title}</h3>
                    </div>
                    <div className="drop-down-content">
                      <div className="faq-richtext">
                        {item.paragraphs.map((paragraph, i) => (
                          <p
                            key={paragraph}
                            className={i > 0 ? "m-t-sm" : undefined}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bottom-cover bg-linen" />
    </section>
  );
}
