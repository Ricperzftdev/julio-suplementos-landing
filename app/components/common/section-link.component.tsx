"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type SectionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & {
  id: string;
  onNavigate?: () => void;
};

export function SectionLink({ id, onNavigate, ...props }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    section.scrollIntoView();
    onNavigate?.();
  };

  return <a {...props} href={`#${id}`} onClick={handleClick} />;
}
