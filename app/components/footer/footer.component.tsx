import Image from "next/image";
import { whatsappHref } from "../common/button.component";
import { containerClass } from "../common/site-container";

export function Footer() {
  return (
    <footer className="min-h-21.25 bg-[#171917] text-white">
      <div className={`${containerClass} flex min-h-21.25 items-center justify-between max-[640px]:gap-5`}>
        <a className="flex shrink-0 items-center hover:text-lime" href="#inicio" aria-label="Julio Suplementos, volver al inicio">
          <Image src="/images/logo-julio.png" alt="Julio Suplementos" width={116} height={48} className="h-auto w-29 max-[640px]:w-22.5" />
        </a>
        <nav className="flex items-center gap-18 pr-2.5 text-[17px] max-[640px]:gap-4.5 max-[640px]:pr-0 max-[640px]:text-[14px]" aria-label="Enlaces del pie de página">
          <a className="hover:text-lime" href="#productos">Productos</a>
          <a className="hover:text-lime" href={whatsappHref("Hola, quiero contactar a Julio Suplementos.")} target="_blank" rel="noopener noreferrer">Contacto</a>
        </nav>
      </div>
    </footer>
  );
}
