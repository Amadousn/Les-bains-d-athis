"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { contact, navLinks } from "@/lib/data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-5 transition-all duration-500"
        style={
          scrolled
            ? {
                background: "rgb(6 12 30 / 0.92)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderBottom: "1px solid rgb(240 236 227 / 0.06)",
              }
            : {}
        }
      >
        {/* Logo — minimal, juste le texte */}
        <a
          href="#hero"
          className="cursor-pointer font-heading text-xs font-medium tracking-[0.25em] uppercase text-cream"
          style={{ letterSpacing: "0.3em" }}
        >
          Les Bains d&apos;Athis
        </a>

        {/* Desktop nav — discret */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/70 transition-colors hover:text-cream cursor-pointer"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA — juste un numéro de téléphone, pas de pill */}
        <a
          href={`tel:${contact.telephones[0].raw}`}
          className="hidden md:block font-heading italic text-cream/80 text-sm transition-colors hover:text-gold cursor-pointer"
        >
          {contact.telephones[0].display}
        </a>

        {/* Mobile burger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer" : "Menu"}
          aria-expanded={open}
          className="cursor-pointer text-cream-muted hover:text-cream transition-colors md:hidden"
        >
          {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu — sobre */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b md:hidden"
            style={{
              background: "rgb(6 12 30 / 0.97)",
              borderColor: "rgb(240 236 227 / 0.08)",
            }}
          >
            <div className="flex flex-col px-8 py-6 gap-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-sans text-xs uppercase tracking-[0.25em] text-cream-muted hover:text-cream transition-colors cursor-pointer"
                >
                  {l.label}
                </a>
              ))}
              <hr className="rule-thin" />
              <a
                href={`tel:${contact.telephones[0].raw}`}
                onClick={() => setOpen(false)}
                className="font-heading italic text-lg text-gold cursor-pointer"
              >
                {contact.telephones[0].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
