import Image from "next/image";
import { Button } from "../common/button.component";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <Image
        src="/images/hero-julio.webp"
        alt="Proteína whey y creatina Julio Suplementos sobre una base de piedra"
        fill
        sizes="100vw"
        className="hero-image"
      />
      <div className="container-site hero-content">
        <h1>Suplementos<br />para tu rutina</h1>
        <p>Proteína, creatina y accesorios en un solo lugar.</p>
        <Button href="#productos" className="hero-button">Ver productos</Button>
      </div>
    </section>
  );
}
