"use client";

import { useEffect, useState, useCallback, FormEvent } from "react";
import {
  CONTACT_INFO,
  NAVBAR_MARQUEE_HREF,
  NAVBAR_MARQUEE_TEXT,
  SERVICE_TIMES,
  SUBJECT_FORMS,
  type SubjectFormItem,
} from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

const MARQUEE_REPEATS = 6;

export default function BottomNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileHidden, setMobileHidden] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSubject, setActiveSubject] = useState<
    SubjectFormItem["id"] | null
  >(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 0);
      // Matches original Webflow IX2 a-113/a-114 on small screens:
      // hidden at top / inside hero, animated into view once scrolled past hero
      setMobileHidden(y < window.innerHeight * 0.55);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeAll = useCallback(() => {
    setActiveSubject(null);
    setDrawerOpen(false);
    document.body.classList.remove("no-scroll-2");
  }, []);

  const toggleDrawer = useCallback(() => {
    setDrawerOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add("no-scroll-2");
      } else {
        setActiveSubject(null);
        document.body.classList.remove("no-scroll-2");
      }
      return next;
    });
  }, []);

  // ESC closes drawer or active subject form
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) {
        if (activeSubject) {
          setActiveSubject(null);
        } else {
          closeAll();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, activeSubject, closeAll]);

  const handleCopyEmail = async (e: React.MouseEvent, id: string, email: string) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent, id: string) => {
    e.preventDefault();
    setSubmittedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="nav-bottom">
      <div
        className={`nav-bottom-container${scrolled ? " scrolled" : ""}${
          mobileHidden && !drawerOpen ? " mobile-hidden" : ""
        }`}
      >
        {/* Sunday Services Bar */}
        <div className="services-wrapper shadow-light">
          <div className="date-component">
            <div className="text_nav-bottom border-right portrait-border-none">
              sunday Services
            </div>
            <div className="time-wrap">
              {SERVICE_TIMES.map((time, idx) => (
                <div
                  key={time}
                  className={`text_nav-bottom border-right${
                    idx === 0
                      ? " is-first"
                      : idx === SERVICE_TIMES.length - 1
                      ? " portrait-last"
                      : ""
                  }`}
                >
                  {time}
                </div>
              ))}
            </div>
            <a
              href={CONTACT_INFO.watchOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-c-c watch-online w-inline-block"
            >
              <div className="text_nav-bottom border-right is-last">
                watch online
              </div>
              <img
                src={assetPath("/images/polygon.svg")}
                alt=""
                className="polygon-icon"
              />
            </a>
          </div>
        </div>

        {/* Continuous Marquee CTA */}
        <div className="nav-button-marquee shadow-light">
          <div className="nav-marquee-track">
            <div className="navbar-marquee-collection-list is-1 w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="w-dyn-item">
                  <a
                    href={NAVBAR_MARQUEE_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-maruqee-item w-inline-block"
                  >
                    {Array.from({ length: MARQUEE_REPEATS }).map((_, i) => (
                      <p key={i} className="text_nav-bottom">
                        {NAVBAR_MARQUEE_TEXT}
                      </p>
                    ))}
                  </a>
                </div>
              </div>
            </div>
            <div className="navbar-marquee-collection-list is-2 w-dyn-list">
              <div role="list" className="w-dyn-items">
                <div role="listitem" className="navbar-maruqee-item w-dyn-item">
                  {Array.from({ length: MARQUEE_REPEATS }).map((_, i) => (
                    <p key={i} className="text_nav-bottom">
                      {NAVBAR_MARQUEE_TEXT}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="scroll-dwno-wrapper">
          <div className="text_nav-bottom">Scroll down</div>
          <div className="scrol-down-icon">
            <img
              src={assetPath("/images/scroll-down-arrow.svg")}
              alt=""
              className="scroll-down-icon is-2"
            />
            <img
              src={assetPath("/images/scroll-down-arrow.svg")}
              alt=""
              className="scroll-down-icon is-1"
            />
          </div>
        </div>

        {/* Subject Care Toggle Button */}
        <button
          type="button"
          onClick={toggleDrawer}
          aria-label="Open contact options"
          aria-expanded={drawerOpen}
          className={`circle-icon-wrapper is-subject add-no-scroll${
            drawerOpen ? " is-esc" : ""
          }`}
          style={{ background: "transparent", border: "none", padding: 0 }}
        >
          <img src={assetPath("/images/care.svg")} alt="Care" className="circle-icon" />
        </button>

        {/* Map & Video Quick Icons */}
        <div className="circles-wrapper">
          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open location in Google Maps"
            className="circle-icon-wrapper is-map w-inline-block"
          >
            <img src={assetPath("/images/map.svg")} alt="Map" className="circle-icon" />
          </a>
          <a
            href={CONTACT_INFO.watchOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch services online"
            className="circle-icon-wrapper is-video w-inline-block"
          >
            <img
              src={assetPath("/images/video-icon.svg")}
              alt="Video"
              className="circle-icon"
            />
          </a>
        </div>

        {/* Interactive Subject Contact Drawer */}
        <div
          className="subject-wrapper"
          style={{
            display: drawerOpen ? "flex" : "none",
            opacity: drawerOpen ? 1 : 0,
            transform: drawerOpen ? "scale(1)" : "scale(0.95)",
            transition: "opacity 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="subject-content-wrap">
            {SUBJECT_FORMS.map((item, idx) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveSubject(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSubject(item.id);
                  }
                }}
                className={`subject-titel-wrapper ${item.wrapperClass}`}
              >
                <div className={`subject-title is-${idx + 1}`}>
                  {item.title}
                </div>
                <div className={`subject-line is-1 is--${idx + 1}`} />
                <div
                  className={`subject-line is-2${
                    idx > 0 ? ` is--${idx + 1}` : ""
                  }`}
                />
                <div className="dot is-form-menu" />
              </div>
            ))}

            {SUBJECT_FORMS.map((item) => {
              const isOpen = activeSubject === item.id;
              const isSubmitted = !!submittedIds[item.id];
              const isChecked = !!checkedIds[item.id];
              return (
                <div
                  key={`form-${item.id}`}
                  className={`subject-form-wrapper ${item.wrapperClass}`}
                  style={{
                    display: isOpen ? "block" : "none",
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(100%, 0, 0)",
                  }}
                >
                  <div className="subject-form-op">
                    <div className="general-heading-wrapper">
                      <div className="general-heading">{item.title}</div>
                      <div className="general-icons-wrap">
                        <a
                          href={`mailto:${item.email}`}
                          className="general-heading-link w-inline-block"
                          aria-label="Open in email"
                        >
                          <div className="general-icons w-embed">
                            <svg
                              viewBox="0 0 43 43"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx="21.5"
                                cy="21.5"
                                r="20.5"
                                fill="white"
                                stroke="black"
                                strokeWidth="2"
                              />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M32.2578 14.4449C31.9142 14.1667 31.4766 14 31 14H12.0628L11.6858 14.377L22.0058 24.6969L32.2578 14.4449ZM33 16.5311L23.42 26.1111C22.6389 26.8921 21.3726 26.8921 20.5916 26.1111L10.2716 15.7912C10.1909 15.7104 10.1185 15.6245 10.0545 15.5345C10.0189 15.6838 10 15.8397 10 16V29C10 30.1046 10.8954 31 12 31H31C32.1046 31 33 30.1046 33 29V16.5311Z"
                                fill="black"
                              />
                            </svg>
                          </div>
                          <div className="copy-email-address">open in email</div>
                        </a>

                        <a
                          href="#"
                          onClick={(e) =>
                            handleCopyEmail(e, item.id, item.email)
                          }
                          className="general-heading-link is-copy-email w-inline-block"
                          aria-label="Copy email address"
                        >
                          <div className="general-icons w-embed">
                            <svg
                              viewBox="0 0 43 43"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx="21.5"
                                cy="21.5"
                                r="20.5"
                                fill="white"
                                stroke="black"
                                strokeWidth="2"
                              />
                              <rect
                                x="17"
                                y="10"
                                width="13"
                                height="18"
                                rx="2"
                                fill="black"
                                stroke="white"
                                strokeWidth="2"
                              />
                              <rect
                                x="11"
                                y="16"
                                width="13"
                                height="18"
                                rx="2"
                                fill="black"
                                stroke="white"
                                strokeWidth="2"
                              />
                            </svg>
                          </div>
                          <div className="copy-email-address">
                            {copiedId === item.id
                              ? "copied!"
                              : "copy email address"}
                          </div>
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveSubject(null)}
                          className="general-heading-link is-close w-inline-block"
                          aria-label="Back to subjects"
                          style={{
                            background: "transparent",
                            border: "none",
                            padding: 0,
                          }}
                        >
                          <div className="general-icons w-embed">
                            <svg
                              viewBox="0 0 43 43"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx="21.5"
                                cy="21.5"
                                r="20.5"
                                fill="white"
                                stroke="black"
                                strokeWidth="2"
                              />
                              <path
                                d="M14 21C13.4477 21 13 21.4477 13 22C13 22.5523 13.4477 23 14 23L14 21ZM31.7071 22.7071C32.0976 22.3166 32.0976 21.6834 31.7071 21.2929L25.3431 14.9289C24.9526 14.5384 24.3195 14.5384 23.9289 14.9289C23.5384 15.3195 23.5384 15.9526 23.9289 16.3431L29.5858 22L23.9289 27.6569C23.5384 28.0474 23.5384 28.6805 23.9289 29.0711C24.3195 29.4616 24.9526 29.4616 25.3431 29.0711L31.7071 22.7071ZM14 23L31 23L31 21L14 21L14 23Z"
                                fill="black"
                              />
                            </svg>
                          </div>
                        </button>
                      </div>
                    </div>

                    <p className="form-p">{item.description}</p>

                    <div className="general-form-wrapper w-form">
                      {!isSubmitted ? (
                        <form
                          name={item.formName}
                          onSubmit={(e) => handleSubmit(e, item.id)}
                          className="general-from-contain"
                        >
                          <input
                            className="general-form-field w-input"
                            maxLength={256}
                            name="name"
                            placeholder={item.namePlaceholder}
                            type="text"
                            required
                          />
                          <input
                            className="general-form-field w-input"
                            maxLength={256}
                            name="email"
                            placeholder={item.emailPlaceholder}
                            type="email"
                            required
                          />
                          <textarea
                            name="message"
                            maxLength={5000}
                            placeholder={item.messagePlaceholder}
                            required
                            className="general-form-field is-message w-input"
                          />
                          <label className="w-checkbox genera-radio-button-wrap">
                            <div
                              className={`w-checkbox-input w-checkbox-input--inputType-custom radio-button${
                                isChecked ? " is-checked" : ""
                              }`}
                            />
                            <input
                              id={item.checkboxId}
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) =>
                                setCheckedIds((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.checked,
                                }))
                              }
                              required
                              style={{
                                opacity: 0,
                                position: "absolute",
                                zIndex: -1,
                              }}
                            />
                            <span className="checkbox-label is-general w-form-label">
                              I accept Soul Church&apos;s privacy policy
                            </span>
                          </label>
                          <button type="submit" className="button w-button">
                            send
                          </button>
                        </form>
                      ) : (
                        <div
                          className="success-message-style w-form-done"
                          style={{ display: "block" }}
                        >
                          <div>
                            Thank you!
                            <br />
                            Your submission has been received!
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={closeAll}
            aria-label="Close drawer"
            className="subject-close-btn remove-no-scroll"
            style={{ background: "transparent", border: "none", padding: 0 }}
          >
            <div className="subject-lose_line is-2" />
            <div className="subject-lose_line is-1" />
          </button>
        </div>

        {/* Backdrop */}
        <div
          className="black-layer"
          onClick={closeAll}
          style={{
            display: drawerOpen ? "block" : "none",
            opacity: drawerOpen ? 0.5 : 0,
          }}
        />
      </div>
    </div>
  );
}
