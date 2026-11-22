"use client";

import { useEffect } from "react";

type OrientationWithPermission = {
  requestPermission?: () => Promise<string>;
};

export function HeroEffects() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const hero = document.getElementById("topo");
    if (!hero) return;

    let tx = 0.5;
    let ty = 0.5;
    let cx = 0.5;
    let cy = 0.5;
    let frame = 0;
    let visible = true;

    const render = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      hero.style.setProperty("--mx", cx.toFixed(4));
      hero.style.setProperty("--my", cy.toFixed(4));
      hero.style.setProperty("--sy", window.scrollY.toFixed(1));
    };

    const loop = () => {
      if (!visible) {
        frame = 0;
        return;
      }
      render();
      frame = window.requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      tx = event.clientX / window.innerWidth;
      ty = event.clientY / window.innerHeight;
    };

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      tx = 0.5 + Math.max(-1, Math.min(1, event.gamma / 30)) * 0.5;
      ty = 0.5 + Math.max(-1, Math.min(1, (event.beta - 45) / 30)) * 0.5;
    };

    const onPress = () => {
      const orientation = DeviceOrientationEvent as unknown as OrientationWithPermission;
      if (typeof orientation.requestPermission === "function") {
        orientation.requestPermission().catch(() => undefined);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && !frame) frame = window.requestAnimationFrame(loop);
    });

    observer.observe(hero);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onOrientation);
    hero.addEventListener("pointerdown", onPress);
    frame = window.requestAnimationFrame(loop);

    return () => {
      visible = false;
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrientation);
      hero.removeEventListener("pointerdown", onPress);
    };
  }, []);

  return null;
}
