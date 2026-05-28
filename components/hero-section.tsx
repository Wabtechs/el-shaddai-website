"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]/5 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-[var(--fire)]/5 blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 h-[200px] w-[200px] rounded-full bg-[var(--gold)]/3 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        {/* Cross icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-8 w-8 text-[var(--gold)]"
            aria-hidden="true"
          >
            <path d="M12 2v20M5 8h14" strokeLinecap="round" />
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-5xl font-bold tracking-wider text-[var(--gold)] md:text-7xl lg:text-8xl"
        >
          EL-SHADDAI
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-4 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-[var(--gold)]/40" />
          <p className="font-serif text-lg tracking-widest text-[var(--gold)]/80 md:text-xl">
            {"Autel d'Intimité et Intercession"}
          </p>
          <span className="h-px w-12 bg-[var(--gold)]/40" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg"
        >
          {"Unis dans un même esprit, nous élevons nos voix vers EL-SHADDAI, le Dieu Tout-Puissant, au nom de Jésus-Christ."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-8 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]"
          >
            Rejoindre le Groupe WhatsApp
          </a>
          <a
            href="#prayer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/5 px-8 py-3.5 text-sm font-medium tracking-wide text-[var(--gold)] transition-all hover:bg-[var(--gold)]/10"
          >
            Soumettre un sujet de prière
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mx-auto h-10 w-6 rounded-full border border-[var(--gold)]/30"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto mt-2 h-2 w-1 rounded-full bg-[var(--gold)]/60"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
