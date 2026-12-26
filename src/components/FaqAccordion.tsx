"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/pagesData";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="faq-collection-list-wrapper w-dyn-list">
      <div role="list" className="faq-collection-list w-dyn-items">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              role="listitem"
              className="faq-collection-item w-dyn-item"
            >
              <div className="faq-drop-down w-dropdown">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="drop-down-toggle w-dropdown-toggle"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div className="daq-title">{item.title}</div>
                  <div className="faq-icon-wrapper">
                    <div
                      className="faq-icon-line is-1"
                      style={{
                        transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                        opacity: isOpen ? 0 : 1,
                        transition: "transform 0.3s ease, opacity 0.25s ease",
                      }}
                    />
                    <div className="faq-icon-line is-2" />
                  </div>
                </button>

                <nav
                  className="drop-down-list w-dropdown-list"
                  style={{
                    display: "block",
                    position: "static",
                    maxHeight: isOpen ? "600px" : "0px",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition:
                      "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease",
                  }}
                >
                  <div className="drop-down-content">
                    <div className="faq-richtext w-richtext">
                      {item.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                      {item.details && (
                        <p style={{ marginTop: "1em" }}>
                          {item.details.map((line, idx) => (
                            <span key={idx}>
                              {idx === 0 ? <strong>{line}</strong> : line}
                              {idx < item.details!.length - 1 && <br />}
                            </span>
                          ))}
                        </p>
                      )}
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
                        className="button m-b-md w-button"
                      >
                        {item.buttonLabel}
                      </a>
                    )}
                  </div>
                </nav>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
