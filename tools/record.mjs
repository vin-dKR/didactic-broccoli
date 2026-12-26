// npm run record, then open http://localhost:4111
// Read each line in your own voice. It is trimmed, levelled and put into the film straight away.
import { createReadStream, existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LINES, VOICE, keep, sources } from "./lines.mjs";

const PORT = 4111;
const dir = mkdtempSync(join(tmpdir(), "takes-"));
const page = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Record your voice</title>
<style>
*{box-sizing:border-box}body{margin:0;font:18px/1.45 system-ui,"Kohinoor Devanagari",sans-serif;background:#141011;color:#f4ede5;display:grid;grid-template-columns:320px 1fr;height:100vh}
nav{overflow:auto;border-right:1px solid #ffffff22;padding:14px}nav h3{margin:18px 6px 6px;font-size:14px;color:#ffe27a}nav button{display:flex;gap:10px;width:100%;text-align:left;background:none;border:0;color:inherit;font:15px/1.3 inherit;padding:7px 8px;border-radius:5px;cursor:pointer}
nav button:hover{background:#ffffff14}nav button[aria-current=true]{background:#b23a2c}i{flex:none;width:12px;height:12px;border-radius:50%;margin-top:4px;background:#ffffff40}i.me{background:#3fcf7f}i.studio{background:#6bb8ff}
main{padding:5vh 6vw;display:flex;flex-direction:column;gap:22px;overflow:auto}#say{font-size:clamp(30px,4vw,58px);line-height:1.35;font-weight:700;margin:0}#hi{font-size:20px;color:#ffe27a;margin:0}
.row{display:flex;gap:12px;flex-wrap:wrap}main button{font:700 19px system-ui;padding:15px 26px;border-radius:8px;border:2px solid #ffffff55;background:none;color:#fff;cursor:pointer}main button.big{background:#b23a2c;border-color:#b23a2c}main button.on{background:#e4261b;border-color:#fff}main button:disabled{opacity:.35}
#bar{height:14px;background:#ffffff1c;border-radius:9px;overflow:hidden}#lvl{height:100%;width:0;background:#3fcf7f}small{color:#f4ede5b0;font-size:16px}
</style><nav id="nav"></nav><main><small id="where"></small><p id="say"></p><p id="hi"></p><div id="bar"><div id="lvl"></div></div>
<div class="row"><button class="big" id="rec">Record</button><button id="play">Listen</button><button id="next">Next line</button></div><small id="msg">Space starts and stops the recording. Enter goes to the next line. A quiet room and a phone's earphones are enough. Speak like you're telling a friend.</small></main>
<script>
let L=[],k=0,mr=null,chunks=[],stream=null;const $=q=>document.getElementById(q);
const load=async()=>{L=await (await fetch('/lines')).json();draw()};
const draw=()=>{const l=L[k];$('say').textContent=l.say.replaceAll('...','…');$('hi').textContent=l.hi;const mine=L.filter(x=>x.by==='me').length;$('where').textContent='Line '+(k+1)+' of '+L.length+'. '+mine+' in your voice.';
let part='';$('nav').innerHTML='';L.forEach((x,i)=>{if(x.part!==part){part=x.part;const h=document.createElement('h3');h.textContent=part;$('nav').append(h)}const b=document.createElement('button');b.innerHTML='<i class="'+(x.by||'')+'"></i>';b.append(x.hi);b.setAttribute('aria-current',i===k);b.onclick=()=>{k=i;draw()};$('nav').append(b)});$('nav').querySelector('[aria-current=true]').scrollIntoView({block:'nearest'})};
const meter=s=>{const c=new AudioContext(),a=c.createAnalyser(),d=new Uint8Array(512);c.createMediaStreamSource(s).connect(a);const f=()=>{a.getByteTimeDomainData(d);$('lvl').style.width=Math.min(100,Math.max(...d.map(v=>Math.abs(v-128)))*1.1)+'%';requestAnimationFrame(f)};f()};
const rec=async()=>{if(mr){mr.stop();return}if(!stream){try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:false}})}catch(e){$('msg').textContent='The browser needs permission to use the microphone.';return}meter(stream)}
chunks=[];mr=new MediaRecorder(stream);mr.ondataavailable=e=>chunks.push(e.data);mr.onstop=async()=>{mr=null;$('rec').textContent='Record';$('rec').className='big';$('msg').textContent='Saving...';const r=await fetch('/save?id='+L[k].id,{method:'POST',body:new Blob(chunks)});const t=await r.text();if(r.ok){L[k].by='me';draw();$('msg').textContent='Saved, '+t+' seconds. It is in the film now.';play()}else $('msg').textContent=t};mr.start();$('rec').textContent='Stop';$('rec').className='on'};
const play=()=>{const a=new Audio('/voice/'+L[k].id+'.mp3?'+Date.now());a.play().catch(()=>{$('msg').textContent='Nothing recorded for this line yet.'})};
const next=()=>{k=Math.min(L.length-1,k+1);draw()};$('rec').onclick=rec;$('play').onclick=play;$('next').onclick=next;
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();rec()}else if(e.key==='Enter'){e.preventDefault();next()}});load();
</script></html>`;

createServer((q, r) => {
  const u = new URL(q.url, "http://x");
  const id = u.searchParams.get("id") ?? "";
  // only pages on this computer may talk to it
  if (!/^(localhost|127\.0\.0\.1):\d+$/.test(q.headers.host ?? "") || (q.method === "POST" && q.headers.origin !== `http://${q.headers.host}`)) return r.writeHead(403).end();
  if (u.pathname === "/") return r.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(page);
  if (u.pathname === "/lines") { const by = sources(); return r.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(LINES.map((l) => ({ ...l, by: by[l.id] })))); }
  if (u.pathname.startsWith("/voice/")) { const f = LINES.find((l) => `/voice/${l.id}.mp3` === u.pathname); const p = f && `${VOICE}${f.id}.mp3`; if (!p || !existsSync(p)) return r.writeHead(404).end(); r.writeHead(200, { "content-type": "audio/mpeg", "cache-control": "no-store" }); return createReadStream(p).pipe(r); }
  if (u.pathname === "/save" && q.method === "POST" && LINES.some((l) => l.id === id)) {
    const parts = []; let size = 0;
    q.on("data", (c) => { size += c.length; if (size < 20e6) parts.push(c); });
    q.on("end", () => { try { const raw = join(dir, `${id}.webm`); writeFileSync(raw, Buffer.concat(parts)); r.writeHead(200).end(String(keep(id, raw, "me"))); } catch (e) { r.writeHead(500).end(`That one didn't work. Try again, a little louder. (${String(e.message).split("\n")[0]})`); } });
    return;
  }
  r.writeHead(404).end();
}).listen(PORT, "127.0.0.1", () => console.log(`Open http://localhost:${PORT} and read ${LINES.length} lines. Ctrl+C when you're done.`));
