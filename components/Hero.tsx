"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import LogoMark, { type LogoState } from "./LogoMark";
import { Eyebrow } from "./Reveal";

export default function Hero() {
  const reduced = useReducedMotion();
  // Firma de movimiento: del caos al sistema. Se re-ejecuta cada vez que el
  // logo vuelve a entrar en pantalla (al bajar se dispersa, al subir se arma).
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoInView = useInView(logoWrapRef, { amount: 0.35 });
  const [logoState, setLogoState] = useState<LogoState>("chaos");

  useEffect(() => {
    if (logoInView) {
      const t = setTimeout(() => setLogoState("orbital"), 400);
      return () => clearTimeout(t);
    }
    setLogoState("chaos");
  }, [logoInView]);

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  return (
    <section id="inicio" className="flex min-h-screen items-center pt-16">
      <div className="mx-auto grid w-full max-w-content items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-16">
        {/* En mobile el logo va arriba y el texto abajo */}
        <div className="order-2 max-w-prose lg:order-1">
          <motion.div {...fade(0.1)}>
            <Eyebrow>Ingeniería Comercial Veterinaria</Eyebrow>
          </motion.div>
          <motion.h1
            className="mt-5 font-sora text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]"
            {...fade(0.2)}
          >
            La mayoría de las clínicas no tiene un problema de medicina. Tiene un sistema incapaz
            de generar pacientes de forma predecible.
          </motion.h1>
          <motion.p className="mt-6 text-lg leading-relaxed text-navy/80" {...fade(0.35)}>
            Hay meses en los que la agenda está llena. Y meses en los que el teléfono deja de sonar
            sin una explicación clara. Descubre cómo construir un sistema comercial que genere
            pacientes de forma predecible, sin depender únicamente del voz a voz.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap items-center gap-5" {...fade(0.5)}>
            <a
              href="#comunidad"
              className="rounded-lg bg-terracotaDeep px-6 py-3.5 font-sora text-base font-bold text-white transition-colors hover:bg-[#7d3f18]"
            >
              Descubrir cómo
            </a>
            <a
              href="#metodo"
              className="font-sora text-base font-bold text-navy transition-colors hover:text-sageDeep"
            >
              Conocer el método ↓
            </a>
          </motion.div>
        </div>

        <div ref={logoWrapRef} className="order-1 flex justify-center lg:order-2">
          {/* Espacio reservado (h/w fijos) para evitar CLS durante la animación */}
          <LogoMark
            state={logoState}
            initialState="hidden"
            pulse
            className="h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px]"
            label="Isotipo GrowVet — del caos al sistema"
          />
        </div>
      </div>
    </section>
  );
}
