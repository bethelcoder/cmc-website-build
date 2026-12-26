"use client";

import { useState, useRef } from "react";
import type { DraggableImageItem } from "@/data/pagesData";

interface DraggableImagesSectionProps {
  heading: [string, string];
  headingAlign?: "left" | "right";
  description: string;
  buttonLabel: string;
  buttonHref: string;
  images: DraggableImageItem[];
  fixBorder?: boolean;
}

interface Offset {
  x: number;
  y: number;
}

export default function DraggableImagesSection({
  heading,
  headingAlign = "left",
  description,
  buttonLabel,
  buttonHref,
  images,
  fixBorder = false,
}: DraggableImagesSectionProps) {
  const [offsets, setOffsets] = useState<Record<string, Offset>>({});
  const [topZ, setTopZ] = useState<string | null>(null);
  const dragState = useRef<{
    id: string;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    id: string
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const current = offsets[id] ?? { x: 0, y: 0 };
    dragState.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      originX: current.x,
      originY: current.y,
    };
    setTopZ(id);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragState.current;
    if (!d) return;
    setOffsets((prev) => ({
      ...prev,
      [d.id]: {
        x: d.originX + (e.clientX - d.startX),
        y: d.originY + (e.clientY - d.startY),
      },
    }));
  };

  const handlePointerUp = () => {
    dragState.current = null;
  };

  return (
    <section className="section bg-linen border-bottom">
      <div className="top-cover bg-linen" />
      <div
        className={`width100-overflow-hidden${fixBorder ? " fix-border" : ""}`}
      >
        <div className="container-md">
          <div className="dragable-wrapper">
            <h2
              className={`super-text_dragable ${
                headingAlign === "right" ? "text-align-right" : "is-left"
              }`}
            >
              {heading[0]}
              <br />
              {heading[1]}
            </h2>

            <div className="dragable-left-col">
              <p>{description}</p>
              <a
                href={buttonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="button m-t-md w-button"
              >
                {buttonLabel}
              </a>
            </div>

            {images.map((img) => {
              const offset = offsets[img.id] ?? { x: 0, y: 0 };
              return (
                <div
                  key={img.id}
                  onPointerDown={(e) => handlePointerDown(e, img.id)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className={`draggable-img-parent ${img.className}`}
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                    cursor: "grab",
                    touchAction: "none",
                    zIndex: topZ === img.id ? 20 : undefined,
                    userSelect: "none",
                  }}
                >
                  <img
                    src={img.src}
                    loading="lazy"
                    width={273}
                    alt={img.alt}
                    draggable={false}
                    className="draggable-img"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
