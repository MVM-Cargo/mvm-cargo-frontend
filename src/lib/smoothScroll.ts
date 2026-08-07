import type { MouseEvent } from "react";

const EASE_OUT_CUBIC = (t: number) => 1 - (1 - t) ** 3;

export function smoothScrollToId(id: string, duration = 900) {
  if (typeof window === "undefined") return;

  const target = document.getElementById(id);
  if (!target) return;

  const startY = window.scrollY;
  const endY = target.getBoundingClientRect().top + window.scrollY;
  const distance = endY - startY;

  if (Math.abs(distance) < 2) {
    target.dispatchEvent(new CustomEvent("mvm:highlight"));
    return;
  }

  let startTime: number | null = null;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * EASE_OUT_CUBIC(progress));

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      target.dispatchEvent(new CustomEvent("mvm:highlight"));
    }
  };

  requestAnimationFrame(step);
}

export function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute("href");
  if (!href?.startsWith("#") || href.length < 2) return;

  event.preventDefault();
  smoothScrollToId(href.slice(1));
}

/** Prefix app routes with the active locale; leave hashes and absolute URLs untouched. */
export function withLocaleHref(href: string, locale: string) {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }

  if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href;
  if (href.startsWith("/")) return `/${locale}${href}`;
  return `/${locale}/${href}`;
}

/** Open external URLs in a new tab safely. */
export function externalLinkProps(href: string) {
  if (!href.startsWith("http://") && !href.startsWith("https://")) {
    return {};
  }

  return { target: "_blank" as const, rel: "noopener noreferrer" };
}
