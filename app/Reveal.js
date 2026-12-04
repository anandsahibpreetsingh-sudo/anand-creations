"use client";

import { useEffect } from "react";

// Fades sections and cards up as they scroll into view.
// The matching CSS lives at the end of globals.css ("royal" block).
const TARGETS = [
  ".section .eyebrow",
  ".section h2",
  ".section .cat-head .muted",
  ".coll",
  ".card",
  ".caps > div",
  ".process li",
  ".award-grid figure",
  ".expo-grid img",
  ".founder",
  ".heritage-grid p",
  ".craft-copy > *",
  ".craft-images img",
  ".creds-grid > div",
  ".form",
  ".inquire-grid > div > p",
].join(",");

export default function Reveal() {
  useEffect(() => {
    window.__rv = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            el.classList.add("in");
            io.unobserve(el);
            setTimeout(() => el.style.setProperty("--d", "0ms"), 1500);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const tag = () => {
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (el.dataset.rv) return;
        el.dataset.rv = "1";
        if (reduce) {
          el.classList.add("in");
          return;
        }
        const i = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
        el.style.setProperty("--d", `${(Math.max(i, 0) % 6) * 90}ms`);
        io.observe(el);
      });
    };

    tag();
    const mo = new MutationObserver(tag);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
