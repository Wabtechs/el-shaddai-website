"use client";

import { motion } from "framer-motion";
import { BookOpen, Flame, Music, Shield } from "lucide-react";

const programs = [
  {
    day: "Lundi",
    title: "Prière d'intercession",
    time: "20h00 - 21h30",
    description: "Session de prière fervente pour les nations, les familles et les situations urgentes.",
    icon: Shield,
  },
  {
    day: "Mardi",
    title: "Enseignement biblique",
    time: "20h00 - 21h00",
    description: "Étude approfondie de la Parole de Dieu pour fortifier notre foi et notre marche.",
    icon: BookOpen,
  },
  {
    day: "Jeudi",
    title: "Veillée spirituelle",
    time: "22h00 - 00h00",
    description: "Nuit de prière et de communion profonde avec le Saint-Esprit.",
    icon: Flame,
  },
  {
    day: "Vendredi",
    title: "Adoration et délivrance",
    time: "20h00 - 22h00",
    description: "Louange, adoration et ministère de délivrance par la puissance du Saint-Esprit.",
    icon: Music,
  },
];

export function ProgramsSection() {
  return (
    <section id="programs" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute top-1/2 left-0 h-[400px] w-[300px] -translate-y-1/2 rounded-full bg-[var(--gold)]/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            Calendrier
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            Nos Programmes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {"Rejoignez-nous tout au long de la semaine pour des temps de communion et de prière."}
          </p>
        </motion.div>

        <div className="mt-16 space-y-4">
          {programs.map((program, i) => (
            <motion.div
              key={program.day}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[var(--gold)]/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.08)] sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4 sm:w-48">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--gold)]/10 text-[var(--gold)] transition-all duration-300 group-hover:bg-[var(--gold)]/20">
                  <program.icon size={22} />
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[var(--gold)] uppercase">
                    {program.day}
                  </span>
                  <p className="text-xs text-muted-foreground">{program.time}</p>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {program.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {program.description}
                </p>
              </div>
              <a
                href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[var(--gold)]/30 bg-transparent px-5 py-2 text-xs font-medium tracking-wider text-[var(--gold)] transition-all hover:bg-[var(--gold)]/10"
              >
                Participer
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
