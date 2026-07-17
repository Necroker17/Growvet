import Reveal, { Eyebrow } from "./Reveal";

export default function Autoridad() {
  return (
    <section id="quien" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(280px,380px)] lg:gap-16">
          <div className="max-w-prose">
            <Reveal>
              <Eyebrow>La diferencia</Eyebrow>
              <h2 className="mt-4 font-sora text-3xl font-bold sm:text-4xl">
                GrowVet no nació en una agencia. Nació dentro de una clínica.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-navy/85">
                Durante años pensé que el problema era conseguir más pacientes.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-navy/85">
                Hasta que entendí que el verdadero problema era otro: la mayoría de las clínicas
                nunca construye un sistema para crecer de forma predecible.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-navy/85">
                Por eso GrowVet no enseña marketing para cualquier negocio.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-navy/85">
                Diseña ingeniería comercial para clínicas veterinarias, creada por alguien que ha
                vivido la profesión desde dentro y ha dedicado los últimos años a estudiar cómo
                hacer que una clínica deje de depender de la suerte.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 font-mono text-3xl font-medium tracking-tight sm:text-4xl">
                +500 profesionales impactados
              </p>
              <p className="mt-3 text-base text-navy/75">
                Soy el veterinario que decidió estudiar el crecimiento de las clínicas con la misma
                profundidad con la que estudió medicina.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-8 font-sora text-xl font-bold leading-snug">
                Porque una clínica debería depender de un sistema, no de la suerte.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {/* TODO: reemplazar este placeholder por la foto real en clínica (ratio 4:5) */}
            <div
              className="flex aspect-[4/5] w-full items-center justify-center rounded-xl border border-navy/15 bg-white"
              role="img"
              aria-label="Espacio reservado para la foto del fundador en clínica"
            >
              <span className="px-6 text-center font-mono text-xs uppercase tracking-[0.12em] text-navy/50">
                Foto en clínica
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
