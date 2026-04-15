"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { horairesFemmes, horairesHommes } from "@/lib/data";

type Tab = "hommes" | "femmes";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Horaires() {
  const [tab, setTab] = useState<Tab>("hommes");
  const reduced = useReducedMotion();
  const current = tab === "hommes" ? horairesHommes : horairesFemmes;

  return (
    <section id="horaires" className="relative z-10" style={{ background: "#0d1b3e" }}>
      <div className="mx-auto max-w-[1200px] px-8 py-24 md:px-16">

        {/* En-tête */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-6"
        >
          <p className="mb-5 font-sans text-[11.5px] font-light uppercase tracking-[0.5em] text-cream-dim">
            <span className="mr-4 font-heading text-sm" style={{ color: "rgb(240 236 227 / 0.2)" }}>03</span>
            Planifiez votre visite
          </p>
          <h2
            className="font-heading font-light text-cream leading-none mb-6"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Horaires
          </h2>
          {/* Phrase d'accueil premium */}
          <p
            className="max-w-lg font-heading italic font-light text-cream/60 leading-relaxed"
            style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)" }}
          >
            Un espace pensé pour offrir à chacun un moment de détente dans les meilleures conditions.
            Les créneaux varient selon les espaces afin de préserver une expérience calme et agréable.
          </p>
        </motion.div>

        <hr className="mb-14" style={{ border: "none", borderTop: "1px solid rgb(240 236 227 / 0.08)" }} />

        {/* Desktop : 2 colonnes */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: EASE }}
          className="hidden md:grid md:grid-cols-2 md:gap-x-20"
        >
          {[
            { label: "Hommes", data: horairesHommes, note: "Dernière entrée 1h avant la fermeture." },
            { label: "Femmes", data: horairesFemmes, note: "Entrée soumise aux disponibilités." },
          ].map((col, ci) => (
            <div key={col.label}>
              <p
                className="mb-6 pb-4 font-sans text-[11.5px] uppercase tracking-[0.45em] text-cream-dim"
                style={{ borderBottom: "1px solid rgb(240 236 227 / 0.1)" }}
              >
                {col.label}
              </p>
              {col.data.map((h, i) => (
                <motion.div
                  key={h.jour}
                  initial={reduced ? {} : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.05 + i * 0.04, duration: 0.5 }}
                  className="flex items-baseline justify-between py-3"
                  style={{ borderBottom: "1px solid rgb(240 236 227 / 0.07)" }}
                >
                  <span className="font-sans font-light text-[15px] text-cream-muted">{h.jour}</span>
                  <span
                    className={`font-heading font-light text-[1.1rem] ${
                      h.ferme ? "italic text-cream/25" : "text-cream"
                    }`}
                  >
                    {h.heures}
                  </span>
                </motion.div>
              ))}
              <p className="mt-5 font-sans font-light text-[13px] text-cream-dim tracking-wide">
                — {col.note}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Mobile : tabs */}
        <div className="md:hidden">
          <div
            className="flex mb-8"
            style={{ borderBottom: "1px solid rgb(240 236 227 / 0.12)" }}
            role="tablist"
          >
            {(["hommes", "femmes"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className="relative flex-1 pb-4 cursor-pointer font-sans text-[13px] uppercase tracking-[0.3em] transition-colors"
                style={{ color: tab === t ? "var(--color-cream)" : "var(--color-cream-dim)" }}
              >
                {t === "hommes" ? "Hommes" : "Femmes"}
                {tab === t && (
                  <motion.span
                    layoutId="tab-line"
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={{ background: "var(--color-gold)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              {current.map((h) => (
                <div
                  key={h.jour}
                  className="flex items-baseline justify-between py-3.5"
                  style={{ borderBottom: "1px solid rgb(240 236 227 / 0.07)" }}
                >
                  <span className="font-sans font-light text-[15px] text-cream-muted">{h.jour}</span>
                  <span
                    className={`font-heading font-light text-[1.1rem] ${
                      h.ferme ? "italic text-cream/25" : "text-cream"
                    }`}
                  >
                    {h.heures}
                  </span>
                </div>
              ))}
              <p className="mt-6 font-sans font-light text-[13px] text-cream-dim">
                — Dernière entrée 1h avant la fermeture. Entrée soumise aux disponibilités.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
