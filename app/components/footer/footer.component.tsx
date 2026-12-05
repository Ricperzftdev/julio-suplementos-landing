import Image from "next/image";
import { whatsappHref } from "../common/button.component";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-site footer-inner">
        <a href="#inicio" aria-label="Julio Suplementos, volver al inicio">
          <Image src="/images/logo-julio.png" alt="Julio Suplementos" width={116} height={48} />
        </a>
        <nav aria-label="Enlaces del pie de página">
          <a href="#productos">Productos</a>
          <a href={whatsappHref("Hola, quiero contactar a Julio Suplementos.")} target="_blank" rel="noopener noreferrer">Contacto</a>
        </nav>
      </div>
    </footer>
  );
}
