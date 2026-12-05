import { Heading } from "../common/heading.component";

const steps = [
  { title: "Elige tu producto", description: "Explora el catálogo." },
  { title: "Confirma tu pedido", description: "Escríbenos por WhatsApp." },
  { title: "Coordina la entrega", description: "Acordamos el envío o retiro." },
];

export function Process() {
  return (
    <section id="como-comprar" className="process-section section-anchor">
      <div className="container-site">
        <Heading>Cómo comprar</Heading>
        <ol className="process-grid">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
