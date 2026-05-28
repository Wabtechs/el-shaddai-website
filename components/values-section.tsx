"use client";

import { motion } from "framer-motion";
import { Heart, Flame, ShieldCheck, HandHeart, Sparkles, Users } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Intimité avec Christ",
    description: "Demeurer en Lui, source de toute vie et de toute puissance spirituelle.",
  },
  {
    icon: Flame,
    title: "Intercession",
    description: "Se tenir dans la brèche pour les nations, les familles et les âmes perdues.",
  },
  {
    icon: ShieldCheck,
    title: "Foi",
    description: "Croire en la fidélité de Dieu et en Ses promesses immuables.",
  },
  {
    icon: Users,
    title: "Unité",
    description: "Un seul corps, un seul Esprit, un seul Seigneur, une seule foi.",
  },
  {
    icon: Sparkles,
    title: "Sainteté",
    description: "Vivre une vie séparée pour Dieu, dans la pureté et la consécration.",
  },
  {
    icon: HandHeart,
    title: "Amour Fraternel",
    description: "S'aimer les uns les autres comme Christ nous a aimés.",
  },
];

export function ValuesSection() {
  return (
    <section id="values" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[var(--fire)]/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            Nos Fondements
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            Valeurs Spirituelles
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {"Les piliers sur lesquels repose notre communion et notre marche avec le Seigneur."}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--gold)]/0 to-[var(--gold)]/0 transition-all duration-500 group-hover:from-[var(--gold)]/5 group-hover:to-transparent" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--gold)]/10 text-[var(--gold)] transition-all duration-300 group-hover:bg-[var(--gold)]/20 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <value.icon size={24} />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
