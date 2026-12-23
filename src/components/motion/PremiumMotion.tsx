"use client";

import { useEffect } from "react";

export default function PremiumMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (preference.matches) return;

    const selectors = [
      "#ingredients h2",
      "#ingredients article",
      "#product-experience h2",
      "#product-experience figure",
      "#promise h2",
      "#kitchen h2",
      "#our-story figure",
      "#our-story h2",
      "#lifestyle h2",
      "#lifestyle article",
      "#shop h2",
      "#order h2",
      "#faq h2"
    ];

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        selectors.join(",")
      )
    );

    const animations = new Set<Animation>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;

          if (!preference.matches && element.animate) {
            const animation = element.animate(
              [
                {
                  opacity: 0.65,
                  transform: "translateY(16px)"
                },
                {
                  opacity: 1,
                  transform: "translateY(0)"
                }
              ],
              {
                duration: 520,
                delay: Math.min(index * 45, 180),
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: "none"
              }
            );

            animations.add(animation);

            animation.onfinish = () => {
              animations.delete(animation);
            };
          }

          observer.unobserve(element);
        });
      },
      {
        threshold: 0.08
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    const handlePreference = () => {
      if (preference.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };

    preference.addEventListener("change", handlePreference);

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener(
        "change",
        handlePreference
      );
    };
  }, []);

  return null;
}