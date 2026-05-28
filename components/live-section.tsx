"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Radio, Play } from "lucide-react";

function getNextEventDate() {
  const now = new Date();
  const daysOfWeek = [1, 2, 4, 5]; // Mon, Tue, Thu, Fri
  let target = new Date(now);

  for (let i = 0; i < 7; i++) {
    target = new Date(now);
    target.setDate(now.getDate() + i);
    const dayOfWeek = target.getDay();
    if (daysOfWeek.includes(dayOfWeek)) {
      target.setHours(20, 0, 0, 0);
      if (target > now) return target;
    }
  }
  // fallback: next monday
  target.setDate(now.getDate() + ((8 - now.getDay()) % 7));
  target.setHours(20, 0, 0, 0);
  return target;
}

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

export function LiveSection() {
  const [nextEvent] = useState(() => getNextEventDate());
  const { days, hours, minutes, seconds } = useCountdown(nextEvent);

  const timeUnits = [
    { value: days, label: "Jours" },
    { value: hours, label: "Heures" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Secondes" },
  ];

  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--fire)]/3 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mx-auto mb-6 flex items-center justify-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-3 w-3 rounded-full bg-[var(--fire)]"
            />
            <span className="text-xs font-semibold tracking-[0.3em] text-[var(--fire)] uppercase">
              En Direct
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl">
            Suivez-nous en direct
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {"Rejoignez nos sessions de prière en temps réel depuis n'importe où dans le monde."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-12 max-w-lg"
        >
          <p className="mb-4 text-sm text-muted-foreground">
            Prochain programme dans :
          </p>
          <div className="flex items-center justify-center gap-3">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center rounded-xl border border-border bg-card/50 px-4 py-3 backdrop-blur-sm"
              >
                <span className="font-serif text-2xl font-bold text-[var(--gold)] md:text-3xl">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-[10px] tracking-widest text-muted-foreground uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--fire)] px-6 py-3 text-sm font-semibold text-foreground shadow-[0_0_20px_rgba(255,90,54,0.3)] transition-all hover:shadow-[0_0_30px_rgba(255,90,54,0.5)]"
          >
            <Radio size={16} />
            Suivre le direct
          </a>
          <a
            href="https://chat.whatsapp.com/ChOLYqNPbXQBbVHiXkm2mO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-[var(--gold)]/30"
          >
            <Play size={16} />
            Rediffusions
          </a>
        </motion.div>
      </div>
    </section>
  );
}
