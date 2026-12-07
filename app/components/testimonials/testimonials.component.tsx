import { Heading } from "../common/heading.component";
import { ScrollReveal } from "../common/scroll-reveal.component";
import { containerClass } from "../common/site-container";

const testimonials = [
  {
    id: "mariana-g",
    quote: "Pregunté por WhatsApp y me aclararon las dudas antes de hacer el pedido.",
    name: "Mariana G.",
    detail: "Testimonio de ejemplo",
  },
  {
    id: "carlos-m",
    quote: "Pedí la proteína de chocolate y el shaker. Fue fácil coordinar el retiro.",
    name: "Carlos M.",
    detail: "Testimonio de ejemplo",
  },
  {
    id: "andrea-r",
    quote: "Me confirmaron la disponibilidad y el costo del envío antes de pagar.",
    name: "Andrea R.",
    detail: "Testimonio de ejemplo",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-17 bg-[#f7f7f5] pt-6.75 pb-7.5 max-[640px]:pt-7 max-[640px]:pb-8.5"
    >
      <ScrollReveal className={containerClass}>
        <Heading>
          <span id="testimonials-heading">Lo que dicen nuestros clientes</span>
        </Heading>
        <div className="grid grid-cols-3 gap-4.5 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
          {testimonials.map(({ id, quote, name, detail }) => (
            <figure
              key={id}
              className="flex min-h-61 min-w-0 flex-col rounded-xl border border-[#cbd0c7] px-5.5 pt-5.5 pb-6 max-[640px]:min-h-0"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-12 items-center justify-center rounded-[10px] bg-[#191a19] font-serif text-[46px] leading-none font-bold text-lime"
              >
                <span className="translate-y-[0.18em]">“</span>
              </span>
              <blockquote className="mt-4 text-[clamp(18px,1.7vw,22px)] leading-[1.3] tracking-[-0.035em] max-[640px]:text-[19px]">
                {quote}
              </blockquote>
              <figcaption className="mt-auto pt-6">
                <span className="block text-[22px] leading-[1.2] font-bold tracking-[-0.045em]">
                  {name}
                </span>
                <span className="mt-0.5 block text-[16px] leading-[1.3] text-[#707177]">
                  {detail}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
