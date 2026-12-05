import Image from "next/image";
import { Button, whatsappHref } from "../common/button.component";
import { Heading } from "../common/heading.component";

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
    <section id="productos" className="products-section section-anchor">
      <div className="container-site">
        <Heading>Productos destacados</Heading>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.detail}</p>
                <Button href={whatsappHref(`Hola, quiero consultar por ${product.name}.`)} variant="outline" external>
                  Consultar por WhatsApp
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
