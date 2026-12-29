"use client";

import { useEffect } from "react";

/*
 * Masked line reveals for headings marked data-reveal: each line rises out of
 * its own mask, 1s, expo ease. Transform only.
 *
 * Rules that keep it honest:
 *   - Headings already on screen at load are left alone, so nothing here can
 *     delay LCP. The hero headline is never marked.
 *   - No JS or reduced motion: the headings are just there.
 *   - Lines are measured when they enter, then the plain text is put back, so
 *     resizing and copying work as normal.
 *   - Only for headings whose content is a single string.
 */
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function splitLines(el: HTMLElement, text: string): string[] {
  const node = el.firstChild;
  if (!node) return [text];
  const range = document.createRange();
  const lines: string[] = [];
  let top: number | null = null;
  for (const m of text.matchAll(/\S+/g)) {
    range.setStart(node, m.index);
    range.setEnd(node, m.index + m[0].length);
    const y = range.getBoundingClientRect().top;
    if (top === null || Math.abs(y - top) > 4) {
      lines.push(m[0]);
      top = y;
    } else {
      lines[lines.length - 1] += ` ${m[0]}`;
    }
  }
  return lines;
}

function reveal(el: HTMLElement) {
  const text = el.textContent ?? "";
  const inner = splitLines(el, text).map((line) => {
    const mask = document.createElement("span");
    mask.className = "reveal-mask";
    const span = document.createElement("span");
    span.textContent = `${line} `;
    mask.append(span);
    return { mask, span };
  });
  el.replaceChildren(...inner.map((l) => l.mask));
  el.classList.remove("reveal-wait");

  const runs = inner.map(({ span }, i) =>
    span.animate([{ transform: "translateY(110%)" }, { transform: "none" }], {
      duration: 1000,
      delay: i * 90,
      easing: EASE,
      fill: "backwards",
    }).finished,
  );
  Promise.allSettled(runs).then(() => el.replaceChildren(text));
}

export default function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          reveal(e.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const waiting: HTMLElement[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add("reveal-wait");
      waiting.push(el);
      io.observe(el);
    }
    return () => {
      io.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, []);
  return null;
}
