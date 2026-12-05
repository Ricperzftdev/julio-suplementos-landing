import type { ReactNode } from "react";

export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`mb-4.75 font-display text-[clamp(39px,5.1vw,58px)] leading-[0.98] font-black tracking-[-0.012em] uppercase max-[640px]:text-[clamp(39px,10vw,52px)] ${className}`.trim()}>
      {children}
    </h2>
  );
}
