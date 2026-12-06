import Image from "next/image";
import { Button } from "../common/button.component";
import { containerClass } from "../common/site-container";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate h-[clamp(350px,34.57vw,470px)] scroll-mt-17 overflow-hidden bg-[#0b0d0a] text-white max-[640px]:h-138.75"
    >
      <Image
        src="/images/hero-julio.webp"
        alt="Proteína whey y creatina Julio Suplementos sobre una base de piedra"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center max-[640px]:object-[65%_center]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,rgba(5,7,5,0.95)_0%,rgba(5,7,5,0.92)_27%,rgba(5,7,5,0.36)_60%,rgba(5,7,5,0)_100%)] max-[640px]:block"
      />
      <div
        className={`${containerClass} flex h-full flex-col items-start justify-center pb-0.75 max-[640px]:justify-start max-[640px]:pt-12 mt-20 sm:mt-0`}
      >
        <h1 className="mb-1.5 font-display text-[clamp(64px,8.4vw,112px)] leading-[0.82] font-black tracking-tight uppercase max-[900px]:text-[clamp(60px,8vw,76px)] max-[640px]:text-[clamp(40px,10.7vw,58px)] max-[640px]:leading-[0.84]">
          Suplementos
          <br />
          para tu rutina
        </h1>
        <p className="mb-5.75 text-[clamp(17px,2.1vw,23px)] leading-[1.35] max-[640px]:mt-2.5 max-[640px]:mb-5 max-[640px]:max-w-85 max-[640px]:text-[17px]">
          Proteína, creatina y accesorios en un solo lugar.
        </p>
        <Button
          href="#productos"
          className="min-h-12! min-w-55 text-[21px] max-[640px]:min-h-11.5! max-[640px]:min-w-47.5 max-[640px]:text-[18px]"
        >
          Ver productos
        </Button>
      </div>
    </section>
  );
}
