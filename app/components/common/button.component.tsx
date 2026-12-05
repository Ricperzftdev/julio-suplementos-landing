import type { ReactNode } from "react";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

export function whatsappHref(message: string) {
  const base = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "https://api.whatsapp.com/send";

  return `${base}?text=${encodeURIComponent(message)}`;
}

export function Button({
  children,
  href,
  variant = "lime",
  external = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: "lime" | "outline";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`button button--${variant} ${className}`.trim()}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
