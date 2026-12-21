import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion, canvasLoop, reduce } from "../../lib/scroll";
function Trophy() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reveal=useRef({fraction:1});
  useMotion(ref,()=>{gsap.from(reveal.current,{fraction:0,ease:"none",scrollTrigger:{trigger:ref.current,start:"top 88%",end:"center 58%",scrub:.18}})})
  useEffect(() => {
    const canvas = ref.current!;
    let angle = 0.12,
      velocity = 0,
      last = 0,
      x = 0,
      drag = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (st) =>
        (velocity = Math.max(
          -0.07,
          Math.min(0.07, st.getVelocity() * 0.000018),
        )),
    });
    canvas.onpointerdown = (e) => {
      drag = true;
      canvas.setPointerCapture(e.pointerId);
      x = e.clientX;
    };
    canvas.onpointermove = (e) => {
      if (drag) {
        angle += (e.clientX - x) * 0.015;
        x = e.clientX;
      }
    };
    canvas.onlostpointercapture = () => (drag = false);
    const rings = [
      [-103, 66],
      [-94, 66],
      [-91, 61],
      [-66, 59],
      [-39, 53],
      [-19, 42],
      [-6, 28],
      [0, 12],
      [7, 13],
      [11, 8],
      [44, 8],
      [52, 14],
      [64, 36],
      [69, 36],
      [71, 48],
      [92, 48],
      [95, 55],
      [102, 55],
    ];
    const stop = canvasLoop(canvas, (ctx, w, h, t) => {
      const scale = Math.min(w / 280, h / 255);
      if (!drag && !reduce.matches)
        angle += (0.006 + velocity) * Math.min(2, (t - last) / 16.67);
      velocity *= 0.93;
      last = t;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);
      function vertex(x: number, y: number, z: number) {
        const X = x * Math.cos(angle) - z * Math.sin(angle),
          Z = z * Math.cos(angle) + x * Math.sin(angle),
          k = 500 / (500 - Z);
        return [X * k, (y + Z * 0.22) * k, Z] as const;
      }
      function line(a: ReturnType<typeof vertex>, b: typeof a) {
        ctx.strokeStyle = a[2] + b[2] < 0 ? "#f8b12c70" : "#ffda66";
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      function point(i: number, j: number) {
        const [y, r] = rings[i],
          a = (Math.PI * j) / 12;
        return vertex(Math.cos(a) * r, y, Math.sin(a) * r);
      }
      rings.forEach((_, i) => {
        if(1-(i+1)/rings.length>reveal.current.fraction)return;
        for (let j = 0; j < 24; j++) {
          line(point(i, j), point(i, j + 1));
          if (i) line(point(i - 1, j), point(i, j));
        }
      });
      for (const side of [-1, 1]) {
        const handle = (i: number, j: number) => {
          const a = (i * Math.PI) / 22,
            b = (j * Math.PI) / 4,
            r = 6 * Math.cos(b);
          return vertex(
            side * (55 + (43 + r) * Math.sin(a) - (12 * i) / 22),
            -55 - (32 + r) * Math.cos(a),
            6 * Math.sin(b),
          );
        };
        for (let i = 0; i < 22*Math.max(0,(reveal.current.fraction-.7)/.3); i++)
          for (let j = 0; j < 8; j++) {
            line(handle(i, j), handle(i + 1, j));
            line(handle(i, j), handle(i, j + 1));
          }
      }
      ctx.restore();
    });
    return () => {
      st.kill();
      stop();
    };
  }, []);
  return (
    <canvas
      className="trophy"
      aria-label="Wireframe trophy. Drag to rotate."
      ref={ref}
    />
  );
}
export default function PrizesSection() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
    gsap.from(".podium > div", {
      scaleY: 0.02,
      transformOrigin: "bottom",
      stagger: 0.18,
      scrollTrigger: {
        trigger: ".podium",
        start: "top 88%",
        end: "center 60%",
        scrub: true,
      },
    });
  });
  return (
    <section id="prizes" className="midnight" data-surface="dark" ref={ref}>
      <div className="wrap">
        <small>HIGH SCORE VAULT　//　PROVISIONAL BREAKDOWN</small>
        <h2>₹5L+ in prizes</h2>
        <div className="prize-layout">
          <Trophy />
          <div className="podium">
            {["2ND", "1ST", "3RD"].map((v, i) => (
              <div key={v}>
                <b>{["₹1,00,000", "₹2,00,000", "₹50,000"][i]}</b>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bounties">
          <div>
            Track bounties <span>6 × ₹25,000</span>
          </div>
          <div>
            Total track pool <span>₹1,50,000</span>
          </div>
        </div>
      </div>
    </section>
  );
}
