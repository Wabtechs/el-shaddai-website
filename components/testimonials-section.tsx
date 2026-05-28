"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Grâce M.",
    text: "Depuis que j'ai rejoint EL-SHADDAI, ma vie de prière a été complètement transformée. J'ai découvert une intimité avec Dieu que je n'avais jamais connue auparavant.",
  },
  {
    name: "David K.",
    text: "Les veillées spirituelles sont d'une puissance incroyable. Dieu agit merveilleusement dans nos vies à travers cette communauté d'intercesseurs.",
  },
  {
    name: "Ruth A.",
    text: "J'ai soumis un sujet de prière et en quelques jours, Dieu a répondu. La foi de ce groupe est contagieuse et les prières sont remplies d'autorité.",
  },
  {
    name: "Emmanuel T.",
    text: "EL-SHADDAI m'a appris que la prière n'est pas un monologue mais une communion vivante avec le Père. Ma vie ne sera plus jamais la même.",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[var(--gold)]/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            Témoignages
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            Dieu agit parmi nous
          </h2>
        </motion.div>

        <div className="relative mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card/50 p-8 text-center backdrop-blur-sm md:p-12"
            >
              <div className="mb-6 flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-[var(--gold)] text-[var(--gold)]"
                  />
                ))}
              </div>
              <p className="font-serif text-lg leading-relaxed text-foreground/90 md:text-xl">
                {`"${testimonials[current].text}"`}
              </p>
              <div className="mt-6">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gold)]/20 font-serif text-sm font-bold text-[var(--gold)]">
                  {testimonials[current].name.charAt(0)}
                </div>
                <p className="text-sm font-medium text-[var(--gold)]">
                  {testimonials[current].name}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/50 text-foreground transition-all hover:border-[var(--gold)]/30"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-6 bg-[var(--gold)]"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Témoignage ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/50 text-foreground transition-all hover:border-[var(--gold)]/30"
              aria-label="Témoignage suivant"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
