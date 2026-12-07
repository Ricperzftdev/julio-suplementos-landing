import { Footer } from "./components/footer/footer.component";
import { Faq } from "./components/faq/faq.component";
import { Hero } from "./components/hero/hero.component";
import { NavBar } from "./components/navbar/navbar.component";
import { Process } from "./components/process/process.component";
import { Products } from "./components/products/products.component";
import { Testimonials } from "./components/testimonials/testimonials.component";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="pt-17">
        <Hero />
        <Products />
        <Process />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
