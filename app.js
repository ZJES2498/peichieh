"use strict";

const units = [
  {id:"qingquan",theme:"水圳與茭白筍",photo:"芑豐居古厝與池塘",title:"清泉里的人怎麼用水？",count:17,pages:"15–16、47–50",summary:"從芑豐居的半月池，走到清水濕地和茭白筍田。",teaching:"第 1–5 頁讀古厝與地方史，第 6–9 頁讀水圳和小白鶴，第 10–15 頁觀察茭白筍，第 16–17 頁到田邊找線索並回班分享。"},
  {id:"old-street",theme:"金包里文史",photo:"金山第一公有零售市場老照片",title:"以前的人為什麼到老街？",count:14,pages:"5–6、9–14、73–74",summary:"從金包里的名字出發，看街屋、慈護宮、金聲橋與市場。",teaching:"第 1–4 頁讀地名和新舊街景，第 5–10 頁讀街屋、廟口與橋，第 11–14 頁認識市場並整理走讀線索。"},
  {id:"sweet-potato",theme:"金山食農",photo:"田裡採收的紅皮地瓜",title:"土裡的地瓜，怎麼長成金山紅心？",count:13,pages:"33–40",summary:"猜三種地瓜切面，從一段藤追到一籃地瓜。",teaching:"第 1–4 頁猜品種、認塊根，第 5–9 頁讀田壟、生長與地方種植史，第 10–13 頁用照片比大小、分類並口頭整理。"}
];
const grades = ["一","二","三","四","五","六"];
const topics = [
  "中角校園與上學故事、親手挖地瓜",
  "溪水入海與牽罟、稻穀變成飯",
  "清泉里用水、金包里老街、金山地瓜",
  "跳石芋田、金山三寶、八煙水圳與梯田、箭竹筍及石門茶",
  "獅頭山與漁村、魚路古道、蹦火仔與海產加工",
  "金山地名與地方變遷、溫泉巡禮、四季食材與畢業中角宴"
];

const byId = (id) => document.getElementById(id);
const frame = (id, number) => `${id}-${String(number).padStart(2,"0")}.webp`;
const nav = byId("grades");
const content = byId("lessons");
const main = byId("main");
const topBar = document.querySelector(".top");
const viewer = byId("viewer");
const slide = byId("slide");
const stage = byId("stage");
const zoom = byId("zoom");
const full = byId("fullscreen");
let state = null;

grades.forEach((grade,index) => {
  const link = document.createElement("a");
  link.href = `#grade-${index+1}`;
  link.textContent = `${grade}年級`;
  nav.append(link);
  const row = document.createElement("p");
  const label = document.createElement("a");
  label.href = link.href;
  label.textContent = `${grade}年級`;
  const topic = document.createElement("span");
  topic.textContent = topics[index];
  row.append(label, topic);
  byId("roadmap").append(row);
});

function showGrade(grade) {
  for(const [i,link] of [...nav.children].entries()) {
    if(i+1 === grade) link.setAttribute("aria-current","true");
    else link.removeAttribute("aria-current");
  }
  if(grade !== 3) {
    content.replaceChildren();
    const message = document.createElement("p");
    message.className = "placeholder";
    message.textContent = `${topics[grade-1]}。投影教材準備中。`;
    content.append(message);
    return;
  }
  content.innerHTML = `<div class="cards">${units.map(unit => `
    <article class="card">
      <img class="thumb" src="${unit.id}-cover.webp" alt="${unit.photo}" width="800" height="520" decoding="async">
      <div class="card-copy">
        <p class="card-theme">${unit.theme}</p>
        <h3>${unit.title}</h3><p>${unit.summary}</p>
        <p class="meta">${unit.count} 張投影片｜課本 ${unit.pages} 頁</p>
        <div class="actions"><a class="lesson-link" href="#lesson/${unit.id}/1">開始上課 <span aria-hidden="true">→</span></a></div>
        <details><summary>教師備課</summary><p>${unit.teaching}</p></details>
      </div>
    </article>`).join("")}</div>`;
}

function renderSlide() {
  const {unit, page} = state;
  byId("viewer-title").textContent = unit.title;
  slide.src = frame(unit.id,page);
  slide.alt = `${unit.title}，第 ${page} 張投影片`;
  byId("counter").value = `${page} / ${unit.count}`;
  byId("previous").disabled = page === 1;
  byId("next").disabled = page === unit.count;
  stage.scrollTop = stage.scrollLeft = 0;
  if(page < unit.count) new Image().src = frame(unit.id,page+1);
}

function setZoom(active) {
  zoom.setAttribute("aria-pressed", String(active));
  if(active) stage.setAttribute("tabindex", "0");
  else stage.removeAttribute("tabindex");
  viewer.toggleAttribute("data-zoomed", active);
  byId("zoom-help").hidden = !active;
  stage.scrollTop = stage.scrollLeft = 0;
}

function route() {
  const hash = location.hash;
  const lesson = /^#lesson\/([\w-]+)\/(\d+)$/.exec(hash);
  const unit = lesson && units.find(item => item.id === lesson[1]);
  if(unit) {
    state = {unit,page:Math.max(1,Math.min(unit.count, Number(lesson[2])))};
    main.hidden = topBar.hidden = true;
    viewer.hidden = false;
    renderSlide();
    return;
  }
  const wasTeaching = Boolean(state);
  state = null;
  if(wasTeaching && document.fullscreenElement === viewer) document.exitFullscreen().catch(()=>{});
  if(wasTeaching) setZoom(false);
  viewer.hidden = true;
  main.hidden = topBar.hidden = false;
  const grade = /^#grade-([1-6])$/.exec(hash);
  if(grade) showGrade(Number(grade[1]));
  else if(!content.hasChildNodes() || wasTeaching) showGrade(3);
  if(grade) byId("library-title").scrollIntoView({block:"start"});
  if(hash === "#overview") byId("overview").scrollIntoView();
}
function move(delta) {
  if(!state) return;
  const next = state.page+delta;
  if(next < 1 || next > state.unit.count) return;
  state.page = next;
  history.replaceState(null,"",`#lesson/${state.unit.id}/${next}`);
  renderSlide();
}
byId("previous").addEventListener("click",()=>move(-1));
byId("next").addEventListener("click",()=>move(1));
zoom.addEventListener("click",()=>setZoom(zoom.getAttribute("aria-pressed") !== "true"));
full.hidden = !document.fullscreenEnabled;
full.addEventListener("click", async ()=>{
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await viewer.requestFullscreen();
  }catch{
    full.textContent = "使用瀏覽器全螢幕";
  }
});
document.addEventListener("fullscreenchange",()=>{full.textContent=document.fullscreenElement?"離開全螢幕":"全螢幕";});
document.addEventListener("keydown",e=>{
  if(!state || e.target === stage || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
  if(e.key==="ArrowLeft" || e.key==="PageUp"){e.preventDefault();move(-1);}
  if(e.key==="ArrowRight" || e.key==="PageDown" || (e.code==="Space" && !/BUTTON|A/.test(e.target.tagName))){e.preventDefault();move(1);}
});
document.querySelectorAll('a[href="#grade-3"]').forEach(link => {
  link.addEventListener("click", () => {
    if(location.hash === "#grade-3") byId("library-title").scrollIntoView({block:"start"});
  });
});
addEventListener("hashchange",route);
route();
