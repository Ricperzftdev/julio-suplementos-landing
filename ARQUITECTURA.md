# Arquitectura de la página principal

`app/page.tsx` solo compone la página: `NavBar`, las secciones dentro de `<main>` y `Footer`. El orden actual es `Hero → Services → Process → Portfolio → Testimonial → Contact`. `app/layout.tsx` define la fuente, los metadatos y la estructura HTML; `app/globals.css` reúne los colores, estilos y la clase `container-site`.

## Componentes y contenido

- Cada sección vive en `app/components/<nombre>/<nombre>.component.tsx` y exporta un componente con nombre. Mantén allí su marcado y su contenido; `page.tsx` solo lo importa y lo coloca.
- Para tarjetas o pasos repetidos, usa un arreglo de objetos al inicio del archivo y renderízalo con `.map()`. Ejemplos: `services` en `Services`, `projects` en `Portfolio` y `steps` en `Process`. Para añadir un proyecto, agrega un objeto a `projects` con `image`, `name`, `description` y `link`; no dupliques el JSX de la tarjeta.
- Reutiliza `app/components/common/`: `Heading` para títulos de sección, `Reveal` para la entrada animada, `Button` para enlaces de acción e `Icon` para los iconos disponibles. Usa los colores y clases de `globals.css` para conservar el diseño.
- Las imágenes van en `public/images/` y se referencian como `/images/archivo.jpg` mediante `next/image`, con texto `alt` descriptivo.
- Mantén la interacción en componentes con `"use client"`, como `ContactForm`, `TestimonialCarousel` y `NavBar`. Las secciones que solo presentan contenido siguen el patrón sin esa directiva.

## Añadir una sección nueva

1. Crea `app/components/faq/faq.component.tsx` siguiendo la estructura de otra sección. Si tendrá enlace en la navegación, añade un `id` único y `scroll-mt-20`.
2. Importa `Faq` en `app/page.tsx` e inserta `<Faq />` en el lugar deseado dentro de `<main>`.
3. Si debe aparecer en el menú, agrega `{ label: "FAQ", id: "faq" }` al arreglo `links` de `app/components/navbar/navbar.component.tsx`. Usa `href="#faq"` en los botones que apunten a ella.

Ejemplo mínimo del patrón de sección:

```tsx
export const Faq = () => (
  <section id="faq" className="container-site scroll-mt-20 py-8 md:py-10">
    <Reveal><Heading eyebrow="FAQ" title="Preguntas frecuentes" /></Reveal>
    {/* Contenido de la sección */}
  </section>
);
```

Importa `Heading` y `Reveal` desde `../common/`. Antes de modificar código Next.js, consulta la guía pertinente en `node_modules/next/dist/docs/`, como indica `AGENTS.md`.
