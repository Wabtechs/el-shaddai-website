"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Check, Lock } from "lucide-react";

export function PrayerFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [confidential, setConfidential] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.target as HTMLFormElement).reset();
    setConfidential(false);
  };

  return (
    <section id="prayer" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-[var(--gold)]/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-2xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold)] uppercase">
            Besoin de prière
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-5xl">
            Sujets de Prière
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {"Partagez vos besoins. Notre communauté d'intercesseurs portera vos sujets devant le trône de grâce."}
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="mt-12 rounded-2xl border border-border bg-card/30 p-6 backdrop-blur-xl md:p-8"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Votre nom
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Entrez votre nom"
                className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-[var(--gold)]/50 focus:outline-none focus:ring-1 focus:ring-[var(--gold)]/30"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Sujet de prière
              </label>
              <textarea
                id="subject"
                required
                rows={4}
                placeholder="Décrivez votre sujet de prière..."
                className="w-full resize-none rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-[var(--gold)]/50 focus:outline-none focus:ring-1 focus:ring-[var(--gold)]/30"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setConfidential(!confidential)}
                className={`flex h-5 w-5 items-center justify-center rounded border transition-all ${
                  confidential
                    ? "border-[var(--gold)] bg-[var(--gold)]"
                    : "border-border bg-transparent"
                }`}
                aria-label="Marquer comme confidentiel"
              >
                {confidential && <Check size={12} className="text-primary-foreground" />}
              </button>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Lock size={14} />
                Garder confidentiel
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitted}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--gold)] px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] disabled:opacity-60"
          >
            {submitted ? (
              <>
                <Check size={16} />
                Sujet envoyé avec succès
              </>
            ) : (
              <>
                <Send size={16} />
                Envoyer le sujet de prière
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
