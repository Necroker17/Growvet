"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import LogoMark, { type LogoState } from "./LogoMark";
import { Eyebrow } from "./Reveal";

const FASES = [
  {
    label: "Fase 1 · Diseñar",
    texto: "¿Por qué deberían elegirte a ti y no a la clínica de diez cuadras más allá?",
  },
  {
    label: "Fase 2 · Construir",
    texto: "Cuando alguien se interesa, ¿existe un proceso o depende de quién conteste el WhatsApp?",
  },
  {
    label: "Fase 3 · Activar",
    texto: "¿Cómo llegan pacientes nuevos cuando el voz a voz descansa?",
  },
  {
    label: "Fase 4 · Convertir",
    texto: "¿Cuántos interesados terminaron en la agenda — y quién hizo seguimiento al resto?",
  },
];

const ESCALERA = ["Clínica Reactiva", "Clínica Visible", "Clínica Predecible", "Clínica Escalable"];

export default function Metodo() {
  const reduced = useReducedMotion();
  const logoRef = useRef<HTMLDivElement>(null);
  // La transformación A→B se repite con el scroll: al entrar en viewport el
  // sistema se organiza (Estado B); al salir vuelve a la órbita (Estado A),
  // así la animación se re-ejecuta al subir y bajar por la página.
  const inView = useInView(logoRef, { amount: 0.5 });
  const [logoState, setLogoState] = useState<LogoState>("orbital");

  useEffect(() => {
    setLogoState(inView ? "modular" : "orbital");
  }, [inView]);

  const fase = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.6, delay: 0.3 + i * 0.08, ease: "easeOut" as const },
        };

  return (
    <section id="metodo" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Eyebrow>El Método</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-bold sm:text-4xl">Del movimiento al orden</h2>
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div ref={logoRef} className="flex justify-center">
            {/* El sistema se organiza: Estado A → Estado B */}
            <LogoMark
              state={reduced ? "modular" : logoState}
              className="h-[240px] w-[240px] sm:h-[300px] sm:w-[300px]"
              label="Isotipo GrowVet — el sistema se organiza"
            />
          </div>

          <div className="space-y-7">
            {FASES.map((f, i) => (
              <motion.div key={f.label} {...fase(i)}>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-terracotaDeep">
                  {f.label}
                </p>
                <p className="mt-2 font-sora text-lg font-semibold leading-snug">{f.texto}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-20"
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 rounded-xl border border-navy/10 bg-white px-6 py-7">
            {ESCALERA.map((nivel, i) => (
              <span key={nivel} className="flex items-center gap-4">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] sm:text-sm">
                  {nivel}
                </span>
                {i < ESCALERA.length - 1 && (
                  <span aria-hidden="true" className="font-mono text-sm text-terracotaDeep">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-prose text-center text-lg text-navy/80">
            La mejor clínica no siempre es la que más sabe. Es la que construyó el mejor sistema
            comercial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
