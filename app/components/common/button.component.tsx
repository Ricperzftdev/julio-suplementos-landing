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
  onClick,
}: {
  children: ReactNode;
  href: string;
  variant?: "lime" | "outline";
  external?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const baseClass =
    "inline-flex items-center justify-center rounded-[10px] text-center text-[16px] leading-[1.15] font-[750] transition-[background-color,transform] duration-200 hover:-translate-y-[2px] motion-reduce:transition-none";
  const variantClass =
    variant === "lime"
      ? "min-h-[42px] bg-lime px-[22px] py-[10px] text-[#0a0b08] hover:bg-lime-hover"
      : "min-h-[36px] border-[1.5px] border-[#111] px-[10px] py-[6px] hover:bg-[#111] hover:text-white";

  return (
    <a
      className={`${baseClass} ${variantClass} ${className}`.trim()}
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
