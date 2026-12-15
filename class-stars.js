/* Derby Stars: five quick class-earned stars unlock early pack-up. */
(() => {
  "use strict";
  if (document.getElementById("dbstars-chip")) return;
  const KEY = "derby-rehearsal-stars-v1";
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
    #dbstars-panel{position:fixed;z-index:2147483604;left:10px;bottom:max(92px,calc(env(safe-area-inset-bottom) + 92px));width:min(348px,calc(100vw - 20px));border:3px solid #111;background:#fff7da;color:#111;box-shadow:7px 7px 0 #111;padding:13px;font-family:ui-monospace,monospace;text-align:center}
    #dbstars-panel[hidden]{display:none!important}
    #dbstars-top{display:flex;justify-content:space-between;align-items:center;text-align:left}
    #dbstars-top h2{font:950 24px/1 ui-monospace,monospace;margin:0}
    #dbstars-close{font-size:25px!important;padding:0 7px!important;border:0!important;background:transparent!important;box-shadow:none!important}
    #dbstars-panel button{cursor:pointer;font:900 12px ui-monospace,monospace;border:2px solid #111;padding:9px;background:#fff}
    #dbstars-grades{display:flex;gap:5px;margin:12px 0}
    #dbstars-grades button{flex:1}
    #dbstars-grades button[aria-pressed="true"]{background:#191919;color:#fff}
    #dbstars-box{height:120px;position:relative;overflow:hidden;border:3px solid #111;background:linear-gradient(#fff0b8,#f6bc56);margin-bottom:10px;border-radius:5px;display:flex;align-items:center;justify-content:center}
    #dbstars-box::before{content:"";position:absolute;bottom:12px;width:68%;height:40px;border:4px solid #7c4b1b;border-top:9px solid #5b3411;border-radius:4px;background:#b56c29;box-shadow:inset 0 8px #d98d36}
    #dbstars-display{position:relative;z-index:1;display:flex;gap:4px;margin-bottom:30px;font-size:32px;filter:drop-shadow(1px 2px 0 #654)}
    #dbstars-display span.empty{color:#fff9e5;opacity:.8;text-shadow:0 0 2px #915f20}
    #dbstars-display span.filled{color:#ffd319;text-shadow:1px 2px #915f20}
    #dbstars-display span.just-added{animation:dbstars-drop .6s cubic-bezier(.22,1.45,.6,1)}
    #dbstars-reward{font-size:13px;font-weight:900;margin:8px 0 12px;min-height:30px}
    #dbstars-add{width:100%;background:#ffd448!important;font-size:17px!important;padding:12px!important;box-shadow:3px 3px 0 #111}
    #dbstars-add:disabled{opacity:.5;cursor:default}
    #dbstars-tools{display:flex;gap:8px;margin-top:10px}
    #dbstars-tools button{flex:1;font-size:10px;background:#fff8e8}
    #dbstars-burst{position:absolute;inset:0;pointer-events:none;overflow:hidden}
    #dbstars-burst i{position:absolute;top:-20px;width:9px;height:15px;background:var(--c);left:var(--x);animation:dbstars-fall 1.6s ease-out forwards;transform:rotate(var(--r))}
    #dbstars-panel.won #dbstars-box{background:linear-gradient(#fff9bd,#ffc857)}
    @keyframes dbstars-drop{from{transform:translateY(-100px) rotate(-35deg) scale(1.8);opacity:0}70%{transform:translateY(6px)}to{transform:translateY(0);opacity:1}}
    @keyframes dbstars-fall{to{transform:translateY(190px) rotate(560deg);opacity:0}}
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
    <div id="dbstars-box"><div id="dbstars-display" aria-label="Stars earned"></div><div id="dbstars-burst"></div></div>
    <div id="dbstars-reward" aria-live="polite"></div>
    <button id="dbstars-add" type="button">★ DROP IN A STAR</button>
    <div id="dbstars-tools"><button id="dbstars-undo" type="button">↶ UNDO</button><button id="dbstars-reset" type="button">RESET STARS</button></div>
  `;
  document.body.append(chip,panel);
  const $ = id => panel.querySelector("#"+id);
  let lastAdded = -1;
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
  function celebrate() {
    const burst=$("dbstars-burst");burst.innerHTML="";
    for(let i=0;i<30;i++){const p=document.createElement("i");p.style.setProperty("--x",Math.random()*100+"%");p.style.setProperty("--r",Math.random()*360+"deg");p.style.setProperty("--c",["#ff6392","#5ccbee","#ffda42","#8cd66d"][i%4]);p.style.animationDelay=Math.random()*.4+"s";burst.appendChild(p);}
    setTimeout(()=>{burst.innerHTML=""},2200);
  }
  chip.addEventListener("click",()=>{panel.hidden=!panel.hidden;chip.setAttribute("aria-expanded",String(!panel.hidden));draw();});
  $("dbstars-close").addEventListener("click",()=>{panel.hidden=true;chip.setAttribute("aria-expanded","false");chip.focus();});
  panel.querySelectorAll("[data-stars-grade]").forEach(b=>b.addEventListener("click",()=>{grade=b.dataset.starsGrade;draw();}));
  $("dbstars-add").addEventListener("click",()=>{const n=count();if(n>=5)return;lastAdded=n;save(n+1);draw();chime(n+1===5);if(n+1===5)celebrate();});
  $("dbstars-undo").addEventListener("click",()=>{save(count()-1);draw();});
  $("dbstars-reset").addEventListener("click",()=>{save(0);$("dbstars-burst").innerHTML="";draw();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){panel.hidden=true;chip.setAttribute("aria-expanded","false");}});
  draw();
})();