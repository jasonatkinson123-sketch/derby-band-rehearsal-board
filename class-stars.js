/* Derby Stars: five quick class-earned stars unlock early pack-up. */
(() => {
  "use strict";
  if (document.getElementById("dbstars-chip")) return;
  const KEY = "derby-rehearsal-stars-v1";
  const AUTO_CLOSE_MS = 8000;
  let closeTimer = null;
  const today = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"); };
  let grade = "6";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { state = {}; }
  const count = () => Math.max(0,Math.min(5,Number(state[today()+"-"+grade])||0));
  const save = n => { state[today()+"-"+grade] = Math.max(0,Math.min(5,n)); try { localStorage.setItem(KEY,JSON.stringify(state)); } catch {} };
  const style = document.createElement("style");
  style.textContent = `
    #dbcash-chip,#dbcash-panel{display:none!important}
    #dbstars-chip,#dbstars-panel,#dbstars-panel *{box-sizing:border-box}
    #dbstars-chip{position:fixed;z-index:2147483603;left:10px;bottom:max(145px,calc(env(safe-area-inset-bottom) + 135px));width:68px;height:68px;padding:5px;border:3px solid #111;background:#ffe18a;color:#111;box-shadow:5px 5px 0 #111;cursor:pointer;font:950 12px/1.05 ui-monospace,monospace}
    #dbstars-chip .dbstars-big{display:block;font-size:27px;line-height:1.1;color:#d07d00}
    #dbstars-chip:focus-visible,#dbstars-panel button:focus-visible{outline:3px solid #7652b7;outline-offset:2px}
    #dbstars-panel{position:fixed;z-index:2147483640;inset:0;width:100vw;height:100dvh;overflow-y:auto;border:0;background:radial-gradient(circle at 50% 40%,#fff3b1 0%,#ffd575 52%,#dc9944 100%);color:#17121d;padding:max(22px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));font-family:ui-monospace,monospace;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,2vh,22px)}
    #dbstars-panel::before{content:"";position:fixed;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,transparent 0 34px,rgba(114,64,15,.045) 35px 36px);pointer-events:none}
    html body #dbstars-panel{position:fixed!important;inset:0!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:100vw!important;max-width:none!important;height:100vh!important;height:100dvh!important;max-height:none!important;margin:0!important;padding:clamp(12px,2vh,30px)!important;border:0!important;border-radius:0!important;transform:none!important;box-shadow:none!important;overflow-y:auto!important;background:linear-gradient(135deg,#f8b83c 0%,#ffefad 42%,#f8c25b 100%)!important}
    #dbstars-panel[hidden]{display:none!important}
    #dbstars-top{display:flex;width:min(980px,100%);justify-content:space-between;align-items:center;text-align:left;gap:16px}
    #dbstars-top h2{font:950 clamp(34px,7vw,88px)/1 ui-monospace,monospace;margin:0;text-shadow:3px 4px 0 #fff3c4}
    #dbstars-close{font-size:clamp(28px,4vw,52px)!important;line-height:1!important;width:clamp(52px,7vw,80px);height:clamp(52px,7vw,80px);padding:0!important;border:3px solid #111!important;border-radius:14px;background:#fff5d8!important;box-shadow:4px 4px 0 #111!important}
    #dbstars-panel button{cursor:pointer;font:900 clamp(12px,1.4vw,20px) ui-monospace,monospace;border:3px solid #111;border-radius:9px;padding:12px;background:#fff}
    #dbstars-grades{display:flex;gap:12px;margin:0;width:min(720px,100%)}
    #dbstars-grades button{flex:1}
    #dbstars-grades button[aria-pressed="true"]{background:#191919;color:#fff}
    #dbstars-box{height:clamp(170px,34vh,360px);width:min(900px,100%);position:relative;overflow:hidden;border:5px solid #111;background:linear-gradient(#fff0b8,#f6bc56);margin:0;border-radius:22px;display:flex;align-items:center;justify-content:center;box-shadow:10px 11px 0 rgba(44,25,10,.65)}
    #dbstars-box::before{content:"";position:absolute;bottom:8%;width:76%;height:34%;border:6px solid #7c4b1b;border-top:16px solid #5b3411;border-radius:14px;background:#b56c29;box-shadow:inset 0 14px #d98d36}
    #dbstars-display{position:relative;z-index:1;display:flex;gap:clamp(5px,2vw,26px);margin-bottom:10%;font-size:clamp(37px,9vw,100px);filter:drop-shadow(3px 5px 0 #654)}
    #dbstars-display span.empty{color:#fff9e5;opacity:.8;text-shadow:0 0 2px #915f20}
    #dbstars-display span.filled{color:#ffd319;text-shadow:1px 2px #915f20}
    #dbstars-display span.just-added{animation:dbstars-drop .6s cubic-bezier(.22,1.45,.6,1)}
    #dbstars-reward{font-size:clamp(17px,3.1vw,39px);font-weight:950;line-height:1.25;margin:4px 0;min-height:1.5em;text-shadow:2px 2px 0 #fff9e8}
    #dbstars-flash{position:absolute;z-index:3;top:12%;left:0;right:0;font-size:clamp(22px,5vw,64px);font-weight:950;color:#fff;text-shadow:3px 5px #7b4314;pointer-events:none;opacity:0}
    #dbstars-flash.active{animation:dbstars-pop 1.25s ease-out forwards}
    #dbstars-add{width:min(680px,100%);background:#ffd448!important;font-size:clamp(17px,2.5vw,32px)!important;padding:clamp(12px,2vh,20px)!important;box-shadow:5px 6px 0 #111}
    #dbstars-add:disabled{opacity:.5;cursor:default}
    #dbstars-tools{display:flex;gap:14px;margin-top:0;width:min(580px,100%)}
    #dbstars-tools button{flex:1;font-size:clamp(11px,1.3vw,17px);background:#fff8e8}
    #dbstars-burst{position:absolute;inset:0;pointer-events:none;overflow:hidden}
    #dbstars-burst i{position:absolute;top:-20px;width:clamp(8px,1.5vw,18px);height:clamp(14px,2.5vw,32px);background:var(--c);left:var(--x);animation:dbstars-fall 1.6s ease-out forwards;transform:rotate(var(--r))}
    #dbstars-panel.won #dbstars-box{background:linear-gradient(#fff9bd,#ffc857)}
    @keyframes dbstars-drop{from{transform:translateY(-100px) rotate(-35deg) scale(1.8);opacity:0}70%{transform:translateY(6px)}to{transform:translateY(0);opacity:1}}
    @keyframes dbstars-fall{to{transform:translateY(95vh) rotate(560deg);opacity:0}}
    @keyframes dbstars-pop{0%{opacity:0;transform:scale(.3) rotate(-9deg)}15%{opacity:1;transform:scale(1.15) rotate(3deg)}35%{transform:scale(1)}78%{opacity:1}100%{opacity:0;transform:translateY(-24px)}}
    @media(max-height:650px){#dbstars-panel{justify-content:flex-start}#dbstars-box{min-height:160px;flex-shrink:0}#dbstars-top h2{font-size:36px}}
    @media(max-width:520px){#dbstars-panel{justify-content:center;gap:12px}#dbstars-grades{gap:5px}#dbstars-box{height:26vh;min-height:170px}#dbstars-display{font-size:clamp(38px,10vw,55px)}}
    @media(prefers-reduced-motion:reduce){#dbstars-panel *{animation:none!important}}
  `;
  document.head.appendChild(style);
  const chip = document.createElement("button");
  chip.id = "dbstars-chip"; chip.type="button"; chip.setAttribute("aria-haspopup","dialog");chip.setAttribute("aria-expanded","false");chip.setAttribute("aria-label","Open class stars");
  const panel = document.createElement("section");
  panel.id = "dbstars-panel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Class stars");
  panel.innerHTML = `
    <div id="dbstars-top"><h2>⭐ STARS</h2><button id="dbstars-close" aria-label="Close stars" type="button">×</button></div>
    <div id="dbstars-grades" aria-label="Choose band class">
      <button data-stars-grade="6" aria-pressed="true">6TH</button><button data-stars-grade="7" aria-pressed="false">7TH</button><button data-stars-grade="8" aria-pressed="false">8TH</button>
    </div>
    <div id="dbstars-box"><div id="dbstars-display" aria-label="Stars earned"></div><div id="dbstars-flash" aria-hidden="true"></div><div id="dbstars-burst"></div></div>
    <div id="dbstars-reward" aria-live="polite"></div>
    <button id="dbstars-add" type="button">★ DROP IN A STAR</button>
    <div id="dbstars-tools"><button id="dbstars-undo" type="button">↶ UNDO</button><button id="dbstars-reset" type="button">RESET STARS</button></div>
  `;
  document.body.append(chip,panel);
  const $ = id => panel.querySelector("#"+id);
  let lastAdded = -1;
  function close() {
    clearTimeout(closeTimer);
    panel.hidden = true;
    chip.setAttribute("aria-expanded","false");
    chip.focus({preventScroll:true});
  }
  function scheduleClose(ms = AUTO_CLOSE_MS) {
    clearTimeout(closeTimer);
    if (!panel.hidden) closeTimer = setTimeout(close, ms);
  }
  function open() {
    panel.hidden = false;
    chip.setAttribute("aria-expanded","true");
    draw();
    scheduleClose(12000);
  }
  function draw() {
    const n = count();
    chip.innerHTML = '<span class="dbstars-big">★</span>STARS<br>'+n+'/5';
    $("dbstars-display").innerHTML = Array.from({length:5},(_,i)=>'<span class="'+(i<n?'filled':'empty')+(i===lastAdded?' just-added':'')+'">★</span>').join("");
    $("dbstars-display").setAttribute("aria-label",n+" of 5 stars earned");
    $("dbstars-reward").textContent = n===5?"🎉 EARLY PACK-UP UNLOCKED!":n+" / 5 — FIVE STARS = EARLY PACK-UP";
    $("dbstars-add").disabled=n===5;
    $("dbstars-undo").disabled=n===0;
    panel.classList.toggle("won",n===5);
    panel.querySelectorAll("[data-stars-grade]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.starsGrade===grade)));
    lastAdded=-1;
  }
  function chime(won) {
    try {
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      const ctx=new C(); const notes=won?[523,659,784,1047]:[784,988];
      notes.forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+.02+i*.11;o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.3);});
      setTimeout(()=>ctx.close().catch(()=>{}),1100);
    } catch {}
  }
  function celebrate(won) {
    const burst=$("dbstars-burst");burst.innerHTML="";
    const flash=$("dbstars-flash");
    flash.textContent=won?"🎉 EARLY PACK-UP!":"★ STAR EARNED! ★";
    flash.classList.remove("active");
    void flash.offsetWidth;
    flash.classList.add("active");
    for(let i=0;i<(won?75:26);i++){const p=document.createElement("i");p.style.setProperty("--x",Math.random()*100+"%");p.style.setProperty("--r",Math.random()*360+"deg");p.style.setProperty("--c",["#ff6392","#5ccbee","#ffda42","#8cd66d"][i%4]);p.style.animationDelay=Math.random()*.4+"s";burst.appendChild(p);}
    setTimeout(()=>{burst.innerHTML="";flash.classList.remove("active");},2200);
  }
  chip.addEventListener("click",()=>panel.hidden?open():close());
  $("dbstars-close").addEventListener("click",close);
  panel.querySelectorAll("[data-stars-grade]").forEach(b=>b.addEventListener("click",()=>{grade=b.dataset.starsGrade;draw();scheduleClose();}));
  $("dbstars-add").addEventListener("click",()=>{const n=count();if(n>=5)return;lastAdded=n;save(n+1);draw();chime(n+1===5);celebrate(n+1===5);scheduleClose(n+1===5?10000:AUTO_CLOSE_MS);});
  $("dbstars-undo").addEventListener("click",()=>{save(count()-1);draw();scheduleClose();});
  $("dbstars-reset").addEventListener("click",()=>{save(0);$("dbstars-burst").innerHTML="";draw();scheduleClose();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)close();});
  draw();
})();