import { Button, whatsappHref } from "../common/button.component";
import { Heading } from "../common/heading.component";
import { ScrollReveal } from "../common/scroll-reveal.component";
import { containerClass } from "../common/site-container";

const questions = [
  {
    question: "¿Cómo hago un pedido?",
    answer:
      "Elige el producto que te interesa y escríbenos por WhatsApp. Confirmaremos contigo la disponibilidad y los detalles de tu pedido.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Escríbenos por WhatsApp para conocer los métodos de pago disponibles al momento de tu compra.",
  },
  {
    question: "¿Hacen envíos?",
    answer:
      "Sí. Coordinamos contigo las opciones de envío o retiro al confirmar tu pedido.",
  },
];

export function Faq() {
  return (
    <section
      id="preguntas"
      className="scroll-mt-17 bg-[#f7f7f5] pt-5.5 pb-4.5 max-[640px]:pt-7 max-[640px]:pb-6"
    >
      <ScrollReveal className={containerClass}>
        <Heading className="mb-4.5!">Preguntas frecuentes</Heading>
        <div className="grid gap-2.5">
          {questions.map(({ question, answer }) => (
            <details
              className="group overflow-hidden rounded-[10px] border border-[#a7a9aa]"
              key={question}
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-1.25 pl-6 text-[clamp(18px,2.05vw,22px)] font-[750] tracking-[-0.045em] [&::-webkit-details-marker]:hidden max-[640px]:min-h-12.5 max-[640px]:px-3.75 max-[640px]:text-[17px]">
                {question}
                <span
                  className="relative h-4.5 w-4.5 shrink-0"
                  aria-hidden="true"
                >
                  <span className="absolute top-1/2 left-1/2 h-[2.5px] w-4 -translate-x-1/2 -translate-y-1/2 bg-[#111]" />
                  <span className="absolute top-1/2 left-1/2 h-4 w-[2.5px] -translate-x-1/2 -translate-y-1/2 bg-[#111] transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="max-w-[80ch] px-6 pb-3.75 text-[16px] leading-normal text-[#343434] max-[640px]:px-3.75 max-[640px]:text-[15px]">
                {answer}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-6.5 flex min-h-20.75 items-center justify-between gap-6 rounded-xl bg-[#171917] py-3.25 pr-17.5 pl-19 text-white max-[900px]:px-7.5 max-[640px]:mt-6.25 max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-4.25 max-[640px]:px-5 max-[640px]:py-6">
          <h2 className="font-display text-[clamp(39px,4.7vw,52px)] leading-[0.95] font-black whitespace-nowrap uppercase max-[640px]:text-[43px] max-[640px]:whitespace-normal">
            ¿Listo para pedir?
          </h2>
          <Button
            href={whatsappHref(
              "Hola, quiero hacer un pedido en Julio Suplementos.",
            )}
            external
            className="min-h-11.75! text-[20px] max-[640px]:w-full max-[640px]:min-w-0 max-[640px]:text-[17px]"
          >
            Escribir por WhatsApp
          </Button>
        </div>
      </ScrollReveal>
    </section>
  );
}
