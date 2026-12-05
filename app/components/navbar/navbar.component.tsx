import Image from "next/image";
import { Button, whatsappHref } from "../common/button.component";
import { containerClass } from "../common/site-container";

const links = [
  { label: "Productos", id: "productos" },
  { label: "Cómo comprar", id: "como-comprar" },
  { label: "Preguntas", id: "preguntas" },
];

export function NavBar() {
  return (
    <header className="h-17 bg-[#171917] text-white max-[640px]:h-auto">
      <div className={`${containerClass} flex h-full items-center justify-between max-[640px]:min-h-19 max-[640px]:flex-wrap max-[640px]:gap-2 max-[640px]:pt-3 max-[640px]:pb-2.5`}>
        <a className="flex shrink-0 items-center" href="#inicio" aria-label="Julio Suplementos, ir al inicio">
          <Image src="/images/logo-julio.png" alt="Julio Suplementos" width={116} height={48} priority className="h-auto w-29 max-[640px]:w-26.25" />
        </a>
        <nav className="ml-auto mr-[clamp(34px,7vw,73px)] flex items-center gap-[clamp(30px,6.4vw,68px)] max-[900px]:mr-6 max-[900px]:gap-5.5 max-[640px]:order-3 max-[640px]:mt-1.75 max-[640px]:mr-0 max-[640px]:w-full max-[640px]:justify-between max-[640px]:gap-2.5" aria-label="Navegación principal">
          {links.map(({ label, id }) => <a className="whitespace-nowrap text-[16px] font-[650] hover:text-lime max-[640px]:text-[13px]" key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <Button href={whatsappHref("Hola, quiero consultar sobre los productos de Julio Suplementos.")} external className="min-h-9.5! min-w-29 rounded-[9px] px-4.5 py-2 max-[640px]:ml-auto max-[640px]:min-w-0 max-[640px]:text-[14px]">WhatsApp</Button>
      </div>
    </header>
  );
}
