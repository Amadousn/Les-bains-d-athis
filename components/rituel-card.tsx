"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Rituel } from "@/lib/data";
import { staggerItem } from "@/lib/motion";

export function RituelCard({ rituel }: { rituel: Rituel }) {
  const { nom, prestations, prix, signature, gradient } = rituel;

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`card-dark card-accent-top group relative cursor-pointer overflow-hidden rounded-2xl ${
        signature ? "shadow-[0_0_0_1px_rgb(201_168_76_/_0.3)]" : ""
      }`}
      style={signature ? { borderColor: "rgb(201 168 76 / 0.45)" } : undefined}
    >
      {signature && (
        <motion.span
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
          className="promo-badge absolute right-4 top-4 z-10 flex items-center gap-1 rounded-full px-2.5 py-1"
        >
          <Sparkles className="size-3" strokeWidth={2.5} />
          SIGNATURE
        </motion.span>
      )}

      {/* Image placeholder */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{ background: gradient }}
      >
        {signature && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 60%, rgb(201 168 76 / 0.12), transparent 65%)",
            }}
          />
        )}

        {/* Ornement SVG */}
        <svg
          viewBox="0 0 80 80"
          className="size-20 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
          fill="none"
          stroke={signature ? "#f0d080" : "#c9a84c"}
          strokeWidth="0.8"
        >
          {signature ? (
            <>
              <polygon points="40,5 45,27 68,27 50,41 57,63 40,50 23,63 30,41 12,27 35,27" />
              <circle cx="40" cy="40" r="16" />
            </>
          ) : (
            <>
              <circle cx="40" cy="40" r="30" />
              <circle cx="40" cy="40" r="20" />
              <circle cx="40" cy="40" r="10" />
              <line x1="40" y1="10" x2="40" y2="70" />
              <line x1="10" y1="40" x2="70" y2="40" />
            </>
          )}
        </svg>

        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{
            background: `linear-gradient(transparent, ${
              signature ? "#0f1e40" : "#0f2147"
            })`,
          }}
        />
      </div>

      <div className="p-5">
        <h3
          className={`mb-1 font-heading text-xl ${
            signature ? "text-gold-gradient" : "text-cream"
          }`}
        >
          {nom}
        </h3>
        <div
          className="mb-4 h-px w-8"
          style={{
            background: signature
              ? "linear-gradient(90deg, #c9a84c, #f0d080)"
              : "#c9a84c",
          }}
        />
        <ul className="mb-5 space-y-1.5 text-xs leading-relaxed text-cream-muted">
          {prestations.map((p) => (
            <li key={p} className="flex gap-2">
              <span className={signature ? "text-gold-light" : "text-gold"}>
                —
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              signature
                ? ""
                : "price-badge"
            }`}
            style={
              signature
                ? {
                    background: "rgb(201 168 76 / 0.15)",
                    border: "1px solid #c9a84c",
                    color: "#f0d080",
                  }
                : undefined
            }
          >
            {prix} €
          </span>
          <span className="text-xs text-cream-dim">/ personne</span>
        </div>
      </div>
    </motion.article>
  );
}
