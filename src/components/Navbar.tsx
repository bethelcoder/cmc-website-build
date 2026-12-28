"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import lottie, { type AnimationItem } from "lottie-web";
import gsap from "gsap";
import {
  CONTACT_INFO,
  MEGA_MENU_LINKS,
  SOCIAL_LINKS,
} from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const lottieContainerRef = useRef<HTMLDivElement>(null);
  const lottieAnimRef = useRef<AnimationItem | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  // Initialize Lottie hamburger animation from localized JSON
  useEffect(() => {
    if (!lottieContainerRef.current) return;
    const anim = lottie.loadAnimation({
      container: lottieContainerRef.current,
      renderer: "svg",
      loop: false,
      autoplay: false,
      path: assetPath("/lottie/menu.json"),
    });
    lottieAnimRef.current = anim;

    return () => {
      anim.destroy();
      lottieAnimRef.current = null;
    };
  }, []);

  // Entry fade-in of navbar after transition
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [logoRef.current, menuBtnRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 1.85, ease: "power2.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  // Animate mega menu, Lottie icon, lines, and links
  useEffect(() => {
    const anim = lottieAnimRef.current;
    const menuEl = megaMenuRef.current;
    const ovEl = overlayRef.current;

    if (menuOpen) {
      document.body.classList.add("no-scroll");
      if (anim) {
        anim.setDirection(1);
        anim.setSpeed(1.6);
        anim.play();
      }
      if (ovEl) {
        gsap.to(ovEl, {
          opacity: 1,
          backgroundColor: "#d7c8b1",
          width: "240vmax",
          height: "240vmax",
          x: "8em",
          y: "-8em",
          borderRadius: "50%",
          duration: 0.65,
          ease: "power3.inOut",
        });
      }
      if (menuEl) {
        gsap.set(menuEl, { display: "grid" });
        gsap.fromTo(
          menuEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out", delay: 0.1 }
        );
        gsap.fromTo(
          menuEl.querySelectorAll(".menu-horizontal-line"),
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.65, ease: "power3.out", delay: 0.18 }
        );
        gsap.fromTo(
          menuEl.querySelectorAll(".menu-vertical-line"),
          { scaleY: 0, transformOrigin: "top center" },
          { scaleY: 1, duration: 0.65, ease: "power3.out", delay: 0.2 }
        );
        gsap.fromTo(
          menuEl.querySelectorAll(".mega-menu-heading"),
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.05,
            delay: 0.18,
          }
        );
        gsap.fromTo(
          menuEl.querySelectorAll(".mega-menu-p"),
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.03,
            delay: 0.28,
          }
        );
      }
    } else {
      document.body.classList.remove("no-scroll");
      if (anim) {
        anim.setDirection(-1);
        anim.setSpeed(1.8);
        anim.play();
      }
      if (ovEl) {
        gsap.to(ovEl, {
          opacity: 0,
          backgroundColor: "#fcfcfc",
          clearProps: "width,height,x,y,borderRadius",
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
      if (menuEl) {
        gsap.to(menuEl, {
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(menuEl, { display: "none" });
          },
        });
      }
    }
  }, [menuOpen]);

  // Close menu with ESC key (when subject drawer is not open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        menuOpen &&
        !document.body.classList.contains("no-scroll-2")
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div role="banner" className="navbar-component w-nav">
      <div className="navbar-wrapper">
        <Link
          ref={logoRef}
          href="/"
          aria-current="page"
          className="navbar-logo-wrap w-nav-brand w--current"
        >
          <img
            src={assetPath("/images/charis-logo.png")}
            width={98}
            alt="Charis Missionary Church"
            className="navbar-logo"
          />
        </Link>

        <button
          ref={menuBtnRef}
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`navbar-menu-wrap w-nav-menu${
            menuOpen ? " is-menu-open is-esc" : ""
          }`}
          style={{
            border: "none",
          }}
        >
          <div className="overflow-hidden is-menu">
            <p className="menu-text is-open">menu</p>
            <p className="menu-text is-close">close</p>
          </div>
          <div className="hamburger-wrapper">
            <div ref={lottieContainerRef} className="hamburger-lottie" />
          </div>
        </button>

        <div className="menu-ov">
          <div
            ref={overlayRef}
            className="menu-content-wrapper"
            style={{ opacity: 0 }}
          />
        </div>

        <div ref={megaMenuRef} id="mega-menu" className="mega-menu-wrapper">
          <div className="menu-horizontal-line" />

          <div className="mega-menu-left-col">
            <div className="menu-vertical-line" />

            {MEGA_MENU_LINKS.map((item) => {
              const normalizedPath = pathname?.replace(/\/$/, "") || "/";
              const normalizedHref = item.href.replace(/\/$/, "") || "/";
              const isCurrent =
                item.href.startsWith("/") &&
                !item.href.includes("#") &&
                normalizedPath === normalizedHref;
              const isInternal = item.href.startsWith("/");
              const cls = `menu-text-wrap w-inline-block${
                isCurrent ? " w--current" : " move-trigger"
              }`;
              return (
                <div key={item.label} className="dot-wrapper is-menu">
                  {isInternal ? (
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cls}
                    >
                      <div className={`mega-menu-heading ${item.className}`}>
                        {item.label}
                      </div>
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cls}
                    >
                      <div className={`mega-menu-heading ${item.className}`}>
                        {item.label}
                      </div>
                    </a>
                  )}
                  <div
                    className={`dot is-big ${
                      isCurrent ? "open-menu-animation" : "hover-animation"
                    }`}
                  />
                </div>
              );
            })}

            <div className="menu-social-wrapper">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`menu-social-link ${social.iconClass} w-inline-block`}
                >
                  <img src={social.icon} alt={social.name} className="social-img" />
                </a>
              ))}
            </div>
          </div>

          <div className="mega-menu-right-col">
            <div className="menu-location-wrap">
              <div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-1">Address:</div>
                </div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-2">{CONTACT_INFO.name}</div>
                </div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-3">{CONTACT_INFO.address}</div>
                </div>
              </div>

              <div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-4">Email:</div>
                </div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-5">
                    <a href={CONTACT_INFO.emailMailto}>{CONTACT_INFO.email}</a>
                  </div>
                </div>
              </div>

              <div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-6">Call:</div>
                </div>
                <div className="overflow-hidden">
                  <div className="mega-menu-p is-7">
                    <a href={CONTACT_INFO.phoneHref}>
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-l-t-v">
              {["Youtube", "Twitter", "Facebook", "Instagram"].map(
                (name, idx) => {
                  const found = SOCIAL_LINKS.find((s) => s.name === name);
                  if (!found) return null;
                  return (
                    <div key={name} className="dot-wrapper is-small">
                      <div className="overflow-hidden">
                        <a
                          href={found.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mega-menu-p is-link is-${idx + 1} keep-link`}
                        >
                          {name}
                        </a>
                      </div>
                      <div className="dot m-b-none" />
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
