"use client";

import { useRef } from "react";

export function FooterDots() {
  const ref = useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const field = ref.current;
    if (!field) return;
    const rect = field.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    field.dataset.hover = "true";
    field.style.setProperty("--meadow-x", `${(x * 20).toFixed(1)}px`);
    field.style.setProperty("--meadow-y", `${(y * 12).toFixed(1)}px`);
  };

  const reset = () => {
    const field = ref.current;
    if (!field) return;
    field.dataset.hover = "false";
    field.style.setProperty("--meadow-x", "0px");
    field.style.setProperty("--meadow-y", "0px");
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="footer-dot-field relative flex h-28 min-h-20 w-full sm:h-32"
      onPointerMove={move}
      onPointerEnter={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <img
        src="/images/footer-meadow.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="footer-dot-image"
      />
      <div className="pointer-events-none absolute inset-0 z-10 h-full w-full bg-center bg-[length:10px_10px] bg-[radial-gradient(var(--dot)_1px,transparent_0)] px-1.5 [--dot:color-mix(in_oklab,var(--color-zinc-400)_60%,transparent)] mask-x-from-95% mask-y-from-90% dark:[--dot:color-mix(in_oklab,var(--color-zinc-600)_60%,transparent)]" />
    </div>
  );
}
