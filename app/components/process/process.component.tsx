import { Heading } from "../common/heading.component";
import { ScrollReveal } from "../common/scroll-reveal.component";
import { containerClass } from "../common/site-container";

const steps = [
  { title: "Elige tu producto", description: "Explora el catálogo." },
  { title: "Confirma tu pedido", description: "Escríbenos por WhatsApp." },
  { title: "Coordina la entrega", description: "Acordamos el envío o retiro." },
];

export function Process() {
  return (
    <section id="como-comprar" className="scroll-mt-17 bg-lime pt-4.75 pb-7 max-[640px]:pt-6.75 max-[640px]:pb-7.5">
      <ScrollReveal className={containerClass}>
        <Heading className="mb-4!">Cómo comprar</Heading>
        <ol className="m-0 grid list-none grid-cols-3 gap-0 p-0 max-[640px]:grid-cols-1 max-[640px]:gap-4.25">
          {steps.map((step, index) => (
            <li
              className={`${index === 0 ? "pl-3 max-[900px]:pl-0" : "border-l-[1.5px] border-[#111] pl-10.5 max-[900px]:pl-5"} pr-2 max-[900px]:pr-3 max-[640px]:border-l-2 max-[640px]:pl-3.75 max-[640px]:pr-0`}
              key={step.title}
            >
              <h3 className="mb-0.75 font-display text-[clamp(24px,2.75vw,30px)] leading-none font-black tracking-[-0.012em] uppercase max-[640px]:text-[30px]">{step.title}</h3>
              <p className="text-[clamp(16px,1.85vw,19px)] leading-[1.3] max-[640px]:text-[17px]">{step.description}</p>
            </li>
          ))}
        </ol>
      </ScrollReveal>
    </section>
  );
}
