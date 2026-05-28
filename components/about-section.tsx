"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Flame, Users } from "lucide-react";

const missions = [
  {
    icon: Heart,
    title: "Intimité profonde",
    description: "Une relation personnelle et profonde avec Jésus-Christ, notre Seigneur et Sauveur.",
  },
  {
    icon: Flame,
    title: "Intercession puissante",
    description: "Des prières ferventes et ciblées qui touchent le cœur de Dieu et transforment les situations.",
  },
  {
    icon: Shield,
    title: "Présence de Dieu",
    description: "Rechercher activement la présence du Saint-Esprit dans chaque aspect de nos vies.",
  },
  {
    icon: Users,
    title: "Transformation",
    description: "Voir des vies transformées par la puissance de la prière et de la Parole de Dieu.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[var(--gold)]/3 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            Notre Mission
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            {"Un autel d'intimité avec Dieu"}
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {missions.map((mission, i) => (
            <motion.div
              key={mission.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[var(--gold)]/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.08)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--gold)]/10 text-[var(--gold)] transition-all duration-300 group-hover:bg-[var(--gold)]/20 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                <mission.icon size={24} />
              </div>
              <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
                {mission.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {mission.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-20 max-w-3xl rounded-2xl border border-[var(--gold)]/20 bg-[var(--gold)]/5 p-8 text-center backdrop-blur-sm md:p-12"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mx-auto mb-4 h-8 w-8 text-[var(--gold)]/40"
            aria-hidden="true"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="font-serif text-lg leading-relaxed text-foreground/90 md:text-xl">
            {"Nous ne faisons pas que prier\u2026 Nous demeurons en Christ, et c'est de cette intimité que naît une prière remplie d'autorité et de puissance."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
