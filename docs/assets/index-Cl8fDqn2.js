(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})(),window.firebase.apps.length?window.firebase.app():window.firebase.initializeApp({apiKey:`AIzaSyB_B7TKWt25yTegm1HTTWIDnFn1ffdlgaE`,authDomain:`to-do-calendar-d8cad.firebaseapp.com`,projectId:`to-do-calendar-d8cad`,storageBucket:`to-do-calendar-d8cad.firebasestorage.app`,messagingSenderId:`896360154350`,appId:`1:896360154350:web:b1572df5f475ebb70e9fff`});var e=window.firebase.auth(),t=window.firebase.firestore();function n(t){t.innerHTML=`
    <form class="auth-form" id="loginForm">
      <div class="auth-error" id="loginError"></div>
      <input class="input" type="email" id="loginEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="loginPassword" placeholder="Password" required minlength="6" autocomplete="current-password">
      <a href="#" class="auth-link" id="forgotLink">Forgot password?</a>
      <button class="btn btn-primary" type="submit" id="loginBtn">Login</button>
    </form>`;let n=t.querySelector(`#loginForm`),i=t.querySelector(`#loginError`),a=t.querySelector(`#loginBtn`);n.addEventListener(`submit`,async n=>{n.preventDefault(),i.textContent=``,i.style.color=``,a.disabled=!0,a.textContent=`Signing in...`;try{await e.signInWithEmailAndPassword(t.querySelector(`#loginEmail`).value.trim(),t.querySelector(`#loginPassword`).value)}catch(e){i.textContent=r(e.code),a.disabled=!1,a.textContent=`Login`}}),t.querySelector(`#forgotLink`).addEventListener(`click`,async n=>{n.preventDefault();let a=t.querySelector(`#loginEmail`).value.trim();if(!a)i.textContent=`Enter your email first.`;else try{await e.sendPasswordResetEmail(a),i.style.color=`var(--success)`,i.textContent=`Reset link sent to your email.`}catch(e){i.textContent=r(e.code)}})}function r(e){return{"auth/invalid-email":`Invalid email.`,"auth/user-not-found":`No account with that email.`,"auth/wrong-password":`Wrong password.`,"auth/invalid-credential":`Invalid email or password.`,"auth/email-already-in-use":`Email already registered.`,"auth/weak-password":`Password too short.`,"auth/too-many-requests":`Too many attempts. Try later.`,"auth/network-request-failed":`Network error.`}[e]||`Something went wrong.`}function i(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function a(){return i(new Date)}function o(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e])}var s=null;function c(e,t=`info`,n=3e3){let r=(s||(s=document.createElement(`div`),s.className=`toast-wrap`,document.body.appendChild(s)),s),i=document.createElement(`div`);i.className=`toast ${t}`,i.textContent=e,r.appendChild(i),setTimeout(()=>i.remove(),n)}var l=new Date().getFullYear(),u=new Date().getMonth(),d=a(),f=`calendar`,p={},m=()=>t.collection(`users`).doc(e.currentUser.uid).collection(`tasks`),h=[`JANUARY`,`FEBRUARY`,`MARCH`,`APRIL`,`MAY`,`JUNE`,`JULY`,`AUGUST`,`SEPTEMBER`,`OCTOBER`,`NOVEMBER`,`DECEMBER`],g=[`ஜனவரி`,`பிப்ரவரி`,`மார்ச்`,`ஏப்ரல்`,`மே`,`ஜூன்`,`ஜூலை`,`ஆகஸ்ட்`,`செப்டம்பர்`,`அக்டோபர்`,`நவம்பர்`,`டிசம்பர்`],_=[`திங்கள்`,`செவ்வாய்`,`புதன்`,`வியாழன்`,`வெள்ளி`,`சனி`,`ஞாயிறு`],v=[`MON`,`TUE`,`WED`,`THU`,`FRI`,`SAT`,`SUN`],y=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');

.calendar-page {
  --ink: #010001;
  --panel: #133336;
  --panel-2: #184147;
  --line: #285F6B;
  --accent: #367D8A;
  --white: #FFFFFF;
  --muted: rgba(255, 255, 255, 0.72);
  --dim: rgba(255, 255, 255, 0.45);

  background: var(--ink);
  color: var(--white);
  min-height: 100vh;
  width: 100%;
  font-family: 'Inter', -apple-system, sans-serif;
  background-image: radial-gradient(ellipse at 50% 0%, rgba(54,125,138,0.28) 0%, rgba(1,0,1,0) 60%);
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
}
.calendar-page * { box-sizing: border-box; }

.cal-top {
  border-bottom: 1px solid var(--line);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: rgba(1,0,1,0.85);
  backdrop-filter: blur(8px);
  flex-shrink: 0;
}
.cal-brand { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 700; letter-spacing: 4px; line-height: 1; }
.cal-brand small { display: block; font-family: 'Inter', sans-serif; font-size: 10px; letter-spacing: 3px; color: var(--accent); margin-top: 4px; font-weight: 600; }
.cal-btn { background: transparent; color: var(--white); border: 1px solid var(--accent); padding: 9px 18px; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: 0.2s; border-radius: 3px; }
.cal-btn:hover { background: var(--accent); color: var(--ink); }
.cal-btn-solid { background: var(--accent); color: var(--white); border-color: var(--accent); }
.cal-btn-solid:hover { background: var(--white); color: var(--ink); border-color: var(--white); }

.cal-wrap {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 16px 12px 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cal-month {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2px 14px;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
  gap: 10px;
}
.cal-month-title { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.cal-month-title .en { font-family: 'Cormorant Garamond', serif; font-size: 40px; font-weight: 700; letter-spacing: 4px; line-height: 1; }
.cal-month-title .ta { font-family: 'Cormorant Garamond', serif; font-size: 24px; font-style: italic; color: var(--accent); line-height: 1; }
.cal-month-title .yr { font-size: 14px; letter-spacing: 2px; color: var(--dim); margin-left: 4px; font-weight: 600; }
.cal-nav { display: flex; gap: 6px; }

.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid var(--line);
  background: var(--panel);
  margin-top: 2px;
}
.cal-weekday {
  text-align: center;
  padding: 10px 2px;
  line-height: 1.2;
  border-right: 1px solid rgba(40,95,107,0.45);
}
.cal-weekday:last-child { border-right: none; }
.cal-weekday .ta { display: block; font-size: 12px; font-weight: 600; color: var(--white); white-space: nowrap; }
.cal-weekday .en { display: block; font-size: 9px; letter-spacing: 1.5px; color: var(--accent); margin-top: 2px; font-weight: 700; }

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-auto-rows: minmax(0, 1fr);
  gap: 6px;
  padding: 10px 0 0;
  flex: 1;
}

.cal-cell {
  background: var(--panel);
  border: 1px solid rgba(40,95,107,0.7);
  border-radius: 6px;
  min-height: 112px;
  padding: 8px 8px 6px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  transition: 0.2s ease;
  user-select: none;
  overflow: hidden;
}
.cal-cell:hover {
  background: var(--panel-2);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.45);
}
.cal-cell.empty {
  background: transparent;
  border: 1px dashed rgba(40,95,107,0.25);
  cursor: default;
  pointer-events: none;
}

.cal-cell.all-done {
  background: linear-gradient(145deg, #133336 0%, #1e5f6b 100%);
  border-color: #7ef2ff;
  box-shadow:
    0 0 20px rgba(86, 214, 230, 0.75),
    0 0 38px rgba(255, 215, 0, 0.28),
    inset 0 0 16px rgba(126, 242, 255, 0.4);
}
.cal-cell.all-done .cal-cell-num {
  color: #ffffff;
  text-shadow: 0 0 14px rgba(255, 255, 255, 0.95), 0 0 24px rgba(126, 242, 255, 0.8);
}
.cal-cell.all-done .cal-cell-count {
  background: #ffffff;
  color: #010001;
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255,255,255,0.8);
  font-weight: 800;
}

.cal-sparkle {
  position: absolute;
  pointer-events: none;
  color: #ffffff;
  text-shadow: 0 0 8px #7ceeff, 0 0 14px #ffd700;
  line-height: 1;
  z-index: 1;
}
.cal-sparkle.s1 { top: 4px; right: 22px; font-size: 13px; }
.cal-sparkle.s2 { top: 26px; right: 6px; font-size: 10px; color: #ffe66d; }
.cal-sparkle.s3 { bottom: 18px; right: 10px; font-size: 12px; }
.cal-sparkle.s4 { top: 46%; left: 6px; font-size: 11px; color: #aef7ff; }
.cal-sparkle.s5 { bottom: 6px; left: 34%; font-size: 10px; color: #ffe66d; }
.cal-sparkle.s6 { top: 12px; left: 18px; font-size: 9px; opacity: 0.85; }

.cal-cell.partial-done {
  border-color: #46a7b5;
  box-shadow: 0 0 10px rgba(70, 167, 181, 0.45), inset 0 0 8px rgba(54, 125, 138, 0.2);
}
.cal-cell.partial-done .cal-cell-count {
  background: rgba(54, 125, 138, 0.65);
  border-color: #67d4e2;
  color: #ffffff;
}

.cal-cell.has-missed { border-color: rgba(255, 110, 110, 0.65); }
.cal-cell.has-missed .cal-cell-count { border-color: rgba(255, 110, 110, 0.8); color: #ffd5d5; }
.cal-cell.today { border-color: var(--white); box-shadow: inset 0 0 0 1.5px var(--white); }
.cal-cell.selected { background: var(--panel-2); border-color: var(--white); }

.cal-cell-top { display: flex; justify-content: space-between; align-items: center; min-height: 18px; position: relative; z-index: 2; }
.cal-cell-dayname { font-size: 9px; letter-spacing: 1.6px; color: var(--accent); font-weight: 700; text-transform: uppercase; white-space: nowrap; }
.cal-cell-count {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: var(--white);
  background: rgba(1,0,1,0.6);
  border: 1px solid var(--line);
  padding: 2px 7px;
  border-radius: 20px;
  white-space: nowrap;
}
.cal-cell-num { font-family: 'Cormorant Garamond', serif; font-size: 44px; font-weight: 700; color: var(--white); line-height: 1; margin: auto 0; position: relative; z-index: 2; }
.cal-cell-foot { font-size: 9px; letter-spacing: 1.4px; color: var(--dim); text-transform: uppercase; white-space: nowrap; position: relative; z-index: 2; font-weight: 600; }

/* ===== DAY TASKS + MEMORY NOTE PAGE ===== */
.day-wrap { width: 100%; max-width: 760px; margin: 0 auto; padding: 24px 16px 0; flex: 1; display: flex; flex-direction: column; }
.day-back-row { margin-bottom: 18px; }
.day-hero { border-bottom: 1px solid var(--line); padding-bottom: 18px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; }
.day-hero-kicker { font-size: 11px; letter-spacing: 3px; color: var(--accent); text-transform: uppercase; font-weight: 700; margin-bottom: 4px; }
.day-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; letter-spacing: 1px; line-height: 1.1; }
.day-progress { text-align: right; }
.day-progress .num { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; line-height: 1; color: var(--white); }
.day-progress .lbl { font-size: 10px; letter-spacing: 2px; color: var(--accent); text-transform: uppercase; font-weight: 600; }

.day-add-box { display: flex; gap: 8px; margin-bottom: 20px; }
.day-input { flex: 1; background: var(--panel); border: 1px solid var(--line); color: var(--white); padding: 12px 14px; font-size: 14px; border-radius: 4px; }
.day-input:focus { outline: none; border-color: var(--accent); }
.day-input::placeholder { color: var(--dim); }

.day-list { display: flex; flex-direction: column; gap: 10px; }
.day-task-card { background: var(--panel); border: 1px solid rgba(40,95,107,0.75); border-radius: 5px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.day-task-card.is-done { background: rgba(54,125,138,0.22); border-color: var(--accent); }
.day-task-left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.day-check { width: 28px; height: 28px; border-radius: 50%; border: 1.5px solid var(--accent); background: var(--ink); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 13px; cursor: pointer; flex-shrink: 0; font-weight: 700; }
.day-check.done { background: var(--white); color: var(--ink); border-color: var(--white); }
.day-task-text { font-size: 15px; color: var(--white); word-break: break-word; }
.day-task-card.is-done .day-task-text { text-decoration: line-through; color: var(--muted); }
.day-del { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: var(--muted); padding: 6px 10px; font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; cursor: pointer; border-radius: 3px; }
.day-empty { text-align: center; padding: 36px 16px; border: 1px dashed var(--line); border-radius: 5px; color: var(--dim); }
.day-empty .big { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: var(--white); margin-bottom: 4px; }

/* Memory / Note Box */
.note-box {
  margin-top: 28px;
  background: linear-gradient(145deg, #102c2f, #133336);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 18px;
}
.note-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 4px;
  color: var(--white);
}
.note-sub {
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 12px;
  font-weight: 600;
}
.note-textarea {
  width: 100%;
  min-height: 130px;
  background: var(--ink);
  border: 1px solid var(--line);
  border-radius: 4px;
  color: var(--white);
  padding: 12px 14px;
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
  font-family: inherit;
}
.note-textarea:focus { outline: none; border-color: var(--accent); }
.note-textarea::placeholder { color: var(--dim); }
.note-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
  flex-wrap: wrap;
}
.note-status {
  font-size: 11px;
  color: var(--dim);
  letter-spacing: 1px;
}

@media (max-width: 760px) {
  .calendar-page { padding-bottom: 0; }
  .cal-top { padding: 14px 14px; }
  .cal-wrap { padding: 12px 8px 0; }
  .cal-month { padding-bottom: 10px; }
  .cal-month-title .en { font-size: 32px; letter-spacing: 3px; }
  .cal-month-title .ta { font-size: 20px; }
  .cal-month-title .yr { font-size: 12px; }
  .cal-weekday { padding: 8px 1px; }
  .cal-weekday .ta { font-size: 10px; }
  .cal-weekday .en { font-size: 8px; }
  .cal-grid {
    gap: 4px;
    padding-top: 8px;
    grid-auto-rows: minmax(84px, 1fr);
    flex: 1;
  }
  .cal-cell {
    min-height: 84px;
    padding: 5px 4px 4px;
  }
  .cal-cell-dayname { display: none; }
  .cal-cell-foot { display: none; }
  .cal-cell-num { font-size: 38px; margin: auto 0; }
  .cal-cell-count {
    font-size: 14px;
    padding: 2px 8px;
    font-weight: 800;
  }
  .cal-sparkle.s1 { font-size: 11px; }
  .cal-sparkle.s2 { font-size: 9px; }
  .cal-sparkle.s3 { font-size: 10px; }
  .cal-sparkle.s4 { font-size: 9px; }
  .cal-sparkle.s5 { font-size: 8px; }
  .cal-sparkle.s6 { display: none; }
  .cal-nav .cal-btn { padding: 7px 10px; font-size: 9px; }
  .day-wrap { padding: 18px 12px 24px; }
  .day-hero-title { font-size: 28px; }
  .note-title { font-size: 20px; }
  .note-textarea { min-height: 110px; }
}
`;async function b(e){(function(){let e=document.getElementById(`cal-styles`);e||(e=document.createElement(`style`),e.id=`cal-styles`,document.head.appendChild(e)),e.textContent=y})(),e.innerHTML=`<div class="calendar-page" id="calRoot"></div>`,await x(),w()}async function x(){let e=await m().orderBy(`createdAt`,`asc`).get();window.__allTasks=e.docs.map(e=>({id:e.id,...e.data()}))}async function S(n){try{let r=await t.collection(`users`).doc(e.currentUser.uid).collection(`notes`).doc(n).get();return r.exists&&r.data().text||``}catch{return p[n]||``}}async function C(n,r){p[n]=r,await t.collection(`users`).doc(e.currentUser.uid).collection(`notes`).doc(n).set({date:n,text:r,updatedAt:Date.now()},{merge:!0})}function w(){let t=document.getElementById(`calRoot`);t&&(f===`day`?T(t):function(t){let n=a(),r=window.__allTasks||[];t.innerHTML=`
    <div class="cal-top">
      <div class="cal-brand">TO-DO<small>MONTHLY CALENDAR</small></div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>
    <div class="cal-wrap">
      <div class="cal-month">
        <div class="cal-month-title">
          <span class="en">${h[u]}</span>
          <span class="ta">${g[u]}</span>
          <span class="yr">${l}</span>
        </div>
        <div class="cal-nav">
          <button class="cal-btn" id="prevMonth">‹ Prev</button>
          <button class="cal-btn" id="todayBtn">Today</button>
          <button class="cal-btn" id="nextMonth">Next ›</button>
        </div>
      </div>
      <div class="cal-weekdays">
        ${v.map((e,t)=>`<div class="cal-weekday"><span class="ta">${_[t]}</span><span class="en">${e}</span></div>`).join(``)}
      </div>
      <div class="cal-grid" id="dateGrid"></div>
    </div>
  `;let o=t.querySelector(`#dateGrid`),s=new Date(l,u,1).getDay();s=s===0?6:s-1;let c=new Date(l,u+1,0).getDate(),p=``;for(let e=0;e<s;e++)p+=`<div class="cal-cell empty"></div>`;for(let e=1;e<=c;e++){let t=`${l}-${String(u+1).padStart(2,`0`)}-${String(e).padStart(2,`0`)}`,a=new Date(l,u,e),o=a.getDay()===0?6:a.getDay()-1,s=r.filter(e=>(e.createdDate||i(new Date(e.createdAt||Date.now())))<=t),c=s.length,f=s.filter(e=>e.completions&&e.completions[t]).length,m=t<n,h=c>0&&f===c,g=c>0&&f>0&&f<c,_=m&&c>0&&f<c,y=[`cal-cell`];t===n&&y.push(`today`),t===d&&y.push(`selected`),h?y.push(`all-done`):g&&y.push(`partial-done`),_&&y.push(`has-missed`);let b=c>0?`<span class="cal-cell-count">${f}/${c}</span>`:``,x=``;h&&(x=`
        <span class="cal-sparkle s1">✦</span>
        <span class="cal-sparkle s2">✧</span>
        <span class="cal-sparkle s3">✨</span>
        <span class="cal-sparkle s4">✦</span>
        <span class="cal-sparkle s5">✧</span>
        <span class="cal-sparkle s6">✦</span>
      `),p+=`
      <div class="${y.join(` `)}" data-date="${t}">
        ${x}
        <div class="cal-cell-top">
          <span class="cal-cell-dayname">${v[o]}</span>
          ${b}
        </div>
        <div class="cal-cell-num">${e}</div>
        <div class="cal-cell-foot">${h?`COMPLETE ✦`:t===n?`TODAY`:`VIEW TASKS`}</div>
      </div>
    `}o.innerHTML=p,o.querySelectorAll(`.cal-cell[data-date]`).forEach(e=>{e.addEventListener(`click`,()=>{d=e.dataset.date,f=`day`,w()})}),t.querySelector(`#logoutBtn`).addEventListener(`click`,()=>e.signOut()),t.querySelector(`#prevMonth`).addEventListener(`click`,()=>O(-1)),t.querySelector(`#nextMonth`).addEventListener(`click`,()=>O(1)),t.querySelector(`#todayBtn`).addEventListener(`click`,()=>{let e=new Date;l=e.getFullYear(),u=e.getMonth(),d=a(),w()})}(t))}async function T(t){let n=a(),r=d>n,s=new Date(d+`T00:00:00`),l=s.toLocaleDateString(`en-US`,{weekday:`long`}),u=s.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`}),p=(window.__allTasks||[]).filter(e=>(e.createdDate||i(new Date(e.createdAt||Date.now())))<=d),h=p.filter(e=>e.completions&&e.completions[d]).length,g=await S(d),_=p.length===0?`<div class="day-empty"><div class="big">No tasks for this day</div><div>Add your first task above.</div></div>`:p.map(e=>{let t=!!(e.completions&&e.completions[d]);return`
          <div class="day-task-card ${t?`is-done`:``}">
            <div class="day-task-left">
              <button class="day-check ${t?`done`:``}" data-toggle="${e.id}" ${r?`disabled`:``}>${t?`✓`:``}</button>
              <span class="day-task-text">${o(e.text)}</span>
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
          <div class="day-hero-kicker">${l}</div>
          <div class="day-hero-title">${u}</div>
        </div>
        <div class="day-progress">
          <div class="num">${h}/${p.length}</div>
          <div class="lbl">Completed</div>
        </div>
      </div>
      ${r?`<div class="day-future-note">Future date — you can plan tasks now.</div>`:``}
      <div class="day-add-box">
        <input class="day-input" id="dayTaskInput" placeholder="Add a task for ${u}..." maxlength="100" />
        <button class="cal-btn cal-btn-solid" id="dayAddBtn">Add Task</button>
      </div>
      <div class="day-list">${_}</div>

      <div class="note-box">
        <div class="note-title">Daily Note & Memories</div>
        <div class="note-sub">Reminders • Happy moments • Thoughts</div>
        <textarea id="dayNoteInput" class="note-textarea" placeholder="Write something to remember about this day...">${o(g)}</textarea>
        <div class="note-actions">
          <span class="note-status" id="noteStatus">${g?`Saved note loaded`:`No note yet`}</span>
          <button class="cal-btn cal-btn-solid" id="saveNoteBtn">Save Note</button>
        </div>
      </div>
    </div>
  `,t.querySelector(`#logoutBtn`).addEventListener(`click`,()=>e.signOut()),t.querySelector(`#backBtn`).addEventListener(`click`,()=>{f=`calendar`,w()});let v=t.querySelector(`#dayTaskInput`),y=t.querySelector(`#dayAddBtn`),b=async()=>{let e=v.value.trim();if(!e)return c(`Enter a task first`,`error`);if(e.length>100)return c(`Max 100 characters`,`error`);let t={text:e,createdDate:d,completions:{},createdAt:Date.now()},n=await m().add(t);window.__allTasks=window.__allTasks||[],window.__allTasks.push({id:n.id,...t}),c(`Task added`,`success`),w()};y.addEventListener(`click`,b),v.addEventListener(`keypress`,e=>{e.key===`Enter`&&b()}),t.querySelectorAll(`[data-toggle]`).forEach(e=>e.addEventListener(`click`,()=>E(e.dataset.toggle))),t.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,()=>D(e.dataset.del)));let x=t.querySelector(`#dayNoteInput`),T=t.querySelector(`#saveNoteBtn`),O=t.querySelector(`#noteStatus`);T.addEventListener(`click`,async()=>{T.disabled=!0,T.textContent=`Saving...`;try{await C(d,x.value),O.textContent=`Saved just now ✓`,c(`Note saved`,`success`)}catch{O.textContent=`Save failed`,c(`Could not save note`,`error`)}finally{T.disabled=!1,T.textContent=`Save Note`}})}async function E(e){if(d>a())return c(`Cannot complete a future date`,`error`);let t=(window.__allTasks||[]).find(t=>t.id===e);if(!t)return;t.completions=t.completions||{};let n=!!t.completions[d];n?delete t.completions[d]:t.completions[d]=!0,w();try{await m().doc(e).update({completions:t.completions})}catch{n?t.completions[d]=!0:delete t.completions[d],w(),c(`Could not save`,`error`)}}async function D(e){let t=(window.__allTasks||[]).find(t=>t.id===e);t&&await function(e){return new Promise(t=>{let n=document.createElement(`div`);n.className=`modal-backdrop`,n.innerHTML=`
      <div class="modal">
        <h3>Confirm</h3>
        <p style="color:var(--text-dim);margin-bottom:20px;">${e}</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="btn btn-ghost" data-a="no">Cancel</button>
          <button class="btn btn-danger" data-a="yes">Confirm</button>
        </div>
      </div>`,document.body.appendChild(n),n.addEventListener(`click`,e=>{let r=e.target.dataset.a;(r===`yes`||r===`no`)&&(n.remove(),t(r===`yes`)),e.target===n&&(n.remove(),t(!1))})})}(`Delete "${t.text}"?`)&&(await m().doc(e).delete(),window.__allTasks=(window.__allTasks||[]).filter(t=>t.id!==e),w())}function O(e){(u+=e)<0&&(u=11,l--),u>11&&(u=0,l++),w()}var k=document.getElementById(`app`);e.onAuthStateChanged(i=>{i?function(e,t){b(e)}(k,i):function(i){i.innerHTML=`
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
    </form>`;let i=n.querySelector(`#signupForm`),a=n.querySelector(`#signupError`),o=n.querySelector(`#signupBtn`);i.addEventListener(`submit`,async i=>{i.preventDefault(),a.textContent=``;let s=n.querySelector(`#signupName`).value.trim(),c=n.querySelector(`#signupEmail`).value.trim(),l=n.querySelector(`#signupPassword`).value,u=n.querySelector(`#signupConfirm`).value;if(!/^[a-zA-Z0-9_ ]+$/.test(s))a.textContent=`Use letters, numbers, spaces, underscore only.`;else if(l!==u)a.textContent=`Passwords do not match.`;else{o.disabled=!0,o.textContent=`Creating...`;try{let n=await e.createUserWithEmailAndPassword(c,l);await t.collection(`users`).doc(n.user.uid).set({email:c,displayName:s,createdAt:Date.now(),updatedAt:Date.now()},{merge:!0})}catch(e){a.textContent=r(e.code),o.disabled=!1,o.textContent=`Create account`}}})}(a)})),n(a)}(k)});