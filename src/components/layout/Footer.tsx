import {useRef} from "react";import gsap from "gsap";import {useMotion} from "../../lib/scroll";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { Actions } from "./Navbar";
import { contact, conduct } from "../../lib/event";
export default function Footer({ register, replay }: Actions) {
 const ref=useRef<HTMLElement>(null)
 useMotion(ref,()=>{
 gsap.timeline({scrollTrigger:{trigger:".signoff",start:"top 97%",end:"clamp(top 55%)",scrub:.15}})
 .from(".signoff",{clipPath:"inset(100% 0 0 0)",duration:.5})
 .from(".title-block",{scaleX:0,transformOrigin:"left",duration:.34},.14)
 .from(".title-block > *",{clipPath:"inset(0 100% 0 0)",duration:.32,stagger:.08},.35)
 })
 return (
    <footer ref={ref} className="blueprint" data-surface="blue">
      <div className="wrap">
        <h2>Ready to build?</h2>
        <button className="switch" onClick={register}>
          REGISTER NOW <ArrowRight />
        </button>
        <div className="signoff">
          MAKEATHON <span>9.0</span>
        </div>
        <div className="title-block">
          <div>PROJECT: MAKEATHON 9.0</div>
          <div>ORGANIZER: MLSC TIET</div>
          <div>VENUE: THAPAR INSTITUTE, PATIALA</div>
          <a href="https://maps.google.com/?q=30.3564,76.3647">
            COORDS: 30.3564° N, 76.3647° E
          </a>
        </div>
        <div className="footlinks">
          <a href={conduct}>MLH Code of Conduct</a>
          <a href={contact}>MLSC TIET</a>
          <a href="https://linktr.ee/MLSCTIET">Social links</a>
          <button onClick={replay}>
            <RotateCcw size={17} />
            REPLAY 3D INTRO
          </button>
        </div>
      </div>
    </footer>
  );
}
