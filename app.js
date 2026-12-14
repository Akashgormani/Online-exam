const main = document.querySelector("main");
const dialog = document.querySelector("dialog");
const subjects = Object.keys(bank);
const colors = ["#ac94ff","#63d7af","#70bbff","#ffbb63","#ff91ae","#80dce4"];
const art = [
  '<g transform="rotate(-12 50 40)"><rect x="28" y="8" width="44" height="62" rx="7"/><rect x="35" y="16" width="30" height="12" rx="2" fill="white"/><path d="M36 40h9m-4.5-4.5v9M55 40h9M37 54l7 7m0-7-7 7M55 55h9m-9 5h9"/></g>',
  '<path d="M41 12v20L22 60q-4 9 7 9h42q11 0 7-9L59 32V12" fill="white"/><path d="M34 43q8-4 16 0t16 0l12 17q4 9-7 9H29q-11 0-7-9Z"/><path d="M37 12h26"/><circle cx="43" cy="57" r="3" fill="white"/><circle cx="54" cy="50" r="2" fill="white"/><circle cx="68" cy="23" r="4"/>',
  '<path d="M66 10A33 33 0 1 1 23 58M50 68v6m-14 0h28" fill="none"/><circle cx="48" cy="35" r="26"/><path d="M25 23l13 1 4 9-9 5 7 7-3 13M69 20l-11 2-5 10 7 6 1 9 12-10" fill="#8ae1aa"/>',
  '<path d="M18 27L50 9l32 18v5H18Z"/><path d="M24 32h10v28H24zm21 0h10v28H45zm21 0h10v28H66z" fill="white"/><path d="M20 60h60v6h4v5H16v-5h4z"/><circle cx="50" cy="22" r="3" fill="white"/>',
  '<path d="M12 22h76v46H12z"/><path d="M50 22Q37 12 18 16v44q19-4 32 6 13-10 32-6V16Q63 12 50 22Z" fill="white"/><path d="M50 22v44M26 29l15 3m-15 7 15 3m18-10 15-3m-15 13 15-3M65 15v16l5-5 5 4V15Z"/>',
  '<rect x="16" y="15" width="68" height="45" rx="5"/><path d="M9 60h82l-5 8H14Z" fill="white"/><path d="M38 30l-8 8 8 7m24-15 8 8-8 7M54 26l-8 23" fill="none"/>'
];
function icon(i) {
  return `<svg aria-hidden="true" viewBox="0 0 100 80" fill="${colors[i]}" stroke="#29243e" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="40" r="39" opacity=".24" stroke="none"/><path d="M10 10v10m-5-5h10m73 34v8m-4-4h8" stroke-width="2"/>${art[i]}</svg>`;
}

let subject = subjects[0], seconds = 30, records = [];
let questions, answers, selected, deadline, timer, active = false;
try {
  const saved = JSON.parse(localStorage.getItem("examkit-v1"));
  if (Array.isArray(saved)) records = saved.filter(r => r && subjects.includes(r.subject)
    && [r.score,r.total,r.date].every(Number.isFinite)).slice(0,20);
} catch {} // Private browsing may restrict storage.

const historyBtn = document.querySelector("#historyBtn");
historyBtn.onclick = () => {
  dialog.querySelector("section").innerHTML = records.map(r =>
    `<article class="row"><div>${r.subject}<small>${new Date(r.date).toLocaleString()}</small></div><b>${r.score} / ${r.total}</b></article>`
  ).join("") || "Complete an exam to see your scores here.";
  dialog.showModal();
};
document.querySelector("#closeBtn").onclick = () => dialog.close();

function show(html) {
  main.innerHTML = html;
  main.querySelector("h1").focus();
}
function home() {
  clearInterval(timer);
  active = false;
  historyBtn.hidden = false;
  show(`<div class="eyebrow">PRACTICE EXAM</div>
    <h1 tabindex="-1">Choose a subject</h1>
    <p>Pick a category and set your time per question.</p>
    <div class="grid">${subjects.map((s,i)=>`<button class="subject" aria-pressed="${subject===s}">${icon(i)}<div>${s}<small>${bank[s].length} questions</small></div></button>`).join("")}</div>
    <div class="actions"><b>Time per question</b><div class="options">${[15,30,60].map(t=>`<button aria-pressed="${seconds===t}">${t}s</button>`).join("")}</div>
    <button class="primary">Start exam <span>→</span></button></div>
    <small style="margin-top:14px">When time runs out, your current choice is submitted automatically.</small>`);
  function bind(selector, set) {
    const buttons = main.querySelectorAll(selector);
    buttons.forEach((button,i)=>button.onclick = () => {
      buttons.forEach(b=>b.setAttribute("aria-pressed",b===button));
      set(i);
    });
  }
  bind(".subject", i=>subject=subjects[i]);
  bind(".options button", i=>seconds=[15,30,60][i]);
  main.querySelector(".primary").onclick = start;
}

function shuffled(items) {
  const list = items.slice();
  for(let i=list.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [list[i],list[j]] = [list[j],list[i]];
  }
  return list;
}
function start() {
  questions = shuffled(bank[subject]);
  answers = [];
  active = true;
  historyBtn.hidden = true;
  deadline = Date.now()+seconds*1000;
  renderQuestion();
  timer = setInterval(tick,150);
}
function renderQuestion() {
  selected = null;
  const n = answers.length, total = questions.length;
  const [prompt,...choices] = questions[n];
  show(`<div class="panel"><div class="row"><b>${subject} · ${n+1} of ${total}</b><time role="timer"></time></div>
    <progress value="${n+1}" max="${total}" aria-label="Question number"></progress>
    <h1 tabindex="-1">${prompt}</h1>
    ${shuffled(choices).map((choice,i)=>`<button class="answer" aria-pressed="false"><span>${"ABCD"[i]}</span>${choice}</button>`).join("")}
    <div class="row"><button id="exit">Exit exam</button><button class="primary" disabled>${n+1===total?"See results":"Next question"} →</button></div></div>`);
  const next = main.querySelector(".primary");
  const buttons = main.querySelectorAll(".answer");
  buttons.forEach(button=>button.onclick=()=>{
    if(Date.now()>=deadline) return tick();
    selected = button.lastChild.textContent;
    buttons.forEach(b=>b.setAttribute("aria-pressed",b===button));
    next.disabled=false;
  });
  next.onclick=()=>{
    if(Date.now()>=deadline) return tick();
    answers.push(selected);
    if(answers.length===total) return finish();
    deadline=Date.now()+seconds*1000;
    renderQuestion();
  };
  main.querySelector("#exit").onclick=()=>{
    if(confirm("Exit and discard this attempt?")) home();
    else tick();
  };
  updateClock();
}
function updateClock(){
  const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  const clock=main.querySelector("time");
  clock.textContent=left+"s left";
  clock.classList.toggle("urgent",left<=5);
}
function tick(){
  if(!active) return;
  const count=answers.length;
  while(Date.now()>=deadline){
    answers.push(selected);
    selected=null;
    if(answers.length===questions.length) return finish();
    deadline+=seconds*1000;
  }
  if(count!==answers.length) renderQuestion();
  else updateClock();
}
document.addEventListener("visibilitychange",tick);
function finish(){
  active=false;
  clearInterval(timer);
  historyBtn.hidden=false;
  const total=questions.length;
  const score=questions.filter((q,i)=>q[1]===answers[i]).length;
  const missed=answers.filter(a=>a===null).length;
  records.unshift({subject,score,total,date:Date.now()});
  records=records.slice(0,20);
  try { localStorage.setItem("examkit-v1",JSON.stringify(records)); } catch {}
  show(`<div class="panel"><div class="eyebrow">${subject.toUpperCase()} · RESULTS</div>
    <h1 tabindex="-1">${Math.round(score/total*100)}% · ${score} of ${total} correct</h1>
    <p>${total-score-missed} incorrect · ${missed} unanswered</p>
    <div class="row"><button id="back">Subjects</button><button class="primary">Try again ↻</button></div>
    <h2 style="margin-top:32px">Answer review</h2>
    ${questions.map(([q,key],i)=>`<article><b>${i+1}. ${q}</b><div class="${answers[i]===key?"correct":"wrong"}">${answers[i]===key?"✓ Correct":"Your answer"} · ${answers[i]??"Unanswered"}</div>${answers[i]===key?"":"Correct answer · "+key}</article>`).join("")}</div>`);
  main.querySelector("#back").onclick=home;
  main.querySelector(".primary").onclick=start;
}
home();
