import Reveal, { Eyebrow } from "./Reveal";

export default function Sintoma() {
  return (
    <section id="sintoma" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mx-auto max-w-prose">
          <Reveal>
            <Eyebrow>El Mes Fantasma</Eyebrow>
            <h2 className="mt-4 font-sora text-3xl font-bold sm:text-4xl">
              Hay un mes que tu clínica conoce bien.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 text-lg leading-relaxed text-navy/85">
              El teléfono suena menos. La agenda tiene huecos que antes no estaban. Revisas y todo
              parece igual: la calidad médica, el equipo y los precios.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-navy/85">
              Y, aun así, los números empiezan a bajar. Nadie sabe exactamente por qué. Igual que
              nadie sabe exactamente por qué el mes pasado fue bueno.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-8 font-sora text-xl font-bold leading-snug sm:text-2xl">
              Si no puedes explicar por qué baja tu facturación, tampoco puedes explicar por qué
              sube. Y cuando no entiendes qué hace crecer tu clínica, terminas dependiendo de la
              suerte.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
