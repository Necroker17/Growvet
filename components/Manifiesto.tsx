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
              La mayoría de las clínicas no fracasa por hacer mala medicina.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-paper sm:text-xl">
              Fracasa porque nunca aprendió a construir un negocio que crezca de forma predecible.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.3}>
            <p className="mt-6 text-lg leading-relaxed text-paper sm:text-xl">
              Durante años nos hicieron creer que la buena medicina se vende sola. Que el voz a voz
              basta. Que publicar más resolverá los meses malos.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.45}>
            <p className="mt-6 font-sora text-xl font-bold text-white sm:text-2xl">No es cierto.</p>
          </Reveal>
          <Reveal duration={1.2} delay={0.6}>
            <p className="mt-6 text-lg leading-relaxed text-paper sm:text-xl">
              Una clínica no crece cuando consigue más pacientes. Crece cuando deja de preguntarse
              de dónde vendrán los próximos.
            </p>
          </Reveal>
          <Reveal duration={1.2} delay={0.75}>
            <p className="mt-6 text-lg leading-relaxed text-paper sm:text-xl">
              Por eso en GrowVet no enseñamos tácticas aisladas. Diseñamos sistemas comerciales que
              convierten el crecimiento en algo predecible.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
