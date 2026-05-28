"use client";

import { motion } from "framer-motion";

const verses = [
  {
    reference: "Jean 15:5",
    text: "Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.",
  },
  {
    reference: "Jérémie 33:3",
    text: "Invoque-moi, et je te répondrai ; je t'annoncerai de grandes choses, des choses cachées, que tu ne connais pas.",
  },
  {
    reference: "Matthieu 18:20",
    text: "Car là où deux ou trois sont assemblés en mon nom, je suis au milieu d'eux.",
  },
];

export function BibleVersesSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--gold)]/3 to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            La Parole
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            Versets Bibliques
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {verses.map((verse, i) => (
            <motion.div
              key={verse.reference}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-[var(--gold)]/30"
            >
              <div className="pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-full bg-[var(--gold)]/5 blur-2xl transition-all duration-500 group-hover:bg-[var(--gold)]/10" />
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mb-4 h-6 w-6 text-[var(--gold)]/30"
                aria-hidden="true"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="mb-6 font-serif text-base leading-relaxed text-foreground/90 italic">
                {verse.text}
              </p>
              <div className="flex items-center gap-2">
                <span className="h-px flex-1 bg-[var(--gold)]/20" />
                <span className="text-xs font-semibold tracking-widest text-[var(--gold)]">
                  {verse.reference}
                </span>
                <span className="h-px flex-1 bg-[var(--gold)]/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
