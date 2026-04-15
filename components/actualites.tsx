"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { actualites } from "@/lib/data";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Actualites() {
  const reduced = useReducedMotion();
  const [main, ...rest] = actualites;

  return (
    <section
      id="actualites"
      className="relative z-10 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #060c1e, #0d1b3e)" }}
    >
      <div className="mx-auto max-w-[1200px] px-8 py-24 md:px-16">

        {/* En-tête */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-16"
        >
          <p className="mb-5 font-sans text-[11.5px] font-light uppercase tracking-[0.5em] text-cream-dim">
            <span className="mr-4 font-heading text-sm" style={{ color: "rgb(240 236 227 / 0.2)" }}>04</span>
            Offres &amp; Nouveautés
          </p>
          <h2
            className="font-heading font-light text-cream leading-none"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Actualités
          </h2>
        </motion.div>

        {/* Layout magazine : 1 grande + 2 empilées */}
        <div className="grid grid-cols-1 gap-px lg:grid-cols-[1.5fr_1fr]" style={{ background: "rgb(240 236 227 / 0.06)" }}>

          {/* Article principal */}
          <motion.article
            initial={reduced ? {} : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="group cursor-pointer"
            style={{ background: "#060c1e" }}
          >
            <div
              className="relative overflow-hidden"
              style={{ height: "clamp(200px, 25vw, 320px)", background: main.gradient }}
            >
              {main.image && (
                <Image
                  src={main.image}
                  alt={main.titre}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(6,12,30,0.2) 100%)" }} />
              {main.badge && (
                <div className="absolute top-5 left-5 z-10">
                  <span className="badge-promo">{main.badge}</span>
                </div>
              )}
            </div>
            <div className="p-8 pb-10">
              <p className="mb-3 font-sans font-light text-[11.5px] uppercase tracking-[0.4em] text-cream-dim">{main.date}</p>
              <h3 className="mb-3 font-heading font-light text-cream" style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)" }}>
                {main.titre}
              </h3>
              <p className="mb-6 font-sans font-light text-[15px] text-cream-muted leading-relaxed">{main.description}</p>
              <span className="link-editorial">
                {main.cta}
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
            </div>
          </motion.article>

          {/* Deux articles secondaires */}
          <div className="flex flex-col gap-px">
            {rest.map((a, i) => (
              <motion.article
                key={a.id}
                initial={reduced ? {} : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.85, ease: EASE }}
                className="group cursor-pointer flex-1"
                style={{ background: "#060c1e" }}
              >
                <div className="relative overflow-hidden" style={{ height: "clamp(90px, 10vw, 140px)", background: a.gradient }}>
                  {a.image && (
                    <Image
                      src={a.image}
                      alt={a.titre}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0" style={{ background: "rgba(6,12,30,0.05)" }} />
                </div>
                <div className="p-6 pb-7">
                  <p className="mb-2 font-sans font-light text-[11.5px] uppercase tracking-[0.4em] text-cream-dim">{a.date}</p>
                  <h3 className="mb-2 font-heading font-light text-cream" style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)" }}>
                    {a.titre}
                  </h3>
                  <p className="mb-4 font-sans font-light text-[14px] text-cream-muted leading-relaxed">{a.description}</p>
                  <span className="link-editorial text-[11px]">
                    {a.cta}
                    <ArrowRight className="size-2.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
