import Reveal, { Eyebrow } from "./Reveal";

const ESLABONES = [
  {
    num: "01",
    titulo: "El vacío de formación",
    texto:
      "La universidad enseña a salvar pacientes, no a sostener la clínica que los atiende. Nadie salió de la facultad sabiendo vender.",
  },
  {
    num: "02",
    titulo: "El mito del buen médico",
    texto:
      "'La buena medicina se vende sola.' La creencia que ese vacío instaló — y la razón por la que formarse en lo comercial parecía opcional.",
  },
  {
    num: "03",
    titulo: "La Ruleta del Voz a Voz",
    texto:
      "Sin sistema, la clínica depende del único motor que no lo requiere: la recomendación. Extraordinaria como premio. Peligrosa como única estrategia.",
  },
  {
    num: "04",
    titulo: "El Mes Fantasma",
    texto:
      "El resultado visible: meses buenos y malos que nadie puede explicar. Crecimiento que se presencia, no se dirige.",
  },
];

export default function Cadena() {
  return (
    <section id="cadena" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Por qué pasa</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-bold sm:text-4xl">
            El problema tiene cuatro eslabones
          </h2>
          <p className="mt-4 text-lg text-navy/80">Y ninguno es tu culpa.</p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ESLABONES.map((eslabon, i) => (
            <Reveal key={eslabon.num} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-navy/10 bg-white p-6">
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-terracotaDeep">
                  {eslabon.num}
                </p>
                <h3 className="mt-3 font-sora text-base font-bold uppercase tracking-wide">
                  {eslabon.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/80">{eslabon.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.32}>
          <p className="mx-auto mt-14 max-w-prose text-center font-sora text-xl font-bold leading-snug sm:text-2xl">
            No es tu culpa que nadie te lo enseñara. Sí es tu decisión aprenderlo ahora.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
