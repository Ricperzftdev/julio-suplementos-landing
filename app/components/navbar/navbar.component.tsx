"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button, whatsappHref } from "../common/button.component";
import { SectionLink } from "../common/section-link.component";
import { containerClass } from "../common/site-container";

const links = [
  { label: "Productos", id: "productos" },
  { label: "Cómo comprar", id: "como-comprar" },
  { label: "Preguntas", id: "preguntas" },
];

export function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 641px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-17 bg-[#171917] text-white shadow-sm">
      <div className={`${containerClass} flex h-full items-center justify-between`}>
        <SectionLink className="flex shrink-0 items-center" id="inicio" aria-label="Julio Suplementos, ir al inicio" onNavigate={() => setMenuOpen(false)}>
          <Image src="/images/logo-julio.png" alt="Julio Suplementos" width={116} height={48} priority className="h-auto w-29 max-[640px]:w-26.25" />
        </SectionLink>
        <nav className="ml-auto mr-[clamp(34px,7vw,73px)] flex items-center gap-[clamp(30px,6.4vw,68px)] max-[900px]:mr-6 max-[900px]:gap-5.5 max-[640px]:hidden" aria-label="Navegación principal">
          {links.map(({ label, id }) => <SectionLink className="whitespace-nowrap text-[16px] font-[650] hover:text-lime" key={id} id={id}>{label}</SectionLink>)}
        </nav>
        <Button href={whatsappHref("Hola, quiero consultar sobre los productos de Julio Suplementos.")} external className="min-h-9.5! min-w-29 rounded-[9px] px-4.5 py-2 max-[640px]:hidden">WhatsApp</Button>
        <button
          type="button"
          className="ml-auto hidden h-11 w-11 items-center justify-center rounded-[9px] border border-white/35 text-white transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime max-[640px]:flex"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Cerrar menú"
          className="fixed inset-x-0 top-17 bottom-0 z-0 bg-black/60 min-[641px]:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <nav
        id="mobile-menu"
        aria-label="Navegación móvil"
        className={`absolute inset-x-0 top-full z-10 border-t border-white/15 bg-[#171917] shadow-2xl min-[641px]:hidden ${menuOpen ? "block" : "hidden"}`}
      >
        <div className={`${containerClass} flex flex-col py-4`}>
          {links.map(({ label, id }) => (
            <SectionLink
              key={id}
              id={id}
              className="border-b border-white/15 py-3.5 text-[17px] font-semibold hover:text-lime"
              onNavigate={() => setMenuOpen(false)}
            >
              {label}
            </SectionLink>
          ))}
          <Button
            href={whatsappHref("Hola, quiero consultar sobre los productos de Julio Suplementos.")}
            external
            className="mt-5 w-full"
            onClick={() => setMenuOpen(false)}
          >
            WhatsApp
          </Button>
        </div>
      </nav>
    </header>
  );
}
