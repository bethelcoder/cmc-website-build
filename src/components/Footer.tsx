"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CONTACT_INFO,
  FOOTER_LINKS,
  FOOTER_MEDIA_LINKS,
} from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

export default function Footer() {
  const pathname = usePathname();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const normalizedPath = pathname?.replace(/\/$/, "") || "/";

  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        <div className="footer-wrapper-link border-top">
          <Link
            href="/"
            aria-current={normalizedPath === "/" ? "page" : undefined}
            className={`footer-logo-wrapper w-inline-block${
              normalizedPath === "/" ? " w--current" : ""
            }`}
          >
            <img
              src={assetPath("/images/black-logo.svg")}
              loading="lazy"
              alt="SOUL Church"
              className="footer-logo"
            />
          </Link>

          <div className="footer-col">
            <div className="footer-titel">contact us</div>
            <p className="footer-links">
              {CONTACT_INFO.name}
              <br />
              {CONTACT_INFO.address}
              <br />
              {CONTACT_INFO.postalAddress}
              <br />
              <a href={CONTACT_INFO.emailMailto}>{CONTACT_INFO.email}</a>
              <br />
              <a href={CONTACT_INFO.phoneHref}>
                {CONTACT_INFO.phoneDisplay}
              </a>
              <br />
              <a href={CONTACT_INFO.officePhoneHref}>
                Office: {CONTACT_INFO.officePhoneDisplay}
              </a>
            </p>
            <p className="footer-links is-k">
              Made by
              <br />
              <a
                href={CONTACT_INFO.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-links is-underline keep-link"
              >
                {CONTACT_INFO.creditLabel}
              </a>
            </p>
          </div>

          <div className="footer-col">
            <div className="footer-titel">Links</div>
            {FOOTER_LINKS.map((link) => {
              const normalizedHref = link.href.replace(/\/$/, "") || "/";
              const isCurrent =
                link.href.startsWith("/") &&
                !link.href.includes("#") &&
                normalizedPath === normalizedHref;
              const isInternal = link.href.startsWith("/");
              return (
                <div key={link.label} className="dot-wrapper is-small">
                  {link.hasArrow ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-links is-arrow w-inline-block"
                    >
                      <div>{link.label}</div>
                      <img
                        src={assetPath("/images/footer-arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="arrow-icon"
                      />
                    </a>
                  ) : isInternal ? (
                    <Link
                      href={link.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`footer-links${isCurrent ? " w--current" : ""}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="footer-links">
                      {link.label}
                    </a>
                  )}
                  <div className="dot" />
                </div>
              );
            })}
          </div>

          <div className="footer-col">
            <div className="footer-titel">media</div>
            {FOOTER_MEDIA_LINKS.map((link) => (
              <div key={link.label} className="dot-wrapper is-small">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-links keep-link"
                >
                  {link.label}
                </a>
                <div className="dot" />
              </div>
            ))}
          </div>
        </div>

        <div className="form w-form">
          {!submitted ? (
            <form
              id="wf-form-newsletter-form"
              name="wf-form-newsletter-form"
              onSubmit={handleSubmit}
              className="form-container space"
            >
              <div>
                <label htmlFor="FNAME" className="form-label">
                  Stay tuned
                </label>
                <p className="footer-links">
                  Sign up for our newsletter to find out more about what&apos;s
                  happening at Charis Missionary Church!
                </p>
              </div>
              <div className="form-box">
                <input
                  className="form-field w-input"
                  maxLength={256}
                  name="FNAME"
                  placeholder="First Name"
                  type="text"
                  id="FNAME"
                  required
                />
                <input
                  className="form-field w-input"
                  maxLength={256}
                  name="LNAME"
                  placeholder="Surname"
                  type="text"
                  id="LNAME"
                  required
                />
                <input
                  className="form-field w-input"
                  maxLength={256}
                  name="EMAIL"
                  placeholder="Email address"
                  type="email"
                  id="EMAIL"
                  required
                />
                <label className="w-checkbox form-radio-button">
                  <div
                    className={`w-checkbox-input w-checkbox-input--inputType-custom radio-button${
                      privacyAccepted ? " is-checked" : ""
                    }`}
                  />
                  <input
                    id="data"
                    type="checkbox"
                    name="data"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    required
                    style={{ opacity: 0, position: "absolute", zIndex: -1 }}
                  />
                  <span className="w-form-label">
                    I accept the privacy policy
                  </span>
                </label>
                <button type="submit" className="button is-submit w-button">
                  Submit
                </button>
              </div>
            </form>
          ) : (
            <div
              className="success-message-style w-form-done"
              style={{ display: "block" }}
            >
              <div>Thank you!</div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
