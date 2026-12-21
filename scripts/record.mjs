import {chromium} from 'playwright'
import {mkdirSync,writeFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const introOnly=process.argv.includes('--intro')
const fps=introOnly?60:30
const url='http://localhost:4173/'
mkdirSync('recordings',{recursive:true})
mkdirSync('.qa',{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
async function capture(width,height,name){
 if(introOnly)name+="-intro"
 const page=await browser.newPage({viewport:{width,height},isMobile:width<700,hasTouch:width<700})
 const client=await page.context().newCDPSession(page)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 // Buffer JPEGs, then encode them at their original wall-clock timestamps.
 // Keeping FFmpeg off the render path avoids stealing frames from the intro.
 const frames=[]
 client.on('Page.screencastFrame',({sessionId,data,metadata})=>{
 void client.send('Page.screencastFrameAck',{sessionId}).catch(()=>{})
 frames.push({time:metadata.timestamp,image:Buffer.from(data,'base64')})
 })
 await page.addInitScript(()=>{
 window.trace=[]
 let video,ended=false
 function measure(now){
 video||=document.querySelector('video')
 if(video&&!ended){
 const keys=document.querySelectorAll('.key')
 if(keys.length){
 window.trace.push([performance.timeOrigin+now,video.currentTime,video.isConnected,...[keys[0],keys[8],document.querySelector('.stamp'),document.querySelector('.actions .switch')].flatMap(el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})])
 if(!video.isConnected){ended=true;window.dropped=video.getVideoPlaybackQuality().droppedVideoFrames}
 }}
 if(!ended)requestAnimationFrame(measure)
 }
 requestAnimationFrame(measure)
 })
 await client.send('Page.startScreencast',{format:'jpeg',quality:89,maxWidth:width,maxHeight:height,everyNthFrame:2})
 await page.goto(url,{waitUntil:'domcontentloaded'})
 await page.waitForSelector('.portal')
 await page.waitForSelector('.portal',{state:'detached',timeout:8500})
 await page.waitForTimeout(1000)
 const analysis=await page.evaluate(()=>({trace:window.trace,dropped:window.dropped}))
 const trace=analysis.trace
 const delta=Math.max(...trace.at(-1).slice(3).map((a,i)=>Math.abs(a-trace.at(-2)[i+3])))
 const t0=trace.find(a=>a[1]>0)[0]/1000
 const t1=trace.at(-1)[0]/1000
 const intro=frames.filter(f=>f.time>=t0&&f.time<t1)
 const stats={name,delta,dropped:analysis.dropped,duration:t1-t0,renderSamples:trace.length,capturedFrames:intro.length}
 console.log(stats)
 if(!introOnly){
 const range=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight)
 const scroll=(distance,speed)=>client.send('Input.synthesizeScrollGesture',{x:Math.round(width*.14),y:Math.round(height*.62),yDistance:distance,speed,gestureSourceType:'mouse',preventFling:true})
 await scroll(-range-190,width>900?365:332)
 await page.waitForTimeout(1150)
 console.log(name,'scroll reached',await page.evaluate(()=>[scrollY,document.documentElement.scrollHeight-innerHeight]))
 await scroll(height,640)
 await page.waitForTimeout(1250)
 }
 await client.send('Page.stopScreencast')
 await page.close()
 const start=Math.max(0,frames.findIndex(f=>f.time>=t0))
 const stamps=frames.slice(start).map(f=>f.time-frames[start].time)
 writeFileSync('.qa/'+name+'-timings.json',JSON.stringify({stats,trace,stamps,errors}))
 assert.deepEqual(errors,[])
 const proc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-r',String(fps),'-c:v','mjpeg','-i','-','-pix_fmt','yuv420p','-c:v','libx264','-crf','17','-preset','fast','-movflags','+faststart','recordings/'+name+'.mp4'],{stdio:['pipe','ignore','inherit']})
 const exit=once(proc,'close')
 let idx=0
 for(let n=0;n<=Math.round(stamps.at(-1)*fps);n++){
 while(idx<stamps.length-1&&stamps[idx+1]<=n/fps)idx++
 if(!proc.stdin.write(frames[start+idx].image))await once(proc.stdin,'drain')
 }
 proc.stdin.end()
 assert.equal((await exit)[0],0)
 console.log(name,stamps.length,'frames captured,',stamps.at(-1),'seconds')
}
try{for(const args of [[1440,900,'desktop'],[390,844,'mobile']]){
 if(introOnly||!process.argv[2]||process.argv[2]===args[2])await capture(...args)
}}finally{await browser.close()}

