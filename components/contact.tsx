"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/data";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z" />
    </svg>
  );
}

export function Contact() {
  const reduced = useReducedMotion();

  return (
    <section id="contact" className="relative z-10" style={{ background: "#0d1b3e" }}>
      <div className="mx-auto max-w-[1200px] px-8 pt-24 pb-28 md:px-16">

        {/* En-tête */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="mb-5 font-sans text-[11.5px] font-light uppercase tracking-[0.5em] text-cream-dim">
            <span className="mr-4 font-heading text-sm" style={{ color: "rgb(240 236 227 / 0.2)" }}>05</span>
            Venez nous rendre visite
          </p>
          <h2
            className="font-heading font-light text-cream leading-none"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Contact &amp; Accès
          </h2>
        </motion.div>

        {/* Adresse — élément typographique dominant */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 pb-16"
          style={{ borderBottom: "1px solid rgb(240 236 227 / 0.1)" }}
        >
          <a
            href={contact.adresse.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-fit cursor-pointer mb-6"
          >
            <p
              className="font-heading font-light text-cream leading-[0.9] transition-opacity group-hover:opacity-50"
              style={{ fontSize: "clamp(2.2rem, 5.5vw, 5.5rem)" }}
            >
              {contact.adresse.rue}
            </p>
            <div className="flex items-end gap-4 mt-1">
              <p
                className="font-heading font-light italic text-cream/70"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 3.5rem)" }}
              >
                {contact.adresse.ville}
              </p>
              <ArrowUpRight
                className="text-cream-dim mb-1.5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                style={{ width: "clamp(16px, 2vw, 24px)", height: "clamp(16px, 2vw, 24px)" }}
                strokeWidth={1}
              />
            </div>
          </a>

          {/* Phrase d'accès */}
          <p
            className="font-heading italic font-light text-cream/50 leading-relaxed"
            style={{ fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)" }}
          >
            Situé à Athis-Mons, votre spa vous accueille dans un cadre facile d&apos;accès
            pour profiter d&apos;un vrai moment de déconnexion.
          </p>
        </motion.div>

        {/* Contacts + Map */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.3fr]">

          {/* Infos */}
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-10"
          >
            {/* Téléphones */}
            <div>
              <p className="mb-4 font-sans text-[11.5px] uppercase tracking-[0.45em] text-cream-dim">Téléphone</p>
              {contact.telephones.map((t) => (
                <a
                  key={t.raw}
                  href={`tel:${t.raw}`}
                  className="block font-heading font-light italic text-cream transition-opacity hover:opacity-60 cursor-pointer"
                  style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.4rem)" }}
                >
                  {t.display}
                </a>
              ))}
            </div>

            {/* Réseaux */}
            <div>
              <p className="mb-4 font-sans text-[11.5px] uppercase tracking-[0.45em] text-cream-dim">Suivez-nous</p>
              <div className="flex flex-col gap-3">
                <a
                  href={contact.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial w-fit flex items-center gap-2.5"
                  aria-label="Instagram @lesbainsdathis"
                >
                  <InstagramIcon className="size-3.5 shrink-0" />
                  Instagram · {contact.social.instagram.handle}
                </a>
                <a
                  href={contact.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial w-fit flex items-center gap-2.5"
                  aria-label="TikTok @lesbainsdathis"
                >
                  <TikTokIcon className="size-3.5 shrink-0" />
                  TikTok · Les Bains d&apos;Athis
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={reduced ? {} : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="overflow-hidden"
              style={{
                height: "clamp(240px, 32vw, 380px)",
                border: "1px solid rgb(240 236 227 / 0.08)",
              }}
            >
              <iframe
                src={contact.adresse.embedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(92%) hue-rotate(180deg) saturate(0.55) brightness(0.8)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation Les Bains d'Athis"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
