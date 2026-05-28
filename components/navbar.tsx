"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Mission", href: "#about" },
  { label: "Valeurs", href: "#values" },
  { label: "Programmes", href: "#programs" },
  { label: "Galerie", href: "#gallery" },
  { label: "Prière", href: "#prayer" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a
          href="#hero"
          className="font-serif text-xl font-bold tracking-wider text-[var(--gold)]"
        >
          EL-SHADDAI
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-foreground/70 transition-colors hover:text-[var(--gold)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--gold)] px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Rejoindre
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-foreground md:hidden"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-foreground/80 transition-colors hover:text-[var(--gold)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-full bg-[var(--gold)] px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Rejoindre la communauté
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
