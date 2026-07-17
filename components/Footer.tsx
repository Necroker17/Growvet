import { LogoMinimal } from "./LogoMark";
import { WHATSAPP_URL } from "@/lib/links";

export default function Footer() {
  return (
    <footer className="bg-navy py-16 text-paper">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <div>
            <div className="flex items-center gap-3">
              <LogoMinimal className="h-9 w-9" onDark label="GrowVet — versión mínima del isotipo" />
              <span className="font-sora text-xl font-extrabold tracking-wide">GROWVET</span>
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/70">
              Ingeniería Comercial Veterinaria
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-paper/60">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://instagram.com/growvet"
                  className="transition-colors hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Instagram @growvet
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/medvetpractica"
                  className="transition-colors hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  @medvetpractica
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  className="transition-colors hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-paper/15 pt-6 text-xs text-paper/60">
          © 2026 GrowVet — Cali, Colombia
        </p>
      </div>
    </footer>
  );
}
