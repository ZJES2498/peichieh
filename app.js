"use strict";

const gradeThree = [
  {id:"qingquan",theme:"水圳與茭白筍",photo:"芑豐居古厝與池塘",title:"清泉里的人怎麼用水？",count:17,pages:"15–16、47–50",summary:"從芑豐居的半月池，走到清水濕地和茭白筍田。",teaching:"第 1–5 頁讀古厝與地方史，第 6–9 頁讀水圳和小白鶴，第 10–15 頁觀察茭白筍，第 16–17 頁到田邊找線索並回班分享。"},
  {id:"old-street",theme:"金包里文史",photo:"金山第一公有零售市場老照片",title:"以前的人為什麼到老街？",count:14,pages:"5–6、9–14、73–74",summary:"從金包里的名字出發，看街屋、慈護宮、金聲橋與市場。",teaching:"第 1–4 頁讀地名和新舊街景，第 5–10 頁讀街屋、廟口與橋，第 11–14 頁認識市場並整理走讀線索。"},
  {id:"sweet-potato",theme:"金山食農",photo:"田裡採收的紅皮地瓜",title:"土裡的地瓜，怎麼長成金山紅心？",count:13,pages:"33–40",summary:"猜三種地瓜切面，從一段藤追到一籃地瓜。",teaching:"第 1–4 頁猜品種、認塊根，第 5–9 頁讀田壟、生長與地方種植史，第 10–13 頁用照片比大小、分類並口頭整理。"}
];
const gradeFour = [
  {id:"jumpstone",theme:"跳石走讀與食農",photo:"雙寶在跳石海岸觀察礫石",title:"走到跳石",count:17,pages:"31–32、37–46",summary:"從漲退潮讀地名，比較地瓜與芋頭，再追一顆芋頭怎麼賣到沖繩。",teaching:"第 2–6 頁讀潮汐與海岸，第 7–9 頁比較地瓜與芋頭並分級裝箱，第 10–17 頁讀芋頭栽培、外銷與復耕。"},
  {id:"bayan",theme:"八煙水圳與梯田",photo:"八煙山坡上的水梯田",title:"八煙的水，怎麼一層一層走進田裡？",count:16,pages:"69–70",summary:"跟著山泉走過石砌浮圳，從紀錄照片看八煙的稻田怎麼復耕。",teaching:"第 1–9 頁從照片找石牆、追水路，第 10–16 頁讀復耕、插秧與聚落的變化。"},
  {id:"arrow-bamboo",theme:"箭竹筍與山林",photo:"雙寶在晨霧竹林觀察箭竹筍尖",title:"落葉底下，藏著什麼筍？",count:12,pages:"53–54",summary:"跟金山採筍人找箭竹筍，比較茭白筍，再把找筍、去殼、上桌排成順序。",teaching:"第 2–4 頁看竹林、比較作物，第 5–7 頁讀家戶與市場故事，第 8–12 頁看採筍時令、保育與料理。"},
  {id:"shimen-tea",theme:"石門茶與地方產業",photo:"雙寶在石門海岸茶園觀察嫩茶葉",title:"石門的茶，怎麼又香了起來？",count:14,pages:"55–56",summary:"從石門茶園與老茶廠調查讀地方故事，再看一片茶葉怎麼做成紅茶。",teaching:"第 2–5 頁讀茶園、老茶廠與許顏橋，第 6–9 頁讀茶農返鄉與傳承，第 10–14 頁排製茶圖、比較茶葉和茶湯。"}
];
const gradeFive = [
  {id:"fish-road",theme:"魚路古道與漁村文史",photo:"雙寶在古道旁觀察挑魚人",title:"一擔魚，怎麼從金山走到臺北？",count:12,pages:"19–20、57–60",summary:"從金山海邊跟著挑魚人翻山，找出魚路古道上的休息站，再看看鮮魚怎麼一路送進市場。",teaching:"先看金山漁村和魚貨的照片，再用路線圖找出古道、山口與聚落。最後請學生依照地形和魚貨保鮮的需要，說明挑魚人一路上會遇到的難題。"},
  {id:"lion-head",theme:"獅頭山走讀與海岸地景",photo:"雙寶在步道上指向燭臺雙嶼",title:"走上獅頭山，看見燭臺雙嶼",count:12,pages:"17–18、61–62",summary:"從中正亭找磺港、水尾與海上的兩座石柱，再讀夫妻石、海防碉堡和漁村的故事。",teaching:"第 2–4 頁看岬角和兩座港。第 5–6 頁分別講夫妻石傳說及海蝕成形。第 7–12 頁讀史料與實景，最後當一分鐘小導覽員。"},
  {id:"fire-fishing",theme:"磺港漁法與地方傳承",photo:"雙寶一起在磺港夜漁的船上捧網",title:"磺港的夜，為什麼亮了一下？",count:12,pages:"23–26",summary:"從夜裡的蹦火仔，看青鱗魚的漁季、船上的分工，再沿著一簍魚乾走到承天宮。",teaching:"第 2–5 頁用實拍和月份圖觀察磺港漁法，第 6–7 頁讀老火長口述與傳承，第 8–12 頁接到小魚乾、承天宮與中角灣牽罟。"},
  {id:"fish-market",theme:"漁港、市場與食魚",photo:"雙寶拿著菜籃，在金山市場看魚攤",title:"魚上岸以後，誰把牠帶回家？",count:10,pages:"67–68、73–74",summary:"從磺港的碼頭走到金山市場，辨認鮮魚、魚乾和魚丸，練習問攤主一個關於食材的問題。",teaching:"第 2–6 頁讀卸魚、保冷和乾貨加工，第 7–9 頁看市場與魚丸攤，第 10 頁畫出一尾魚的來路。"},
  {id:"stoneflower-jelly",theme:"海女、石花菜與食農",photo:"雙寶在貢寮漁村和長輩一起曬石花菜",title:"紫紅色的海藻，怎麼變成石花凍？",count:11,pages:"77–78",summary:"看貢寮海女怎麼讀潮水、漁家怎麼洗曬，再追北臺灣石花菜外銷與放涼成凍的故事。",teaching:"第 2–5 頁讀照片、地名和外銷史料，第 6–9 頁看洗曬、煮濾與凝固，第 10–11 頁用一張照片說回海邊的故事。"}
];
const gradeSix = [
  {
    "id": "hot-springs",
    "title": "金山的熱水，從哪裡來？",
    "theme": "溫泉巡禮",
    "photo": "雙寶走訪金山溫泉",
    "count": 11,
    "pages": "27–30",
    "summary": "從地下熱水讀到金山人的泡湯生活。",
    "teaching": "先看泉水照片，再帶著問題去巡禮。"
  },
  {
    "id": "jinshan-names",
    "title": "從金包里社到今天的金山",
    "theme": "金山地名與地方史",
    "photo": "雙寶探索金山地方史",
    "count": 11,
    "pages": "5–8、63–64",
    "summary": "從古契、舊地圖和街景找地名留下的線索。",
    "teaching": "觀察史料裡的字，再對照今天的金山。"
  },
  {
    "id": "seasons",
    "title": "金山的一年，什麼時候吃什麼？",
    "theme": "四季食農",
    "photo": "雙寶在市場挑食材",
    "count": 11,
    "pages": "79–80",
    "summary": "從八種食材的月份表，替一桌金山菜挑食材。",
    "teaching": "比較種植、收成與漁季，再試排六月餐桌。"
  },
  {
    "id": "graduation-feast",
    "title": "中角宴：把金山端上桌",
    "theme": "畢業餐會",
    "photo": "雙寶端上畢業餐會的料理",
    "count": 13,
    "pages": "41–44、51–52、77–80",
    "summary": "替一道菜寫故事卡，練習向來賓介紹金山。",
    "teaching": "兩節各40分鐘。第一節讀地方故事與換菜情境，第二節寫菜卡、分配份量並彩排。"
  }
];
const unitsByGrade = {1:[{"id": "grade1-crops", "title": "認識學校種的作物", "theme": "校園食農", "photo": "認識學校種的作物注音簡報封面", "count": 10, "summary": "看地瓜、稻米和茭白筍的照片，用眼睛找出校園作物的特徵。", "pages": "1–2、33–40、47–52", "teaching": "逐頁提問收在 PowerPoint 的教師備註中。", "download": true}, {"id": "school-walk", "title": "阿公阿嬤的上學路", "theme": "中角文史", "photo": "阿公阿嬤的上學路注音簡報封面", "count": 9, "summary": "從校門走到水尾，用老照片和放大圖找上學路的線索。", "pages": "65–66", "teaching": "逐頁提問收在 PowerPoint 的教師備註中。", "download": true}],2:[{"id": "new-grade2-water", "title": "水尾的水往哪裡走？", "theme": "金山文史", "photo": "水尾的水往哪裡走？注音簡報封面", "count": 8, "summary": "用手指跟著兩條溪走到出海口，再從老照片看水邊的生活。", "pages": "7–8、67–68", "teaching": "逐頁提問收在 PowerPoint 的教師備註中。", "download": true}, {"id": "new-grade2-rice", "title": "一碗飯從哪裡來？", "theme": "彩田食農", "photo": "一碗飯從哪裡來？注音簡報封面", "count": 8, "summary": "觀察清泉水田和白鶴，再看稻穀如何變成餐桌上的飯。", "pages": "49–52", "teaching": "逐頁提問收在 PowerPoint 的教師備註中。", "download": true}],3:gradeThree,4:gradeFour,5:gradeFive,6:gradeSix};
const lessonsById = new Map(
  Object.entries(unitsByGrade).flatMap(([grade,units]) =>
    units.map(unit => [unit.id,{...unit,grade:Number(grade)}])
  )
);
const grades = ["一","二","三","四","五","六"];
const topics = [
  "中角校園與上學故事、親手挖地瓜",
  "溪水入海與牽罟、稻穀變成飯",
  "清泉里用水、金包里老街、金山地瓜",
  "跳石芋田、金山三寶、八煙水圳與梯田、箭竹筍及石門茶",
  "魚路古道、獅頭山與燭臺雙嶼、磺港蹦火仔、漁港到市場、石花菜與石花凍",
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
  const units = unitsByGrade[grade];
  if(!units) {
    content.replaceChildren();
    const message = document.createElement("p");
    message.className = "placeholder";
    message.textContent = `${topics[grade-1]}。投影教材準備中。`;
    content.append(message);
    return;
  }
  content.innerHTML = `<div class="cards${units.length === 4 ? " cards--four" : units.length === 1 ? " cards--single" : ""}">${units.map(unit => `
    <article class="card">
      <img class="thumb" src="${unit.id}-cover.webp" alt="${unit.photo}" width="800" height="520" decoding="async">
      <div class="card-copy">
        <p class="card-theme">${unit.theme}</p>
        <h3>${unit.title}</h3><p>${unit.summary}</p>
        <p class="meta">${unit.count} 張投影片｜課本 ${unit.pages} 頁</p>
        <div class="actions"><a class="lesson-link" href="#lesson/${unit.id}/1">開始上課 <span aria-hidden="true">→</span></a></div>
        <details><summary>教師備課</summary><p>${unit.teaching}</p>${unit.download ? `<p><a href="${unit.id}.pdf">開啟 PDF</a> · <a href="${unit.id}.pptx" download>下載 PowerPoint</a></p>` : ""}</details>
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
  const unit = lesson && lessonsById.get(lesson[1]);
  if(unit) {
    state = {unit,page:Math.max(1,Math.min(unit.count, Number(lesson[2])))};
    byId("back").href = `#grade-${unit.grade}`;
    main.hidden = topBar.hidden = true;
    viewer.hidden = false;
    renderSlide();
    return;
  }
  const previousGrade = state?.unit.grade;
  const wasTeaching = Boolean(state);
  state = null;
  if(wasTeaching && document.fullscreenElement === viewer) document.exitFullscreen().catch(()=>{});
  if(wasTeaching) setZoom(false);
  viewer.hidden = true;
  main.hidden = topBar.hidden = false;
  const grade = /^#grade-([1-6])$/.exec(hash);
  if(grade) showGrade(Number(grade[1]));
  else if(!content.hasChildNodes() || wasTeaching) showGrade(previousGrade ?? 3);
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
addEventListener("hashchange",route);
route();
