export default function CTA() {
  return (
    <section id="comunidad" className="relative py-24 sm:py-32">
      {/* Ancla de compatibilidad: los enlaces ya compartidos con #clase siguen funcionando */}
      <span id="clase" className="absolute -top-16" aria-hidden="true" />
      <div className="mx-auto max-w-content px-5 sm:px-8">
        {/* La calma vende: sin motion en esta sección */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-navy/10 bg-white px-6 py-16 text-center sm:px-14">
          <h2 className="mx-auto max-w-2xl font-sora text-3xl font-bold leading-snug sm:text-4xl">
            Únete a la comunidad privada de GrowVet
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-sora text-xl font-semibold leading-snug text-navy">
            ¿Por qué algunas clínicas siempre crecen mientras otras nunca saben cómo será el próximo
            mes?
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy/85">
            Dentro de la comunidad compartimos las ideas, estrategias y casos reales que están
            ayudando a clínicas veterinarias a dejar de depender del voz a voz y construir un
            crecimiento más predecible.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy/85">
            Además, tendrás acceso prioritario a nuestros espacios en vivo y a nuevos recursos antes
            que el resto.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-sm text-navy/70">
            Exclusiva para Médicos Veterinarios dueños, socios y gerentes de clínicas veterinarias.
            Si eres estudiante o auxiliar, no dejes pasar esta oportunidad.
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=573173936755&text=Hola%2C%20quiero%20unirme%20a%20la%20comunidad"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-lg bg-terracotaDeep px-8 py-4 font-sora text-lg font-bold text-white transition-colors hover:bg-[#7d3f18]"
          >
            Unirme a la comunidad de WhatsApp
          </a>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-navy/60">
            Gratis · Contenido práctico · Acceso prioritario a espacios en vivo
          </p>
        </div>
      </div>
    </section>
  );
}
