"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { contact, rituels } from "@/lib/data";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Rituels() {
  const reduced = useReducedMotion();

  return (
    <section
      id="soins"
      className="relative z-10 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #060c1e, #0d1b3e 40%, #060c1e)" }}
    >
      {/* Orbe décoratif fond */}
      {!reduced && (
        <div
          className="absolute pointer-events-none"
          style={{
            top: "20%", right: "-15%",
            width: "50vw", height: "50vw", maxWidth: 600, maxHeight: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,168,76,0.055) 0%, transparent 65%)",
            animation: "float-orb-alt 22s ease-in-out infinite",
          }}
        />
      )}

      <div className="mx-auto max-w-[1200px] px-8 pb-32 pt-24 md:px-16">

        {/* En-tête section */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-20"
        >
          <p className="mb-5 font-sans font-light uppercase tracking-[0.5em] text-cream-dim" style={{ fontSize: "0.72rem" }}>
            <span className="mr-4 font-heading text-base not-italic" style={{ color: "rgb(240 236 227 / 0.2)" }}>02</span>
            Excellence &amp; Tradition
          </p>
          <h2
            className="font-heading font-light text-cream leading-none"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            Nos Rituels
          </h2>
        </motion.div>

        {/* ── Rituel Signature ── */}
        {rituels.filter((r) => r.signature).map((r) => (
          <motion.div
            key={r.id}
            initial={reduced ? {} : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: EASE }}
            whileHover={reduced ? {} : { scale: 1.005 }}
            className="relative mb-2 group"
          >
            {/* Glow au hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)",
                boxShadow: "inset 0 0 0 1px rgba(201,168,76,0.12)",
              }}
            />

            <hr style={{ border: "none", borderTop: "1px solid rgb(201 168 76 / 0.3)" }} />
            <div className="flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between md:gap-16">
              <div className="flex-1">
                {/* Nom + badge */}
                <div className="mb-3 flex flex-wrap items-center gap-4">
                  <h3 className="font-heading font-medium text-cream" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
                    {r.nom}
                  </h3>
                  <span className="badge-promo">Signature</span>
                </div>

                {/* Phrase bénéfice */}
                <p
                  className="mb-5 font-heading italic font-light text-cream/80 leading-snug"
                  style={{ fontSize: "clamp(1rem, 1.6vw, 1.2rem)" }}
                >
                  {r.description}
                </p>

                {/* Inclusions — niveau secondaire */}
                <p className="font-sans font-light tracking-wide text-cream-dim" style={{ fontSize: "0.78rem" }}>
                  {r.prestations.join(" · ")}
                </p>
              </div>

              {/* Prix */}
              <div className="shrink-0 flex items-baseline gap-1.5">
                <span
                  className="font-heading font-light italic text-gold-gradient"
                  style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)", lineHeight: 1 }}
                >
                  {r.prix}
                </span>
                <span className="font-heading font-light text-gold/40" style={{ fontSize: "1.8rem" }}>€</span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* ── Autres rituels ── */}
        {rituels
          .filter((r) => !r.signature)
          .map((r, i) => (
            <motion.div
              key={r.id}
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.75, ease: EASE }}
              className="group cursor-pointer relative"
            >
              {/* Accent gauche au hover */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(180deg, transparent, #c9a84c, transparent)" }}
              />

              <hr style={{ border: "none", borderTop: "1px solid rgb(240 236 227 / 0.08)" }} />
              <div className="flex flex-col gap-3 py-8 pl-4 md:flex-row md:items-start md:justify-between transition-all duration-400 group-hover:pl-7">

                <div className="flex-1">
                  {/* Nom */}
                  <h3 className="font-heading font-light text-cream mb-3" style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)" }}>
                    {r.nom}
                  </h3>

                  {/* Phrase bénéfice */}
                  <p
                    className="mb-3 font-heading italic font-light text-cream/65 leading-snug"
                    style={{ fontSize: "clamp(0.88rem, 1.3vw, 1.05rem)" }}
                  >
                    {r.description}
                  </p>

                  {/* Inclusions — secondaire */}
                  <p className="font-sans font-light tracking-wide text-cream-dim" style={{ fontSize: "0.72rem" }}>
                    {r.prestations.join(" · ")}
                  </p>
                </div>

                {/* Prix */}
                <span
                  className="font-heading font-light italic text-cream-muted shrink-0 mt-1"
                  style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)" }}
                >
                  {r.prix} €
                </span>
              </div>
            </motion.div>
          ))}

        <hr style={{ border: "none", borderTop: "1px solid rgb(240 236 227 / 0.08)" }} />

        {/* Note tarifaire + CTA */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-sans font-light tracking-wide text-cream-dim" style={{ fontSize: "0.78rem" }}>
            Tarifs par personne · Renseignements au{" "}
            <a href={`tel:${contact.telephones[0].raw}`} className="text-cream-muted hover:text-cream transition-colors cursor-pointer">
              {contact.telephones[0].display}
            </a>
          </p>

          <a href={`tel:${contact.telephones[0].raw}`} className="btn-gold w-fit">
            <Phone className="size-3.5 shrink-0" strokeWidth={1.5} />
            Réserver un rituel
          </a>
        </motion.div>
      </div>
    </section>
  );
}
