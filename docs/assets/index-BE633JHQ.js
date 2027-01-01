(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})(),window.firebase.apps.length?window.firebase.app():window.firebase.initializeApp({apiKey:`AIzaSyB_B7TKWt25yTegm1HTTWIDnFn1ffdlgaE`,authDomain:`to-do-calendar-d8cad.firebaseapp.com`,projectId:`to-do-calendar-d8cad`,storageBucket:`to-do-calendar-d8cad.firebasestorage.app`,messagingSenderId:`896360154350`,appId:`1:896360154350:web:b1572df5f475ebb70e9fff`});var e=window.firebase.auth(),t=window.firebase.firestore();function n(t){t.innerHTML=`
    <form class="auth-form" id="loginForm">
      <div class="auth-error" id="loginError"></div>
      <input class="input" type="email" id="loginEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="loginPassword" placeholder="Password" required minlength="6" autocomplete="current-password">
      <a href="#" class="auth-link" id="forgotLink">Forgot password?</a>
      <button class="btn btn-primary" type="submit" id="loginBtn">Login</button>
    </form>`;let n=t.querySelector(`#loginForm`),i=t.querySelector(`#loginError`),a=t.querySelector(`#loginBtn`);n.addEventListener(`submit`,async n=>{n.preventDefault(),i.textContent=``,i.style.color=``,a.disabled=!0,a.textContent=`Signing in...`;try{await e.signInWithEmailAndPassword(t.querySelector(`#loginEmail`).value.trim(),t.querySelector(`#loginPassword`).value)}catch(e){i.textContent=r(e.code),a.disabled=!1,a.textContent=`Login`}}),t.querySelector(`#forgotLink`).addEventListener(`click`,async n=>{n.preventDefault();let a=t.querySelector(`#loginEmail`).value.trim();if(!a)i.textContent=`Enter your email first.`;else try{await e.sendPasswordResetEmail(a),i.style.color=`var(--success)`,i.textContent=`Reset link sent to your email.`}catch(e){i.textContent=r(e.code)}})}function r(e){return{"auth/invalid-email":`Invalid email.`,"auth/user-not-found":`No account with that email.`,"auth/wrong-password":`Wrong password.`,"auth/invalid-credential":`Invalid email or password.`,"auth/email-already-in-use":`Email already registered.`,"auth/weak-password":`Password too short.`,"auth/too-many-requests":`Too many attempts. Try later.`,"auth/network-request-failed":`Network error.`}[e]||`Something went wrong.`}function i(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function a(){return i(new Date)}var o=null;function s(e,t=`info`,n=3e3){let r=(o||(o=document.createElement(`div`),o.className=`toast-wrap`,document.body.appendChild(o)),o),i=document.createElement(`div`);i.className=`toast ${t}`,i.textContent=e,r.appendChild(i),setTimeout(()=>i.remove(),n)}var c=new Date().getFullYear(),l=new Date().getMonth(),u=a(),d=`calendar`,f=()=>t.collection(`users`).doc(e.currentUser.uid).collection(`tasks`),p=[`JANUARY`,`FEBRUARY`,`MARCH`,`APRIL`,`MAY`,`JUNE`,`JULY`,`AUGUST`,`SEPTEMBER`,`OCTOBER`,`NOVEMBER`,`DECEMBER`],m=[`ஜனவரி`,`பிப்ரவரி`,`மார்ச்`,`ஏப்ரல்`,`மே`,`ஜூன்`,`ஜூலை`,`ஆகஸ்ட்`,`செப்டம்பர்`,`அக்டோபர்`,`நவம்பர்`,`டிசம்பர்`],h=[`திங்கள்`,`செவ்வாய்`,`புதன்`,`வியாழன்`,`வெள்ளி`,`சனி`,`ஞாயிறு`],g=[`MON`,`TUE`,`WED`,`THU`,`FRI`,`SAT`,`SUN`],_=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

.calendar-page {
  --ink: #010001;
  --panel: #133336;
  --panel-2: #184147;
  --line: #285F6B;
  --accent: #367D8A;
  --white: #FFFFFF;
  --muted: rgba(255, 255, 255, 0.68);
  --dim: rgba(255, 255, 255, 0.42);

  background: var(--ink);
  color: var(--white);
  min-height: 100vh;
  font-family: 'Inter', -apple-system, sans-serif;
  background-image: radial-gradient(ellipse at 50% 0%, rgba(54,125,138,0.28) 0%, rgba(1,0,1,0) 60%);
  padding-bottom: 48px;
}
.calendar-page * { box-sizing: border-box; }

.cal-top {
  border-bottom: 1px solid var(--line);
  padding: 18px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: rgba(1,0,1,0.85);
  backdrop-filter: blur(8px);
}
.cal-brand { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 600; letter-spacing: 4px; line-height: 1; }
.cal-brand small { display: block; font-family: 'Inter', sans-serif; font-size: 9px; letter-spacing: 3px; color: var(--accent); margin-top: 4px; font-weight: 500; }
.cal-btn { background: transparent; color: var(--white); border: 1px solid var(--accent); padding: 8px 18px; font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: 0.2s; border-radius: 2px; }
.cal-btn:hover { background: var(--accent); color: var(--ink); }
.cal-btn-solid { background: var(--accent); color: var(--white); border-color: var(--accent); }
.cal-btn-solid:hover { background: var(--white); color: var(--ink); border-color: var(--white); }

.cal-wrap { max-width: 1120px; margin: 0 auto; padding: 28px 20px 0; }

.cal-month { display: flex; justify-content: space-between; align-items: flex-end; padding: 0 4px 18px; border-bottom: 1px solid var(--line); flex-wrap: wrap; gap: 16px; }
.cal-month-title { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.cal-month-title .en { font-family: 'Cormorant Garamond', serif; font-size: 38px; font-weight: 600; letter-spacing: 5px; line-height: 1; }
.cal-month-title .ta { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-style: italic; color: var(--accent); line-height: 1; }
.cal-month-title .yr { font-size: 12px; letter-spacing: 3px; color: var(--dim); margin-left: 4px; }
.cal-nav { display: flex; gap: 8px; }

.cal-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); border-bottom: 1px solid var(--line); background: var(--panel); margin-top: 2px; }
.cal-weekday { text-align: center; padding: 11px 4px; line-height: 1.25; border-right: 1px solid rgba(40,95,107,0.45); }
.cal-weekday:last-child { border-right: none; }
.cal-weekday .ta { display: block; font-size: 11px; font-weight: 500; color: var(--white); white-space: nowrap; }
.cal-weekday .en { display: block; font-size: 8px; letter-spacing: 2px; color: var(--accent); margin-top: 3px; font-weight: 600; }

.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; padding: 14px 0 0; }
.cal-cell {
  background: var(--panel);
  border: 1px solid rgba(40,95,107,0.7);
  border-radius: 5px;
  min-height: 108px;
  padding: 10px 10px 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  transition: 0.25s ease;
  user-select: none;
  overflow: hidden;
}
.cal-cell:hover {
  background: var(--panel-2);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.45);
}
.cal-cell.empty { background: transparent; border: 1px dashed rgba(40,95,107,0.28); cursor: default; pointer-events: none; }

/* LEVEL 2: Full day complete — strong teal/gold glow + sparkles */
.cal-cell.all-done {
  background: linear-gradient(145deg, #133336, #1f5c66);
  border-color: #56d6e6;
  box-shadow: 0 0 18px rgba(54, 216, 230, 0.55), inset 0 0 14px rgba(86, 214, 230, 0.3);
  animation: fullGlow 2.6s ease-in-out infinite;
}
.cal-cell.all-done .cal-cell-num {
  color: #ffffff;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
}
.cal-cell.all-done .cal-cell-count {
  background: #ffffff;
  color: #010001;
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255,255,255,0.6);
}
.cal-sparkle {
  position: absolute;
  pointer-events: none;
  font-size: 12px;
  color: #ffffff;
  text-shadow: 0 0 8px #7ceeff, 0 0 14px #ffd700;
  animation: twinkle 2.4s ease-in-out infinite;
  opacity: 0.9;
}
.cal-sparkle.s1 { top: 6px; right: 28px; animation-delay: 0s; }
.cal-sparkle.s2 { bottom: 14px; right: 10px; animation-delay: 0.8s; font-size: 10px; }
.cal-sparkle.s3 { top: 42%; left: 8px; animation-delay: 1.5s; font-size: 9px; }

@keyframes fullGlow {
  0%, 100% {
    box-shadow: 0 0 14px rgba(54, 216, 230, 0.45), inset 0 0 12px rgba(86, 214, 230, 0.25);
    border-color: #56d6e6;
  }
  50% {
    box-shadow: 0 0 26px rgba(120, 240, 255, 0.85), 0 0 40px rgba(255, 215, 0, 0.28), inset 0 0 18px rgba(120, 240, 255, 0.45);
    border-color: #aef7ff;
  }
}
@keyframes twinkle {
  0%, 100% { transform: scale(0.75) rotate(0deg); opacity: 0.35; }
  50% { transform: scale(1.25) rotate(20deg); opacity: 1; }
}

/* LEVEL 1: Partial day — small glow + tiny pulse */
.cal-cell.partial-done {
  border-color: #3e9aa8;
  box-shadow: 0 0 10px rgba(54, 125, 138, 0.45), inset 0 0 8px rgba(54, 125, 138, 0.18);
  animation: softPulse 3s ease-in-out infinite;
}
.cal-cell.partial-done .cal-cell-count {
  background: rgba(54, 125, 138, 0.55);
  border-color: #56d6e6;
  color: #ffffff;
}
@keyframes softPulse {
  0%, 100% { box-shadow: 0 0 8px rgba(54, 125, 138, 0.35); }
  50% { box-shadow: 0 0 15px rgba(86, 214, 230, 0.65); }
}

/* Missed tasks on a past date — subtle warning ring */
.cal-cell.has-missed {
  border-color: rgba(255, 110, 110, 0.65);
}
.cal-cell.has-missed .cal-cell-count {
  border-color: rgba(255, 110, 110, 0.8);
  color: #ffd5d5;
}

.cal-cell.today { border-color: var(--white); box-shadow: inset 0 0 0 1px var(--white); }
.cal-cell.selected { background: var(--panel-2); border-color: var(--white); }

.cal-cell-top { display: flex; justify-content: space-between; align-items: center; min-height: 18px; position: relative; z-index: 2; }
.cal-cell-dayname { font-size: 8px; letter-spacing: 1.8px; color: var(--accent); font-weight: 600; text-transform: uppercase; white-space: nowrap; }
.cal-cell-count { font-size: 9px; font-weight: 600; letter-spacing: 0.5px; color: var(--white); background: rgba(1,0,1,0.55); border: 1px solid var(--line); padding: 1px 6px; border-radius: 20px; white-space: nowrap; transition: 0.25s; }
.cal-cell-num { font-family: 'Cormorant Garamond', serif; font-size: 38px; font-weight: 500; color: var(--white); line-height: 1; margin: 2px 0; position: relative; z-index: 2; }
.cal-cell-foot { font-size: 8px; letter-spacing: 1.6px; color: var(--dim); text-transform: uppercase; white-space: nowrap; position: relative; z-index: 2; }

/* ===== DAY TASKS PAGE ===== */
.day-wrap { max-width: 760px; margin: 0 auto; padding: 32px 20px 0; }
.day-back-row { margin-bottom: 24px; }
.day-hero { border-bottom: 1px solid var(--line); padding-bottom: 22px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; }
.day-hero-kicker { font-size: 10px; letter-spacing: 3px; color: var(--accent); text-transform: uppercase; font-weight: 600; margin-bottom: 6px; }
.day-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 600; letter-spacing: 1px; line-height: 1.1; }
.day-progress { text-align: right; }
.day-progress .num { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 600; line-height: 1; color: var(--white); }
.day-progress .lbl { font-size: 9px; letter-spacing: 2px; color: var(--accent); text-transform: uppercase; }

.day-add-box { display: flex; gap: 10px; margin-bottom: 24px; }
.day-input { flex: 1; background: var(--panel); border: 1px solid var(--line); color: var(--white); padding: 12px 16px; font-size: 13px; border-radius: 3px; }
.day-input:focus { outline: none; border-color: var(--accent); }
.day-input::placeholder { color: var(--dim); }

.day-list { display: flex; flex-direction: column; gap: 10px; }
.day-task-card { background: var(--panel); border: 1px solid rgba(40,95,107,0.75); border-radius: 4px; padding: 15px 18px; display: flex; align-items: center; justify-content: space-between; gap: 14px; transition: 0.18s; }
.day-task-card:hover { border-color: var(--accent); }
.day-task-card.is-done { background: rgba(54,125,138,0.18); border-color: var(--accent); }
.day-task-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
.day-check { width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid var(--accent); background: var(--ink); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 12px; cursor: pointer; flex-shrink: 0; transition: 0.18s; }
.day-check:hover { border-color: var(--white); }
.day-check.done { background: var(--white); color: var(--ink); border-color: var(--white); }
.day-task-text { font-size: 14px; font-weight: 400; color: var(--white); word-break: break-word; }
.day-task-card.is-done .day-task-text { text-decoration: line-through; color: var(--muted); }
.day-task-actions { display: flex; align-items: center; gap: 8px; }
.day-del { background: transparent; border: 1px solid rgba(255,255,255,0.18); color: var(--muted); padding: 5px 10px; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; border-radius: 2px; }
.day-del:hover { border-color: #ff6b6b; color: #ff6b6b; }
.day-empty { text-align: center; padding: 48px 20px; border: 1px dashed var(--line); border-radius: 4px; color: var(--dim); }
.day-empty .big { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: var(--white); margin-bottom: 6px; }
.day-future-note { background: rgba(54,125,138,0.18); border: 1px solid var(--line); padding: 10px 14px; font-size: 12px; color: var(--muted); border-radius: 4px; margin-bottom: 16px; }

@media (max-width: 760px) {
  .cal-top { padding: 14px 16px; }
  .cal-wrap, .day-wrap { padding: 18px 12px 0; }
  .cal-month-title .en { font-size: 26px; letter-spacing: 3px; }
  .cal-month-title .ta { font-size: 16px; }
  .cal-grid { gap: 4px; }
  .cal-cell { min-height: 74px; padding: 6px; }
  .cal-cell-num { font-size: 24px; }
  .cal-cell-dayname { display: none; }
  .cal-cell-foot { display: none; }
  .cal-weekday .ta { font-size: 9px; }
  .cal-weekday .en { font-size: 7px; }
  .day-hero-title { font-size: 26px; }
}
`;async function v(e){(function(){let e=document.getElementById(`cal-styles`);e||(e=document.createElement(`style`),e.id=`cal-styles`,document.head.appendChild(e)),e.textContent=_})(),e.innerHTML=`<div class="calendar-page" id="calRoot"></div>`,await y(),b()}async function y(){let e=await f().orderBy(`createdAt`,`asc`).get();window.__allTasks=e.docs.map(e=>({id:e.id,...e.data()}))}function b(){let t=document.getElementById(`calRoot`);t&&(d===`day`?function(t){let n=a(),r=u>n,o=new Date(u+`T00:00:00`),c=o.toLocaleDateString(`en-US`,{weekday:`long`}),l=o.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`}),p=(window.__allTasks||[]).filter(e=>(e.createdDate||i(new Date(e.createdAt||Date.now())))<=u),m=p.filter(e=>e.completions&&e.completions[u]).length,h=p.length===0?`<div class="day-empty"><div class="big">No tasks for this day</div><div>Add your first task above.</div></div>`:p.map(e=>{let t=!!(e.completions&&e.completions[u]);return`
          <div class="day-task-card ${t?`is-done`:``}">
            <div class="day-task-left">
              <button class="day-check ${t?`done`:``}" data-toggle="${e.id}" ${r?`disabled`:``}>${t?`✓`:``}</button>
              <span class="day-task-text">${function(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e])}(e.text)}</span>
            </div>
            <div class="day-task-actions">
              <button class="day-del" data-del="${e.id}">Delete</button>
            </div>
          </div>
        `}).join(``);t.innerHTML=`
    <div class="cal-top">
      <div class="cal-brand">TO-DO<small>DAY TASKS</small></div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>
    <div class="day-wrap">
      <div class="day-back-row"><button class="cal-btn" id="backBtn">← Back to Calendar</button></div>
      <div class="day-hero">
        <div>
          <div class="day-hero-kicker">${c}</div>
          <div class="day-hero-title">${l}</div>
        </div>
        <div class="day-progress">
          <div class="num">${m}/${p.length}</div>
          <div class="lbl">Completed</div>
        </div>
      </div>
      ${r?`<div class="day-future-note">Future date — you can plan tasks now.</div>`:``}
      <div class="day-add-box">
        <input class="day-input" id="dayTaskInput" placeholder="Add a task for ${l}..." maxlength="100" />
        <button class="cal-btn cal-btn-solid" id="dayAddBtn">Add Task</button>
      </div>
      <div class="day-list">${h}</div>
    </div>
  `,t.querySelector(`#logoutBtn`).addEventListener(`click`,()=>e.signOut()),t.querySelector(`#backBtn`).addEventListener(`click`,()=>{d=`calendar`,b()});let g=t.querySelector(`#dayTaskInput`),_=t.querySelector(`#dayAddBtn`),v=async()=>{let e=g.value.trim();if(!e)return s(`Enter a task first`,`error`);if(e.length>100)return s(`Max 100 characters`,`error`);let t={text:e,createdDate:u,completions:{},createdAt:Date.now()},n=await f().add(t);window.__allTasks=window.__allTasks||[],window.__allTasks.push({id:n.id,...t}),s(`Task added`,`success`),b()};_.addEventListener(`click`,v),g.addEventListener(`keypress`,e=>{e.key===`Enter`&&v()}),t.querySelectorAll(`[data-toggle]`).forEach(e=>e.addEventListener(`click`,()=>x(e.dataset.toggle))),t.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,()=>S(e.dataset.del)))}(t):function(t){let n=a(),r=window.__allTasks||[];t.innerHTML=`
    <div class="cal-top">
      <div class="cal-brand">TO-DO<small>MONTHLY CALENDAR</small></div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>
    <div class="cal-wrap">
      <div class="cal-month">
        <div class="cal-month-title">
          <span class="en">${p[l]}</span>
          <span class="ta">${m[l]}</span>
          <span class="yr">${c}</span>
        </div>
        <div class="cal-nav">
          <button class="cal-btn" id="prevMonth">‹ Prev</button>
          <button class="cal-btn" id="todayBtn">Today</button>
          <button class="cal-btn" id="nextMonth">Next ›</button>
        </div>
      </div>
      <div class="cal-weekdays">
        ${g.map((e,t)=>`<div class="cal-weekday"><span class="ta">${h[t]}</span><span class="en">${e}</span></div>`).join(``)}
      </div>
      <div class="cal-grid" id="dateGrid"></div>
    </div>
  `;let o=t.querySelector(`#dateGrid`),s=new Date(c,l,1).getDay();s=s===0?6:s-1;let f=new Date(c,l+1,0).getDate(),_=``;for(let e=0;e<s;e++)_+=`<div class="cal-cell empty"></div>`;for(let e=1;e<=f;e++){let t=`${c}-${String(l+1).padStart(2,`0`)}-${String(e).padStart(2,`0`)}`,a=new Date(c,l,e),o=a.getDay()===0?6:a.getDay()-1,s=r.filter(e=>(e.createdDate||i(new Date(e.createdAt||Date.now())))<=t),d=s.length,f=s.filter(e=>e.completions&&e.completions[t]).length,p=t<n,m=d>0&&f===d,h=d>0&&f>0&&f<d,v=p&&d>0&&f<d,y=[`cal-cell`];t===n&&y.push(`today`),t===u&&y.push(`selected`),m?y.push(`all-done`):h&&y.push(`partial-done`),v&&y.push(`has-missed`);let b=d>0?`<span class="cal-cell-count">${f}/${d}</span>`:``,x=``;m&&(x=`<span class="cal-sparkle s1">✦</span><span class="cal-sparkle s2">✧</span><span class="cal-sparkle s3">✨</span>`),_+=`
      <div class="${y.join(` `)}" data-date="${t}">
        ${x}
        <div class="cal-cell-top">
          <span class="cal-cell-dayname">${g[o]}</span>
          ${b}
        </div>
        <div class="cal-cell-num">${e}</div>
        <div class="cal-cell-foot">${m?`COMPLETE ✦`:t===n?`TODAY`:`VIEW TASKS`}</div>
      </div>
    `}o.innerHTML=_,o.querySelectorAll(`.cal-cell[data-date]`).forEach(e=>{e.addEventListener(`click`,()=>{u=e.dataset.date,d=`day`,b()})}),t.querySelector(`#logoutBtn`).addEventListener(`click`,()=>e.signOut()),t.querySelector(`#prevMonth`).addEventListener(`click`,()=>C(-1)),t.querySelector(`#nextMonth`).addEventListener(`click`,()=>C(1)),t.querySelector(`#todayBtn`).addEventListener(`click`,()=>{let e=new Date;c=e.getFullYear(),l=e.getMonth(),u=a(),b()})}(t))}async function x(e){if(u>a())return s(`Cannot complete a future date`,`error`);let t=(window.__allTasks||[]).find(t=>t.id===e);if(!t)return;t.completions=t.completions||{};let n=!!t.completions[u];n?delete t.completions[u]:t.completions[u]=!0,b();try{await f().doc(e).update({completions:t.completions})}catch{n?t.completions[u]=!0:delete t.completions[u],b(),s(`Could not save`,`error`)}}async function S(e){let t=(window.__allTasks||[]).find(t=>t.id===e);t&&await function(e){return new Promise(t=>{let n=document.createElement(`div`);n.className=`modal-backdrop`,n.innerHTML=`
      <div class="modal">
        <h3>Confirm</h3>
        <p style="color:var(--text-dim);margin-bottom:20px;">${e}</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="btn btn-ghost" data-a="no">Cancel</button>
          <button class="btn btn-danger" data-a="yes">Confirm</button>
        </div>
      </div>`,document.body.appendChild(n),n.addEventListener(`click`,e=>{let r=e.target.dataset.a;(r===`yes`||r===`no`)&&(n.remove(),t(r===`yes`)),e.target===n&&(n.remove(),t(!1))})})}(`Delete "${t.text}"?`)&&(await f().doc(e).delete(),window.__allTasks=(window.__allTasks||[]).filter(t=>t.id!==e),b())}function C(e){(l+=e)<0&&(l=11,c--),l>11&&(l=0,c++),b()}var w=document.getElementById(`app`);e.onAuthStateChanged(i=>{i?function(e,t){v(e)}(w,i):function(i){i.innerHTML=`
    <div class="auth-page">
      <div class="auth-card">
        <h1>to-do</h1>
        <p class="sub">Sign in to track your tasks</p>
        <div class="auth-tabs">
          <button class="active" data-tab="login">Login</button>
          <button data-tab="signup">Sign up</button>
        </div>
        <div id="auth-body"></div>
      </div>
    </div>`;let a=i.querySelector(`#auth-body`),o=i.querySelectorAll(`.auth-tabs button`);o.forEach(i=>i.addEventListener(`click`,()=>{o.forEach(e=>e.classList.remove(`active`)),i.classList.add(`active`),i.dataset.tab===`login`?n(a):function(n){n.innerHTML=`
    <form class="auth-form" id="signupForm">
      <div class="auth-error" id="signupError"></div>
      <input class="input" type="text" id="signupName" placeholder="Display name" required minlength="2" maxlength="20" autocomplete="off">
      <input class="input" type="email" id="signupEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="signupPassword" placeholder="Password (min 6)" required minlength="6" autocomplete="new-password">
      <input class="input" type="password" id="signupConfirm" placeholder="Confirm password" required minlength="6" autocomplete="new-password">
      <button class="btn btn-primary" type="submit" id="signupBtn">Create account</button>
    </form>`;let i=n.querySelector(`#signupForm`),a=n.querySelector(`#signupError`),o=n.querySelector(`#signupBtn`);i.addEventListener(`submit`,async i=>{i.preventDefault(),a.textContent=``;let s=n.querySelector(`#signupName`).value.trim(),c=n.querySelector(`#signupEmail`).value.trim(),l=n.querySelector(`#signupPassword`).value,u=n.querySelector(`#signupConfirm`).value;if(!/^[a-zA-Z0-9_ ]+$/.test(s))a.textContent=`Use letters, numbers, spaces, underscore only.`;else if(l!==u)a.textContent=`Passwords do not match.`;else{o.disabled=!0,o.textContent=`Creating...`;try{let n=await e.createUserWithEmailAndPassword(c,l);await t.collection(`users`).doc(n.user.uid).set({email:c,displayName:s,createdAt:Date.now(),updatedAt:Date.now()},{merge:!0})}catch(e){a.textContent=r(e.code),o.disabled=!1,o.textContent=`Create account`}}})}(a)})),n(a)}(w)});