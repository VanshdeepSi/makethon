"use client";

import { useEffect, useRef } from "react";
import { audience, socialReach } from "@/config/sponsors";
import { reduce } from "@/lib/scroll";

function parseMetric(raw: string) {
  const num = parseFloat(raw.replace(/[^\d.]/g, ""));
  const hasPlus = raw.includes("+");
  const isRating = raw.includes("/5");
  return { raw, num, hasPlus, isRating };
}

export function SponsorsTelemetry() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = ref.current;
    if (!scope) return;
    const nodes = Array.from(scope.querySelectorAll<HTMLElement>("[data-metric]"));
    const parsed = nodes.map((el) => ({
      el,
      ...parseMetric(el.dataset.metric || ""),
    }));

    const snapFinal = () => {
      parsed.forEach((p) => {
        p.el.textContent = p.raw;
      });
    };

    if (reduce.matches) {
      snapFinal();
      return;
    }

    let raf = 0;
    let fallback = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();
      const duration = 520;
      const tick = (now: number) => {
        const u = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - u, 3);
        parsed.forEach((p) => {
          if (u >= 1) {
            p.el.textContent = p.raw;
          } else if (p.isRating) {
            p.el.textContent = `${(p.num * eased).toFixed(1)}/5`;
          } else {
            p.el.textContent =
              Math.round(p.num * eased).toLocaleString("en-IN") +
              (p.hasPlus ? "+" : "");
          }
        });
        if (u < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          snapFinal();
        }
      };
      raf = requestAnimationFrame(tick);
      fallback = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        snapFinal();
      }, duration + 140);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(scope);

    // If scrolled right past on a fast jump, still snap to exact final numbers
    const rect = scope.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) run();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={ref} className="sp-telemetry-os">
      <div className="os-titlebar">
        <span>▣ TELEMETRY.SYS // AUDIENCE</span>
        <span aria-hidden="true">LIVE</span>
      </div>
      <div className="sp-telemetry-body">
        <dl className="expo-stats sp-stats-grid">
          {audience.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd data-metric={value}>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="sp-telemetry-note">Across engineering, management and science at TIET.</p>
        <h3>Our social media community</h3>
        <ul className="expo-socials">
          {socialReach.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <span>{s.name}</span>
                <strong>{s.reach} ↗</strong>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
