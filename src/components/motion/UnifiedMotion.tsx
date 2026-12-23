"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function UnifiedMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const active = new Map<Element, Animation>();

    function cancelAll() {
      active.forEach(animation => animation.cancel());
      active.clear();
    }

    function play(
      element: Element,
      frames: Keyframe[],
      duration = 650,
      delay = 0
    ) {
      if (reduced.matches || !element.isConnected) return;

      active.get(element)?.cancel();

      const animation = element.animate(frames, {
        duration,
        delay,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards"
      });

      active.set(element, animation);

      function cleanup() {
        if (active.get(element) === animation) {
          active.delete(element);
        }
      }

      animation.onfinish = cleanup;
      animation.oncancel = cleanup;
    }

    const reveal = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          reveal.unobserve(entry.target);

          play(entry.target, [
            { translate: "0 16px" },
            { translate: "0 0" }
          ]);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -10px 0px"
      }
    );

    const frame = requestAnimationFrame(() => {
      if (pathname !== "/") return;

      const selectors = [
        "#ingredients h2",
        "#ingredients li",
        "#food-science h2",
        "#food-science article",
        "#kitchen h2",
        "#our-story h2",
        "#our-story figure",
        "#our-story li",
        "#shop h2",
        "#shop article",
        "#product-experience h2",
        "#quick-shop h2"
      ];

      document.querySelectorAll(
        selectors.join(",")
      ).forEach(element => reveal.observe(element));
    });

    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const button = event.target.closest("button");

      if (!button || button.disabled) return;

      if (button.hasAttribute("aria-pressed")) {
        play(button, [
          { scale: ".98" },
          { scale: "1.015" },
          { scale: "1" }
        ], 300);
      }
    }

    const observer = new MutationObserver(records => {
      const targets = new Set<Element>();

      for (const record of records) {
        const element =
          record.target instanceof Element
            ? record.target
            : record.target.parentElement;

        if (!element) continue;

        if (
          element instanceof HTMLImageElement &&
          element.closest("#kitchen, #product-experience")
        ) {
          targets.add(element);
        }

        const status = element.closest(
          '[data-cart-count], ' +
          '[data-commerce-success], ' +
          '#quick-shop [role="status"], ' +
          '#order [role="status"]'
        );

        if (status) targets.add(status);
      }

      targets.forEach(element => {
        play(element, [
          { scale: ".985" },
          { scale: "1" }
        ], 350);
      });
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["src"]
    });

    function handlePreference() {
      if (reduced.matches) cancelAll();
    }

    document.addEventListener("click", handleClick);

    reduced.addEventListener(
      "change", handlePreference
    );

    return () => {
      reveal.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAll();

      document.removeEventListener(
        "click", handleClick
      );

      reduced.removeEventListener(
        "change", handlePreference
      );
    };
  }, [pathname]);

  return null;
}