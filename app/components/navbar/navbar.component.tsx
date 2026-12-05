import Image from "next/image";
import { Button, whatsappHref } from "../common/button.component";

const links = [
  { label: "Productos", id: "productos" },
  { label: "Cómo comprar", id: "como-comprar" },
  { label: "Preguntas", id: "preguntas" },
];

export function NavBar() {
  return (
    <header className="site-header">
      <div className="container-site nav-inner">
        <a className="brand" href="#inicio" aria-label="Julio Suplementos, ir al inicio">
          <Image src="/images/logo-julio.png" alt="Julio Suplementos" width={116} height={48} priority />
        </a>
        <nav className="primary-nav" aria-label="Navegación principal">
          {links.map(({ label, id }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <Button href={whatsappHref("Hola, quiero consultar sobre los productos de Julio Suplementos.")} external className="nav-contact">WhatsApp</Button>
      </div>
    </header>
  );
}
