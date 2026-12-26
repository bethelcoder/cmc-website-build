"use client";

import { useState, useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONNECT_VIDEO_CONTENT } from "@/data/pagesData";

gsap.registerPlugin(ScrollTrigger);

export default function ConnectVideoSection() {
  const [playing, setPlaying] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const splitInstances: SplitType[] = [];
    const ctx = gsap.context(() => {
      [headingRef.current, bodyRef.current]
        .filter(Boolean)
        .forEach((el) => {
          const split = new SplitType(el as HTMLElement, {
            types: "words,chars",
            tagName: "span",
          });
          splitInstances.push(split);
          gsap.set(el, { opacity: 1 });
          const tl = gsap.timeline({ paused: true });
          tl.from(split.words, {
            opacity: 0,
            x: "1em",
            duration: 0.6,
            ease: "power2.out",
            delay: 0.15,
            stagger: { amount: 0.25 },
          });
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            onEnter: () => tl.play(),
          });
        });
    }, sectionRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section ref={sectionRef} className="section bg-linen">
      <div className="top-cover bg-linen is-fix" />
      <div className="custom-container is-video">
        <div className="white-component is-video">
          <div className="white-content-wrapper video">
            <h2
              ref={headingRef}
              text-split=""
              className="cards-title line-h-sm"
            >
              {CONNECT_VIDEO_CONTENT.heading}
            </h2>
            <p ref={bodyRef} text-split="" className="white-space-pre">
              {CONNECT_VIDEO_CONTENT.description}
            </p>
          </div>

          <div className="video-wrapper">
            <button
              type="button"
              onClick={() => setTranscriptOpen((prev) => !prev)}
              aria-expanded={transcriptOpen}
              aria-label="Toggle video transcript"
              className="video-description-wrapper"
              style={{
                background: "#fff",
                border: "none",
                padding: 0,
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              <div className="video-plus-wrapper">
                <div
                  className="description-plus is-1"
                  style={{
                    transform: transcriptOpen ? "rotate(90deg)" : "rotate(0deg)",
                    opacity: transcriptOpen ? 0 : 1,
                    transition: "transform 0.3s ease, opacity 0.25s ease",
                  }}
                />
                <div className="description-plus is-2" />
              </div>
              {transcriptOpen && (
                <div className="video-transcript">
                  {CONNECT_VIDEO_CONTENT.transcriptLabel}
                </div>
              )}
            </button>

            <div
              className="video-description"
              style={{
                display: transcriptOpen ? "block" : "none",
                opacity: transcriptOpen ? 1 : 0,
              }}
            >
              <p className="video-description-p">
                {CONNECT_VIDEO_CONTENT.transcript}
              </p>
            </div>

            <div
              className={`video_item${playing ? " is-playing" : ""}`}
              style={{ position: "relative" }}
            >
              <div className="video_vimeo w-embed w-iframe">
                {playing && (
                  <iframe
                    src={CONNECT_VIDEO_CONTENT.vimeoEmbedUrl}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                    }}
                    frameBorder="0"
                    allowFullScreen
                    allow="autoplay; encrypted-media"
                    title="Connect at SOUL Church"
                  />
                )}
              </div>

              {!playing && (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play video"
                  className="video_cover w-inline-block"
                  style={{
                    border: "none",
                    padding: 0,
                    background: "transparent",
                    cursor: "pointer",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <div className="video_cover-media">
                    <img
                      src={CONNECT_VIDEO_CONTENT.thumbnail}
                      alt="Connect at SOUL Church"
                      className="video_thumbnail-image"
                    />
                  </div>
                  <div className="video_button">
                    <div className="video_button-bg" />
                    <div className="video_button-icon w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="100%"
                        height="100%"
                        viewBox="0 0 520 520"
                      >
                        <g transform="translate(2542 24333)">
                          <rect
                            width="520"
                            height="520"
                            transform="translate(-2542 -24333)"
                            fill="none"
                          />
                          <path
                            d="M222.842,58.6c17.279-27.248,57.037-27.248,74.317,0l180,283.84C495.732,371.731,474.685,410,440,410H80c-34.689,0-55.736-38.269-37.158-67.564Z"
                            transform="translate(-2045 -24333) rotate(90)"
                            fill="currentColor"
                          />
                        </g>
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="bottom-cover bg-linen" />
    </section>
  );
}
