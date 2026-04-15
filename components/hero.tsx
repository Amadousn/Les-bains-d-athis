"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { contact } from "@/lib/data";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { y: "105%", opacity: 0 },
          animate: { y: "0%", opacity: 1 },
          transition: { delay, duration: 1.1, ease: EASE },
        };

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay, duration: 1.0, ease: EASE },
        };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative z-10 flex min-h-screen overflow-hidden"
    >
      {/* ── Fond ── */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(160deg, #060c1e 0%, #0d1b3e 55%, #060c1e 100%)" }}
      />

      {/* ── Orbe doré ── */}
      {!reduced && (
        <div
          className="absolute pointer-events-none"
          style={{
            top: "5%", left: "-10%",
            width: "55vw", height: "55vw", maxWidth: 700, maxHeight: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,168,76,0.11) 0%, transparent 68%)",
            animation: "float-orb 14s ease-in-out infinite",
            filter: "blur(2px)",
          }}
        />
      )}

      {/* ══════════════════════════════════════════
          COLONNE GAUCHE — contenu
      ══════════════════════════════════════════ */}
      <motion.div
        style={reduced ? {} : { y: contentY }}
        className="relative z-10 flex flex-col justify-center px-8 pb-16 pt-36 md:px-[8vw] lg:w-[58%]"
      >

        {/* Situation */}
        <motion.p
          {...fade(0.25)}
          className="mb-10 font-sans text-[10px] font-light uppercase tracking-[0.5em] text-cream-dim"
        >
          · Athis-Mons, Essonne · 91200 ·
        </motion.p>

        {/* Titre sculptural */}
        <h1 className="font-heading leading-[0.88] mb-8" aria-label="Les Bains d'Athis">
          <div className="overflow-hidden">
            <motion.span
              {...reveal(0.35)}
              className="block text-cream"
              style={{ fontSize: "clamp(4.5rem, 11vw, 9.5rem)", letterSpacing: "-0.02em" }}
            >
              Les Bains
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.em
              {...reveal(0.47)}
              className="block not-italic text-gold-gradient"
              style={{ fontSize: "clamp(4rem, 10vw, 8.5rem)", letterSpacing: "-0.01em" }}
            >
              d&apos;Athis
            </motion.em>
          </div>
        </h1>

        {/* Ligne dorée */}
        <motion.span
          initial={reduced ? {} : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
          className="gold-rule mb-8 origin-left"
          style={{ width: 56 }}
        />

        {/* Accroche émotionnelle */}
        <motion.p
          {...fade(0.95)}
          className="mb-3 font-heading italic font-light text-cream"
          style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)", lineHeight: 1.3 }}
        >
          Un rituel pour relâcher le corps,<br />apaiser l&apos;esprit.
        </motion.p>

        {/* Description courte */}
        <motion.p
          {...fade(1.08)}
          className="mb-10 max-w-sm font-sans font-light leading-[1.7] text-cream/60"
          style={{ fontSize: "clamp(0.85rem, 1.2vw, 0.95rem)" }}
        >
          Hammam · Spa · Sauna · Bain Glacé
        </motion.p>

        {/* CTAs */}
        <motion.div {...fade(1.2)} className="flex flex-col gap-4 sm:flex-row sm:items-center mb-8">
          <a href={`tel:${contact.telephones[0].raw}`} className="btn-gold">
            <Phone className="size-3.5 shrink-0" strokeWidth={1.5} />
            Réserver — {contact.telephones[0].display}
          </a>
          <a href="#soins" className="link-editorial group w-fit">
            Découvrir les rituels
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-1.5"
              strokeWidth={1.5}
            />
          </a>
        </motion.div>

        {/* Preuve sociale — compacte, sous les CTAs */}
        <motion.div
          {...fade(1.4)}
          className="flex items-center gap-3"
        >
          <span className="text-gold" style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}>★★★★★</span>
          <span
            className="font-sans font-light text-cream-dim"
            style={{ fontSize: "0.68rem", letterSpacing: "0.12em" }}
          >
            5,0/5 · +50 avis Google
          </span>
        </motion.div>
      </motion.div>

      {/* ══════════════════════════════════════════
          COLONNE DROITE — photo
      ══════════════════════════════════════════ */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 2 }}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-[44%] overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          style={reduced ? {} : { y: imageY }}
        >
          <Image
            src="https://images.unsplash.com/photo-V2QNIeDx3Yc?w=1400&q=85"
            alt="Intérieur hammam — Les Bains d'Athis"
            fill
            sizes="44vw"
            priority
            className="object-cover object-center scale-110"
          />
        </motion.div>

        {/* Fondu de jonction gauche */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, #060c1e 0%, rgba(6,12,30,0.15) 30%, transparent 100%)" }}
        />

        {/* Ligne dorée verticale */}
        <div
          className="absolute left-0 bottom-[8%] top-[8%] w-px"
          style={{ background: "linear-gradient(180deg, transparent, #c9a84c 25%, #e8c96a 50%, #c9a84c 75%, transparent)" }}
        />
      </motion.div>

      {/* ── Indicateur scroll ── */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 right-8 hidden lg:flex flex-col items-end gap-3"
      >
        <motion.div
          animate={reduced ? {} : { scaleY: [1, 0.3, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 origin-top"
          style={{ background: "linear-gradient(180deg, rgb(201 168 76 / 0.5), transparent)" }}
        />
        <p
          className="font-sans font-light uppercase tracking-[0.4em] text-cream-dim"
          style={{ fontSize: "0.55rem", writingMode: "vertical-rl" }}
        >
          Défiler
        </p>
      </motion.div>
    </section>
  );
}
