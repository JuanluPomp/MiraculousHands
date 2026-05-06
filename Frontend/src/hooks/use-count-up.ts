import { useEffect, useRef, useState } from "react";

interface Options {
  duration?: number;
  start?: number;
}

export function useCountUp(target: number, { duration = 2000, start = 0 }: Options = {}) {
  const [value, setValue] = useState(start);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const t0 = performance.now();
            const animate = (t: number) => {
              const p = Math.min(1, (t - t0) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setValue(Math.round(start + (target - start) * eased));
              if (p < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, start]);

  return { ref, value };
}
