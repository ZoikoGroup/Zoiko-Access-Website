"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

interface SmoothHashLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/**
 * Anchor link that reliably scrolls to same-page `#id` targets on every click,
 * even when the target hash is already present in `window.location.hash`.
 */
export default function SmoothHashLink({
  href,
  onClick,
  children,
  ...rest
}: SmoothHashLinkProps) {
  const hashIndex = href.indexOf("#");
  const targetId = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !targetId) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, "", `#${targetId}`);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
