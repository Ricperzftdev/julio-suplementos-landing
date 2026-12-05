import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const barlowCondensed = localFont({
  src: "./fonts/barlow-condensed-900-latin.woff2",
  variable: "--font-barlow-condensed",
  weight: "900",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Julio Suplementos | Proteína, creatina y accesorios",
  description: "Suplementos para tu rutina. Conoce nuestra proteína whey, creatina monohidratada y accesorios; consulta tu pedido por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${barlowCondensed.variable} ${inter.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-[#111]">{children}</body>
    </html>
  );
}
