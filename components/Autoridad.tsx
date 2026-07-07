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
                Ingeniería comercial diseñada por un médico veterinario
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-navy/85">
                GrowVet está fundada por un MVZ que ha estado en los dos lados: en la consulta y
                detrás del sistema comercial de clínicas en Latinoamérica. Por eso no hablamos de
                'marketing para cualquier negocio' — hablamos del negocio veterinario, con sus
                tiempos, sus tutores y su realidad.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 font-mono text-3xl font-medium tracking-tight sm:text-4xl">
                +190.000 profesionales
              </p>
              <p className="mt-2 text-sm text-navy/70">
                en la comunidad Medicina Veterinaria Aplicada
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
