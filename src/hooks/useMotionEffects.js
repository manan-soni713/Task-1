import { useEffect } from "react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function useMotionEffects(rootRef, pathname) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let observer;

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      root.classList.add("motion-ready");
      observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.dataset.revealed = "true";
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );

      root.querySelectorAll("[data-reveal]").forEach((element) => {
        if (element.matches(".feature-card")) {
          const siblings = Array.from(element.parentElement.children);
          element.style.setProperty(
            "--reveal-order",
            String(siblings.indexOf(element) % 4),
          );
        }
        observer.observe(element);
      });
    } else {
      root.classList.remove("motion-ready");
    }

    let activeCard = null;
    let activeButton = null;
    let activeHero = null;
    let pendingPointer = null;
    let frameId = 0;

    const resetCard = (card) => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--glow-x");
      card.style.removeProperty("--glow-y");
      card.removeAttribute("data-pointer-active");
    };

    const resetButton = (button) => {
      button.style.removeProperty("--magnetic-x");
      button.style.removeProperty("--magnetic-y");
    };

    const resetHero = (hero) => {
      hero.style.removeProperty("--pointer-x");
      hero.style.removeProperty("--pointer-y");
    };

    const updatePointerEffects = () => {
      frameId = 0;
      const pointer = pendingPointer;
      pendingPointer = null;
      if (!pointer || !finePointer.matches || reducedMotion.matches) return;

      const target = pointer.target instanceof Element ? pointer.target : null;
      const card = target?.closest("[data-tilt]");
      if (activeCard && activeCard !== card) resetCard(activeCard);
      activeCard = card && root.contains(card) ? card : null;

      if (activeCard) {
        const bounds = activeCard.getBoundingClientRect();
        const x = clamp((pointer.clientX - bounds.left) / bounds.width, 0, 1);
        const y = clamp((pointer.clientY - bounds.top) / bounds.height, 0, 1);
        activeCard.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
        activeCard.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
        activeCard.style.setProperty("--glow-x", `${x * 100}%`);
        activeCard.style.setProperty("--glow-y", `${y * 100}%`);
        activeCard.dataset.pointerActive = "true";
      }

      const hero = target?.closest("[data-pointer-glow]");
      if (activeHero && activeHero !== hero) resetHero(activeHero);
      activeHero = hero && root.contains(hero) ? hero : null;

      if (activeHero) {
        const bounds = activeHero.getBoundingClientRect();
        const x = pointer.clientX - bounds.left - bounds.width * 0.72;
        const y = pointer.clientY - bounds.top - bounds.height * 0.22;
        activeHero.style.setProperty("--pointer-x", `${clamp(x * 0.22, -130, 130)}px`);
        activeHero.style.setProperty("--pointer-y", `${clamp(y * 0.22, -70, 70)}px`);
      }

      const button = target?.closest("[data-magnetic]");
      if (activeButton && activeButton !== button) resetButton(activeButton);
      activeButton = button && root.contains(button) ? button : null;

      if (activeButton) {
        const bounds = activeButton.getBoundingClientRect();
        const x = pointer.clientX - (bounds.left + bounds.width / 2);
        const y = pointer.clientY - (bounds.top + bounds.height / 2);
        activeButton.style.setProperty("--magnetic-x", `${clamp(x * 0.12, -6, 6)}px`);
        activeButton.style.setProperty("--magnetic-y", `${clamp(y * 0.12, -5, 5)}px`);
      }
    };

    const handlePointerMove = (event) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      pendingPointer = event;
      // Coalesce high-frequency pointer events into a single visual update per frame.
      if (!frameId) frameId = window.requestAnimationFrame(updatePointerEffects);
    };

    const handlePointerLeave = (event) => {
      if (event.relatedTarget && root.contains(event.relatedTarget)) return;
      if (activeCard) resetCard(activeCard);
      if (activeButton) resetButton(activeButton);
      if (activeHero) resetHero(activeHero);
      activeCard = null;
      activeButton = null;
      activeHero = null;
    };

    const handleClick = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const button = target?.closest("[data-ripple]");
      if (!button || !root.contains(button) || reducedMotion.matches) return;

      const bounds = button.getBoundingClientRect();
      const diameter = Math.max(bounds.width, bounds.height) * 1.8;
      const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left;
      const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top;
      const layer = document.createElement("span");
      const ripple = document.createElement("span");
      layer.className = "button-ripple-layer";
      layer.setAttribute("aria-hidden", "true");
      layer.style.left = `${bounds.left}px`;
      layer.style.top = `${bounds.top}px`;
      layer.style.width = `${bounds.width}px`;
      layer.style.height = `${bounds.height}px`;
      layer.style.borderRadius = getComputedStyle(button).borderRadius;
      ripple.className = "button-ripple";
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.style.left = `${x - diameter / 2}px`;
      ripple.style.top = `${y - diameter / 2}px`;
      ripple.addEventListener("animationend", () => layer.remove(), { once: true });
      layer.append(ripple);
      document.body.append(layer);
    };

    root.addEventListener("pointermove", handlePointerMove, { passive: true });
    root.addEventListener("pointerleave", handlePointerLeave);
    root.addEventListener("click", handleClick);

    return () => {
      observer?.disconnect();
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", handlePointerLeave);
      root.removeEventListener("click", handleClick);
      root.classList.remove("motion-ready");
      if (frameId) window.cancelAnimationFrame(frameId);
      if (activeCard) resetCard(activeCard);
      if (activeButton) resetButton(activeButton);
      if (activeHero) resetHero(activeHero);
    };
  }, [pathname, rootRef]);
}
