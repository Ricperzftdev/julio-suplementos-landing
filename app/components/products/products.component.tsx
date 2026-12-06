import Image from "next/image";
import { Button, whatsappHref } from "../common/button.component";
import { Heading } from "../common/heading.component";
import { ScrollReveal } from "../common/scroll-reveal.component";
import { containerClass } from "../common/site-container";

const products = [
  {
    name: "Proteína whey",
    detail: "Chocolate · 900 g",
    image: "/images/proteina-whey-julio.webp",
    alt: "Envase negro de proteína whey sabor chocolate Julio Suplementos",
  },
  {
    name: "Creatina monohidratada",
    detail: "Sin sabor · 300 g",
    image: "/images/creatina-monohidratada-julio.webp",
    alt: "Envase negro de creatina monohidratada Julio Suplementos",
  },
  {
    name: "Shaker Julio",
    detail: "600 ml",
    image: "/images/shaker-julio.webp",
    alt: "Shaker negro Julio Suplementos con tapa verde",
  },
];

export function Products() {
  return (
    <section id="productos" className="scroll-mt-17 bg-[#f7f7f5] pt-6.75 pb-7.5 max-[640px]:pt-7 max-[640px]:pb-8.5">
      <ScrollReveal className={containerClass}>
        <Heading>Productos destacados</Heading>
        <div className="grid grid-cols-3 gap-4.5 max-[900px]:gap-3 max-[640px]:grid-cols-1 max-[640px]:gap-4.5">
          {products.map((product) => (
            <article className="overflow-hidden rounded-xl border border-[#dededb] bg-[#f7f7f5]" key={product.name}>
              <div className="relative aspect-[1.29] w-full overflow-hidden rounded-[10px_10px_5px_5px] bg-[#e5e5e5] max-[640px]:aspect-[1.35]">
                <Image className="object-cover" src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
              </div>
              <div className="px-4.25 pt-2.25 pb-5 max-[900px]:px-3 max-[640px]:px-4 max-[640px]:pt-3 max-[640px]:pb-4.5">
                <h3 className="mb-0.5 text-[clamp(18px,2.2vw,23px)] leading-[1.2] font-[750] tracking-[-0.045em] max-[900px]:text-[18px] max-[640px]:text-[23px]">{product.name}</h3>
                <p className="mb-3.5 text-[16px] leading-[1.3] text-[#333]">{product.detail}</p>
                <Button className="w-full max-[900px]:text-[14px] max-[640px]:text-[16px]" href={whatsappHref(`Hola, quiero consultar por ${product.name}.`)} variant="outline" external>
                  Consultar por WhatsApp
                </Button>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
