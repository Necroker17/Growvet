import Reveal, { Eyebrow } from "./Reveal";

export default function Manifiesto() {
  return (
    <section id="manifiesto" className="bg-navy py-28 sm:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mx-auto max-w-prose">
          {/* Fade lento: el peso de la declaración */}
          <Reveal duration={1.2}>
            <Eyebrow className="text-[#F4B183]">El Manifiesto GrowVet</Eyebrow>
          </Reveal>
          <Reveal duration={1.2} delay={0.15}>
            <p className="mt-8 text-lg leading-relaxed text-paper sm:text-xl">
              No creemos que una clínica crezca porque publica más. Creemos que una clínica crece
              cuando construye un sistema comercial.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.3}>
            <p className="mt-6 text-lg leading-relaxed text-paper sm:text-xl">
              Cuando el crecimiento depende del voz a voz, no existe crecimiento — existe
              incertidumbre.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.45}>
            <p className="mt-6 text-lg leading-relaxed text-paper sm:text-xl">
              Por eso no enseñamos anuncios, ni algoritmos, ni hacks. Diseñamos sistemas. Porque los
              sistemas convierten el crecimiento accidental en crecimiento repetible.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.6}>
            <p className="mt-10 font-mono text-sm tracking-[0.08em] text-paper/80">
              Ese es el trabajo de GrowVet.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
