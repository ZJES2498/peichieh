"use strict";

const categories = {
  all: "全部影片",
  village: "古道與聚落",
  coast: "山海地景",
  fishing: "漁村與漁法",
  food: "農田與餐桌"
};

const videos = [
  {
    id: "IrEeQV78MRc", topic: "village", thumbnail: "fish-road-cover.webp",
    title: "走讀魚路古道", source: "華視新聞雜誌", grade: "五年級",
    unit: "魚路古道", route: "#lesson/fish-road/1",
    question: "從海邊走到市場，哪一段路最需要停下來休息？你從畫面裡看到什麼？",
    start: 638, clip: "10:38 擔魚人"
  },
  {
    id: "g8Ddtsw43Mw", topic: "village", thumbnail: "old-street-cover.webp",
    title: "走進金包里老街", source: "我的新北市", grade: "三年級",
    unit: "金包里老街", route: "#lesson/old-street/1",
    question: "走過老街時，你看到哪些一看就知道有人買賣東西的線索？",
    start: 167, clip: "2:47 金包里老街"
  },
  {
    id: "cBo58L6mmSI", topic: "village", thumbnail: "bayan-cover.webp",
    title: "八煙聚落封村之後", source: "公視《我們的島》", grade: "四年級",
    unit: "八煙水圳與梯田", route: "#lesson/bayan/1",
    question: "住在八煙的人希望保留什麼？來玩的人又想看什麼？"
  },
  {
    id: "yIV0WFBy-J4", topic: "coast", thumbnail: "jumpstone-cover.webp",
    title: "搭公車去看跳石海岸", source: "Taiwan bus travel", grade: "四年級",
    unit: "跳石走讀", route: "#lesson/jumpstone/1",
    question: "畫面轉到跳石時，看看岸上的石頭。潮水升高後，你猜哪些地方會被海水蓋住？"
  },
  {
    id: "D4q1E0OsSi8", topic: "coast", thumbnail: "video-lion.webp",
    title: "獅頭山步道與燭臺雙嶼", source: "雄哥騎旅 Rafael Lee", grade: "五年級",
    unit: "獅頭山走讀", route: "#lesson/lion-head/1",
    question: "走到海岬上，你在海面看到哪兩塊岩石？從哪個位置最容易看出它們的形狀？"
  },
  {
    id: "erffz-t86Xo", topic: "fishing", thumbnail: "video-fire.webp",
    title: "磺港的蹦火仔漁船", source: "小公視《下課花路米》", grade: "五年級",
    unit: "磺港與蹦火仔", route: "#lesson/fire-fishing/1",
    question: "看船上的人怎麼分工。哪個動作最需要兩個人配合？"
  },
  {
    id: "oFj-LNOXG4w", topic: "fishing", thumbnail: "video-net.webp",
    title: "中角灣的牽罟", source: "台視新聞", grade: "二、五年級",
    unit: "水尾的水往哪裡走？ · 第 6 頁", route: "#lesson/new-grade2-water/6",
    question: "先看老照片，猜猜岸上的人在做什麼。選播中角灣岸上眾人拉繩收網的一段。二年級看腳和手：大家怎麼站、怎麼出力？五年級找分工：如果其中一邊先拉，網會怎麼動？"
  },
  {
    id: "lqCiopEPPss", topic: "food", thumbnail: "new-grade2-rice-07.webp",
    title: "從稻穀到白米，米廠裡發生什麼事？", source: "弘昌碾米工廠（臺南）", grade: "二年級",
    unit: "一碗飯從哪裡來？ · 第 7 頁", route: "#lesson/new-grade2-rice/7", start: 373, clip: "6:13 稻穀脫殼",
    question: "先問：脫掉穀殼，裡面就已經是白米了嗎？播放 6:13–6:37。6:25 暫停，請孩子指出哪一步得到糙米；繼續看到碾成白米，再回簡報排順序。"
  },
  {
    id: "WD2jUEfLAgw", topic: "food", thumbnail: "sweet-potato-cover.webp",
    title: "金山地瓜從田裡到焢窯", source: "MIT台灣誌", grade: "一、三年級",
    unit: "金山地瓜", route: "#lesson/sweet-potato/1",
    question: "一年級選看挖地瓜的畫面：地瓜是從哪裡挖出來的？三年級接著看焢窯。農人從地底挖起的是哪一部分？怎麼把地瓜帶到餐桌上？"
  },
  {
    id: "8vOHB3bQRe4", topic: "food", thumbnail: "video-crane.webp",
    title: "一隻白鶴與金山的農田", source: "台視新聞", grade: "二、三年級",
    unit: "清泉里用水與茭白筍", route: "#lesson/qingquan/1",
    question: "二年級在白鶴出現時暫停：牠的腳站在哪裡？三年級再找：片中出現了哪些作物？這些田除了種東西，也給哪些動物一個停留的地方？"
  },
  {
    id: "tJidSCHcaBA", topic: "food", thumbnail: "video-terrace.webp",
    title: "水水八煙：山上的砌石水梯田", source: "公視《我們的島》", grade: "四年級",
    unit: "八煙水圳與梯田", route: "#lesson/bayan/1",
    question: "觀察山泉怎麼從高處流到下面的田。沿路哪些地方可以找到砌石？"
  },
  {
    id: "69TvPluCoI8", topic: "food", thumbnail: "shimen-tea-cover.webp",
    title: "阿里磅茶農的故事", source: "大愛電視《農夫與他的田》", grade: "四年級",
    unit: "石門茶", route: "#lesson/shimen-tea/1",
    question: "找出茶農在茶園裡做的一件事，再找出摘下茶葉後的一件事。"
  }
];

const filters = document.getElementById("video-filters");
const list = document.getElementById("video-list");
const count = document.getElementById("video-count");
const template = document.getElementById("video-card");

function makeCard(video) {
  const card = template.content.cloneNode(true);
  card.querySelector(".media-photo").src = video.thumbnail;
  card.querySelector(".media-chip").textContent = categories[video.topic] + " · " + video.grade;
  card.querySelector("h3").textContent = video.title;
  card.querySelector(".media-source").textContent = video.source;
  card.querySelector(".media-use").textContent = "搭配 " + video.unit;
  card.querySelector(".media-question span").textContent = video.question;

  const watch = card.querySelector(".media-watch");
  const url = new URL("https://www.youtube.com/watch");
  url.searchParams.set("v", video.id);
  if (video.start) {
    url.searchParams.set("t", video.start + "s");
    watch.firstChild.textContent = "從 " + video.clip + " 開始 ";
  }
  watch.href = url.href;
  watch.setAttribute("aria-label", "在 YouTube 播放" + video.title + (video.clip ? "，從 " + video.clip + " 開始" : "") + "（另開分頁）");

  if (video.route) {
    const lesson = document.createElement("a");
    lesson.className = "media-lesson";
    lesson.href = "index.html?v=grades1-2" + video.route;
    lesson.textContent = "開啟教材";
    lesson.setAttribute("aria-label", "開啟" + video.unit + "教材");
    card.querySelector(".media-actions").append(lesson);
  }
  return card;
}

function showCategory(topic) {
  const selected = topic === "all" ? videos : videos.filter(video => video.topic === topic);
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
  }
  list.replaceChildren(...selected.map(makeCard));
  count.textContent = selected.length + " 部影片";
}

for (const [topic, label] of Object.entries(categories)) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.topic = topic;
  button.textContent = label;
  button.setAttribute("aria-controls", "video-list");
  button.addEventListener("click", () => showCategory(topic));
  filters.append(button);
}
showCategory("all");

