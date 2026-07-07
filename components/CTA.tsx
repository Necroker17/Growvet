import Reveal, { Eyebrow } from "./Reveal";

export default function CTA() {
  return (
    <section id="clase" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        {/* La calma vende: sin motion en esta sección */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-navy/10 bg-white px-6 py-16 text-center sm:px-14">
          <Eyebrow className="text-sageDeep">Clase gratuita en vivo</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-2xl font-sora text-3xl font-bold leading-snug sm:text-4xl">
            ¿Por qué algunas clínicas siempre crecen mientras otras nunca saben cómo será el próximo
            mes?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy/85">
            En 90 minutos vas a entender por qué tu crecimiento no depende de publicar más — y vas a
            conocer el sistema que usamos para que una clínica deje de jugarse la facturación a la
            Ruleta del Voz a Voz.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-sm text-navy/70">
            Para dueños, socios y gerentes de clínicas veterinarias. Si eres estudiante o auxiliar,
            compártele el enlace al dueño de tu clínica.
          </p>
          {/* TODO: conectar este CTA a la landing del webinar cuando se construya */}
          <a
            href="#"
            className="mt-10 inline-block rounded-lg bg-terracotaDeep px-8 py-4 font-sora text-lg font-bold text-white transition-colors hover:bg-[#7d3f18]"
          >
            Reservar mi cupo gratis
          </a>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-navy/60">
            En vivo · con espacio de preguntas · cupos limitados
          </p>
        </div>
      </div>
    </section>
  );
}
