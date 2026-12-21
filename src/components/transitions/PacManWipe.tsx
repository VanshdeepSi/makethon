import {useRef} from "react"
import gsap from "gsap"
import {useMotion} from "../../lib/scroll"
import {Bug,Grabber} from "../navigation/PacManScroller"

// Every pellet, jaw and mask step is sampled from the same scroll distance.
// No independent animation clocks, including when played backwards.
export function BiteLane({chase=false}:{chase?:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 useMotion(ref,(compact)=>{
 const lane=ref.current!,mask=lane.querySelector<HTMLElement>('.consumed')!,unit=lane.querySelector<HTMLElement>('.runner')!
 const jaw=lane.querySelector<SVGElement>('.jaw')!
 const bugs=lane.querySelectorAll<HTMLElement>('.pursuit svg')
 const dots=Array.from(lane.querySelectorAll<HTMLElement>('.crumb'))
 const count=compact?9:19
 dots.forEach((dot,i)=>{dot.hidden=i>=count;dot.style.left=((i+.5)/count*100)+'%'})
 const meter={p:0}
 function paint(){
 const size=unit.offsetWidth,width=lane.clientWidth
 const lead=chase?size*4:size
 const x=-size+(width+lead+size)*meter.p
 const units=x/width*count
 const phase=units-Math.floor(units)
 const bite=Math.floor(units+.5)
 jaw.style.transform='rotate('+(-21*Math.sin(phase*Math.PI)**4)+'deg)'
 unit.style.transform='translate3d('+(x-size*.91)+'px,-50%,0)'
 dots.forEach((dot,i)=>dot.style.opacity=i<bite?'0':'1')
 bugs.forEach((bug,i)=>bug.style.transform='translateY('+Math.sin(phase*2*Math.PI+i)*size*.065+'px)')
 const center=x/width*100,step=100/count
 const edge=Array.from({length:11},(_,i)=>{
 const offset=[-2,-1,-2,-1,0,0,0,-1,-2,-1,-2][i]
 const b=(bite+offset)*step
 const left=i>=4&&i<=6?center-size/width*42:b
 return left+'% '+(i/11*100)+'%, '+left+'% '+((i+1)/11*100)+'%'
 })
 if(chase&&bite>=count){
 const z=Math.min(100,Math.max(0,(units-count+.5)*42))
 mask.style.clipPath='inset('+(100-z)+'% 0 0)'
 }else mask.style.clipPath=chase?'inset(100% 0 0)':'polygon(0 0,'+edge.join(',')+',0 100%)'
 if(meter.p>=.997)mask.style.clipPath='inset(0)'
 }
 gsap.to(meter,{p:1,ease:"none",onUpdate:paint,scrollTrigger:{trigger:lane,start:"top 88%",end:compact?"bottom 38%":"bottom 29%",scrub:.12,onRefresh:paint}})
 paint()
 })
 return <div ref={ref} className={'bite-lane '+(chase?'pursue paper':'blueprint')} aria-hidden>
 <div className={'consumed '+(chase?'midnight':'paper')}/>
 <div className="crumbs">{Array.from({length:19},(_,i)=><i className="crumb" key={i}/>)}</div>
 <div className="runner">{chase&&<div className="pursuit"><Bug color="#ff993a"/><Bug color="#42eaff"/><Bug color="#ff83be"/><Bug/></div>}<Grabber/></div>
 </div>
}
export default function PacManWipe(){return <BiteLane/>}
