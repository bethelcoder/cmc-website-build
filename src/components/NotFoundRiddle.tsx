"use client";

import { useState } from "react";
import Link from "next/link";

const CHURCH_RIDDLES = [
  {
    riddle: "Who was the smartest man in the Bible?",
    answer: "Abraham — he knew a Lot!",
  },
  {
    riddle: "Where is tennis mentioned in the Bible?",
    answer: "When Joseph served in Pharaoh’s court!",
  },
  {
    riddle: "What kind of man was Boaz before he got married?",
    answer: "Ruthless!",
  },
  {
    riddle: "Which servant of God was the worst lawbreaker in the Bible?",
    answer: "Moses — he broke all ten commandments at once!",
  },
];

export default function NotFoundRiddle() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const current = CHURCH_RIDDLES[index];

  const handleNext = () => {
    setRevealed(false);
    setIndex((prev) => (prev + 1) % CHURCH_RIDDLES.length);
  };

  return (
    <section
      className="section bg-wheat border-bottom"
      style={{
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8em 1.5em 6em",
      }}
    >
      <div
        className="container-md"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: '"rama-gothic-e", sans-serif',
            fontWeight: 900,
            fontSize: "clamp(7rem, 22vw, 15rem)",
            lineHeight: 0.85,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#000000",
          }}
        >
          404
        </div>

        <h1
          className="cards-title"
          style={{
            marginTop: "0.25em",
            marginBottom: "0.35em",
          }}
        >
          Even the lost sheep gets found.
        </h1>

        <p
          className="p-md"
          style={{
            maxWidth: "34em",
            marginBottom: "2.2em",
            opacity: 0.85,
          }}
        >
          Looks like the page you&apos;re searching for wandered off the path.
          While you&apos;re here, try this quick church riddle:
        </p>

        {/* Interactive Church Riddle Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "2.2em",
            padding: "2.4em 2.2em",
            maxWidth: "38em",
            width: "100%",
            border: "1px solid #000000",
            marginBottom: "2.2em",
          }}
        >
          <div
            style={{
              textTransform: "uppercase",
              fontSize: "0.8em",
              fontWeight: 600,
              letterSpacing: "0.08em",
              opacity: 0.6,
              marginBottom: "0.8em",
            }}
          >
            Church Riddle #{index + 1}
          </div>

          <p
            style={{
              fontSize: "1.45em",
              fontWeight: 600,
              lineHeight: 1.3,
              marginBottom: revealed ? "1em" : "1.4em",
              color: "#000000",
            }}
          >
            “{current.riddle}”
          </p>

          <div
            style={{
              minHeight: revealed ? "auto" : "0",
              maxHeight: revealed ? "120px" : "0px",
              opacity: revealed ? 1 : 0,
              overflow: "hidden",
              transition: "max-height 0.4s ease, opacity 0.35s ease",
              marginBottom: revealed ? "1.3em" : "0",
            }}
          >
            <p
              style={{
                fontSize: "1.2em",
                fontWeight: 500,
                color: "#000000",
                backgroundColor: "#e6e8ea",
                padding: "0.75em 1.2em",
                borderRadius: "100vw",
                display: "inline-block",
              }}
            >
              {current.answer}
            </p>
          </div>

          <div
            className="buttons-container"
            style={{ justifyContent: "center", flexWrap: "wrap" }}
          >
            <button
              type="button"
              onClick={() => setRevealed((prev) => !prev)}
              className="button w-button"
              style={{ cursor: "pointer" }}
            >
              {revealed ? "Hide Answer" : "Reveal Answer"}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="button transparent-style w-button"
              style={{ cursor: "pointer" }}
            >
              Next Riddle
            </button>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div
          className="buttons-container"
          style={{ justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link href="/" className="button w-button">
            Back to Home
          </Link>
          <Link href="/church-culture" className="button transparent-style w-button">
            Church Culture
          </Link>
        </div>
      </div>
    </section>
  );
}
