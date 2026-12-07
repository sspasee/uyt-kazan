"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.remove("await-reveal");
          target.classList.add("did-reveal");
          observer.unobserve(target);
        }
      });
    }, { threshold: .12 });
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight * .95) {
        element.classList.add("await-reveal");
        observer.observe(element);
      }
    });
    const hero = document.querySelector<HTMLElement>("[data-parallax]");
    let frame = 0;
    const render = () => {
      frame = 0;
      if (hero && !media.matches && window.scrollY < window.innerHeight) {
        hero.style.setProperty("--offset", `${Math.min(window.scrollY * .065, 36)}px`);
      }
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(render); };
    if (hero) window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("await-reveal"));
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
