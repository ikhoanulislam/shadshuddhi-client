"use client";
import { useEffect } from "react";

export default function MotionEngine() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main section:not(:first-child) h2"));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!preference.matches) entry.target.classList.add("ss-heading-enter");
      }
    }, { threshold: 0.15 });
    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      targets.forEach(target => target.classList.remove("ss-heading-enter"));
    };
  }, []);
  return null;
}
