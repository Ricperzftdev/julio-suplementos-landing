import { Button, whatsappHref } from "../common/button.component";
import { Heading } from "../common/heading.component";

const questions = [
  {
    question: "¿Cómo hago un pedido?",
    answer: "Elige el producto que te interesa y escríbenos por WhatsApp. Confirmaremos contigo la disponibilidad y los detalles de tu pedido.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Escríbenos por WhatsApp para conocer los métodos de pago disponibles al momento de tu compra.",
  },
  {
    question: "¿Hacen envíos?",
    answer: "Sí. Coordinamos contigo las opciones de envío o retiro al confirmar tu pedido.",
  },
];

export function Faq() {
  return (
    <section id="preguntas" className="faq-section section-anchor">
      <div className="container-site">
        <Heading>Preguntas frecuentes</Heading>
        <div className="faq-list">
          {questions.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{question}<span className="faq-icon" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="contact-banner">
          <h2>¿Listo para pedir?</h2>
          <Button href={whatsappHref("Hola, quiero hacer un pedido en Julio Suplementos.")} external>Escribir por WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}
