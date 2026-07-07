"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";
import ScrollTilt from "./ScrollTilt";

const LINKS = [
  { href: "#manifiesto", label: "Manifiesto" },
  { href: "#metodo", label: "El Método" },
  { href: "#quien", label: "Quién está detrás" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-paper/80 backdrop-blur-md border-b border-navy/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="GrowVet — inicio">
          {/* El isotipo responde al scroll también en la barra: se inclina y se asienta */}
          <ScrollTilt maxTilt={10}>
            <LogoMark state="orbital" className="h-8 w-8" label="Isotipo GrowVet" />
          </ScrollTilt>
          <span className="font-sora text-lg font-extrabold leading-none">
            <span className="text-navy">GROW</span>
            <span className="text-sageDeep">VET</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy/80 transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#comunidad"
          className="rounded-lg bg-terracotaDeep px-4 py-2.5 font-sora text-sm font-bold text-white transition-colors hover:bg-[#7d3f18]"
        >
          Únete a la comunidad
        </a>
      </nav>
    </header>
  );
}
