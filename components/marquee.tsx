"use client";

import { useReducedMotion } from "framer-motion";

const ITEMS = [
  "Hammam",
  "Spa",
  "Sauna",
  "Bain Glacé",
  "Gommage Oriental",
  "Rituel Signature",
  "Savon Beldi",
  "Détente & Sérénité",
];

const SEPARATOR = "✦";

export function Marquee() {
  const reduced = useReducedMotion();

  // Double le contenu pour le loop infini
  const content = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative z-10 overflow-hidden py-5 border-y"
      style={{
        background: "linear-gradient(90deg, #060c1e 0%, #0a1228 50%, #060c1e 100%)",
        borderColor: "rgb(201 168 76 / 0.18)",
      }}
    >
      {/* Fondu gauche */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 w-20 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #060c1e, transparent)" }}
      />
      {/* Fondu droite */}
      <div
        className="absolute right-0 top-0 bottom-0 z-10 w-20 pointer-events-none"
        style={{ background: "linear-gradient(270deg, #060c1e, transparent)" }}
      />

      <div
        className="flex whitespace-nowrap"
        style={
          reduced
            ? {}
            : {
                animation: "marquee-scroll 28s linear infinite",
                willChange: "transform",
              }
        }
      >
        {content.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6">
            <span
              className="font-heading italic font-light text-gold-gradient"
              style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", letterSpacing: "0.04em" }}
            >
              {item}
            </span>
            <span
              className="font-sans text-gold/30"
              style={{ fontSize: "0.55rem" }}
            >
              {SEPARATOR}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
