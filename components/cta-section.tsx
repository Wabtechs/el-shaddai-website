"use client";

import { motion } from "framer-motion";

export function CtaSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]/5 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 h-[200px] w-[200px] rounded-full bg-[var(--fire)]/5 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10">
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
          </div>

          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Chaque voix compte.
            <br />
            <span className="text-[var(--gold)]">Chaque prière a un impact.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            {"Chaque cœur est aligné pour voir la main de Dieu agir. Rejoignez une communauté qui croit en la puissance de la prière."}
          </p>

          <motion.a
            href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-10 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_60px_rgba(212,175,55,0.5)]"
          >
            REJOINDRE EL-SHADDAI
          </motion.a>

          <p className="mt-4 text-xs text-muted-foreground">
            Groupe WhatsApp ouvert à tous les croyants
          </p>
        </motion.div>
      </div>
    </section>
  );
}
