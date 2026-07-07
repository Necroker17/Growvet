import Reveal, { Eyebrow } from "./Reveal";

const PARTES = [
  {
    num: "01",
    titulo: "El vacío de formación",
    textos: [
      "La universidad enseña a salvar pacientes, no a construir la clínica que los atiende. Nadie salió de la facultad sabiendo cómo atraer pacientes, vender o hacer crecer un negocio.",
    ],
  },
  {
    num: "02",
    titulo: "El mito del buen médico",
    textos: [
      '"La buena medicina se vende sola."',
      "La creencia que hizo pensar a toda una profesión que aprender sobre gestión y desarrollo comercial era opcional.",
    ],
  },
  {
    num: "03",
    titulo: "La Ruleta del Voz a Voz",
    textos: [
      "Sin un sistema, la clínica termina dependiendo de las recomendaciones. Son extraordinarias como premio. Peligrosas cuando son la única estrategia de crecimiento.",
    ],
  },
  {
    num: "04",
    titulo: "El Mes Fantasma",
    textos: [
      "El resultado es siempre el mismo: meses buenos y meses malos que nadie puede explicar. Una facturación que cambia, aunque la clínica siga haciendo exactamente lo mismo.",
    ],
  },
];

export default function Cadena() {
  return (
    <section id="cadena" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <Eyebrow>¿Por qué pasa?</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-bold sm:text-4xl">
            El problema tiene cuatro partes.
          </h2>
          <p className="mt-4 text-lg text-navy/80">Y ninguna es tu culpa.</p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARTES.map((parte, i) => (
            <Reveal key={parte.num} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-navy/10 bg-white p-6">
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-terracotaDeep">
                  {parte.num}
                </p>
                <h3 className="mt-3 font-sora text-lg font-bold">{parte.titulo}</h3>
                {parte.textos.map((texto) => (
                  <p key={texto} className="mt-3 text-sm leading-relaxed text-navy/80">
                    {texto}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.32}>
          <p className="mx-auto mt-14 max-w-prose text-center font-sora text-xl font-bold leading-snug sm:text-2xl">
            No es tu culpa que nadie te lo enseñara. Seguir igual ya es una decisión.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
