"use client";

import { motion } from "framer-motion";

const quickLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Notre Mission", href: "#about" },
  { label: "Valeurs", href: "#values" },
  { label: "Programmes", href: "#programs" },
  { label: "Soumettre une prière", href: "#prayer" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo & tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5 text-[var(--gold)]"
                  aria-hidden="true"
                >
                  <path d="M12 2v20M5 8h14" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-[var(--gold)]">
                EL-SHADDAI
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {"Autel d'Intimité et Intercession. Unis dans un même esprit au nom de Jésus-Christ."}
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
              Liens Rapides
            </h3>
            <nav className="flex flex-col gap-3" aria-label="Liens rapides">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-[var(--gold)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Contact & socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
              Communauté
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-[var(--gold)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bible verse */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 border-t border-border pt-8 text-center"
        >
          <p className="font-serif text-sm italic text-muted-foreground">
            {"\"Sans Jésus, nous ne pouvons rien faire. Mais en Jésus, rien n'est impossible.\""}
          </p>
          <p className="mt-6 text-xs text-muted-foreground/60">
            {"EL-SHADDAI \u00B7 Autel d'Intimité et Intercession \u00B7 "}
            {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
