import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { Cpu } from "lucide-react";
import { useMotion } from "../../lib/scroll";
import { tracks } from "../../lib/event";
import { sfx } from "../../lib/audio";
export default function TracksSection() {
  const ref = useRef<HTMLElement>(null),
    [index, set] = useState(0),
    track = tracks[index];
  useMotion(ref,(compact)=>{
 const rack=ref.current!.querySelector<HTMLElement>(".rack")!
 gsap.timeline({scrollTrigger:{trigger:rack,start:"top 86%",end:compact?"top 46%":"top 38%",scrub:.14}})
 .from(".reader",{clipPath:"inset(0 50% 0 50%)",duration:.22})
 .from(".slot",{yPercent:106,rotation:i=>compact?-6:(i-2.5)*7,stagger:.064,duration:.55,ease:"back.out(1.38)"},.1)
 })
 const selection=useRef(index)
 selection.current=index
 useLayoutEffect(()=>{
 const rack=ref.current!.querySelector<HTMLElement>(".rack")!
 const measure=new ResizeObserver(()=>{
 const slot=rack.children[selection.current] as HTMLElement
 rack.scrollLeft=rack.scrollWidth>rack.clientWidth?slot.offsetLeft-(rack.clientWidth-slot.offsetWidth)/2:0
 })
 measure.observe(rack)
 return ()=>measure.disconnect()
 },[])
 function select(i: number, center = false) {
    if (i !== index) sfx("key");
    set(i);
    if (center) {
      const slot = ref.current!.querySelectorAll<HTMLElement>(".slot")[i],
        rack = slot.parentElement!;
      rack.scrollTo({
        left: slot.offsetLeft - (rack.clientWidth - slot.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  }
  return (
    <section ref={ref} id="tracks" className="paper" data-surface="paper">
      <div className="wrap">
        <h2>Choose your track</h2>
        <p>Load a cartridge to see the challenge and judging criteria.</p>
        <div
          className="rack"
          data-lenis-prevent-x
          onScroll={(e) => {
            const rack = e.currentTarget;
            if (rack.scrollWidth > rack.clientWidth) {
              const slots = Array.from(rack.children) as HTMLElement[];
              const d = (el: HTMLElement) =>
                Math.abs(
                  el.offsetLeft +
                    el.clientWidth / 2 -
                    rack.scrollLeft -
                    rack.clientWidth / 2,
                );
              set(slots.indexOf(slots.reduce((a, b) => (d(a) < d(b) ? a : b))));
            }
          }}
        >
          {tracks.map((t, i) => (
            <div className="slot" key={t.tag}>
              <button
                className="rom"
                aria-pressed={i === index}
                style={{ "--accent": t.color } as CSSProperties}
                onFocus={() => select(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") select(i);
                }}
                onClick={() => select(i, true)}
              >
                <i />
                <span>
                  <b>{t.tag}</b>
                  {t.name}
                </span>
                <em />
              </button>
            </div>
          ))}
        </div>
        <div className="tabs">
          {tracks.map((t, i) => (
            <button
              key={i}
              aria-label={t.name}
              aria-pressed={i === index}
              onClick={() => select(i, true)}
            />
          ))}
        </div>
        <div className="reader">
          <div className="titlebar">
            <span className="flex gap-2 items-center">
              <Cpu size={18} /> ROM READER
            </span>
            <span>{track.tag}.ROM</span>
          </div>
          <article aria-live="polite" key={index}>
            <div>
              <h3>{track.name}</h3>
              <p>{track.scope}</p>
            </div>
            <div>
              <small>JUDGING FOCUS</small>
              <p>{track.focus}</p>
            </div>
            <div>
              <small>TRACK BOUNTY</small>
              <h3>₹25,000</h3>
              <small>PROVISIONAL</small>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
