'use strict';
const ink={
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
star:'<path d="m12 2.1 3.08 6.2 6.88 1.03-4.96 4.87 1.15 6.9L12 17.86 5.85 21.1 7 14.2 2.04 9.33l6.9-1.03Z"/>',
map:'<path d="m2.5 5 6-2.3 7 2.7 6-2v15.7l-6 2.2-7-2.7-6 2.2Z M8.5 3v15.6M15.5 6v15"/>',
movie:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 8.5V16l6-3.8Z"/>',
book:'<path d="M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1zM12 5v16"/>',
search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
note:'<rect x="4" y="4" width="16" height="18" rx="3"/><path d="M8 2v4m8-4v4m-8 5h8m-8 5h5"/>',
play:'<path d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1Z" fill="currentColor" stroke="none"/>',
full:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
close:'<path d="m5 5 14 14M5 19 19 5"/>',
expand:'<path d="M12 3H3v18h18v-9M10 14 21 3h-6m6 0v6"/>',
magnify:'<circle cx="10" cy="10" r="6.5"/><path d="M7 10h6m-3-3v6m5 2 6 6"/>'
};
function ic(t){return `<svg class="ic i-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ink[t]||''}</svg>`}
const drawings={
1:'<path fill="#efb982" d="M12 29h25l-4 14H16Z"/><path fill="#ce7849" d="M10 25h29v6H10z"/><path d="M23 26Q21 14 29 8" fill="none"/><path fill="#94c77b" d="M24 20Q7 22 6 7q17-1 18 13"/><path fill="#71ae89" d="M24 15Q25 1 41 3q-1 14-17 12"/><path d="m13 13 10 7m3-7 7-5" fill="none"/>',
2:'<path fill="#90cdcc" d="M14 16h24l-2 18q-8 4-17 1Z"/><path d="M37 19q10-4 8 3-2 6-9 9M18 17Q24-2 34 10l1 5" fill="none" stroke-width="3"/><path fill="#8cbcc2" d="M16 23 6 15 4 19l13 14"/><path fill="#f3b168" d="m2 19 6-7 4 4-6 7Z"/><path d="m6 28-1 2m7 2-1 3m-2 4-2 3" stroke="#4e91bd" stroke-width="3"/><path d="m26 23 1 4m-3-2h6" stroke="white"/>',
3:'<path fill="#f7dcad" d="M6 18h36v23H6z"/><path fill="#d97459" d="M3 20 7 8h34l4 12q-2 6-7 2-4 4-9 0-4 5-9 0-4 4-9 0-4 4-8-2Z"/><path d="M11 21 14 9h6l-1 12q-5 5-8 0m17 0L27 9h6l3 12q-3 4-8 0" fill="#fff2c8" stroke-width="1"/><path d="M11 28h10v13H11zm15 0h11v8H26Z" fill="#91bec5"/><path d="M31 28v7"/>',
4:'<circle cx="33" cy="11" r="7" fill="#ffd483" stroke="#b87a39"/><path fill="#86b699" d="M3 39 21 7l18 32Z"/><path fill="#f8f5dc" d="m13.4 20.8 7.5-14 8 14-6-3-3 4-3-4z"/><path fill="#b3ca79" d="m19 39 14-20 12 20Z"/><path d="M5 42h38M6 32V20m-4 4 4-9 5 9Z" fill="#5f996d"/>',
5:'<path fill="#fff6d9" d="M22 7 5 28h17z"/><path fill="#ec9660" d="M26 5v24h15zm-4-1-9 2 9 4Z"/><path d="M22 3v30"/><path d="M4 32h40l-6 8H10Z" fill="#e4ae6d"/><path d="M3 42q6-5 11.5 0 5-5 10 0 6-5 10 0 5-5 10 0" stroke="#368bab" fill="none" stroke-width="3"/>',
6:'<path fill="#d88c5e" d="M4 34 9 17h29l6 17v8H4z"/><path d="M8 26h32M7 31h34m-35 5h36M12 20 10 42m10-22-1 22m8-22 1 22m7-22 2 22" stroke="#fed59a" stroke-width="1.6"/><path fill="#eeb874" d="M3 18h42v6H3z"/><path d="M11 17C10 0 37 0 37 17" stroke="#694932" fill="none" stroke-width="4"/><path fill="#ce6a72" d="M7 18q8-17 17-3 8-16 17 3z"/><path fill="#84b571" d="M23 18Q23 2 6 4q0 13 17 14M30 17q1-11 14-10-2 9-14 10"/><path d="m11 8 10 8m19-5-9 6" fill="none"/>',
history:'<path fill="#8ebdc0" d="M2 11q11-5 22 2 11-7 22-2v29q-11-4-22 1-12-5-22-1Z"/><path fill="#fff3d3" d="M5 7q11-4 19 4 10-8 19-5v29q-10-4-19 3-8-6-19-3Z"/><path d="M24 11v27M9 14q5-2 11 1M9 20q4-2 11 1M9 26q4-2 9 0m11-2q4-2 10-1m-10 7q4-2 9-1" fill="none"/><path fill="#da7961" d="M30 8v13l4-4 3 3V6Z"/>',
food:'<path fill="#bd5d62" d="M1 29q5 2 12-7 6-9 15-5 12 6-1 16Q11 43 1 29Z"/><path d="m9 31 3-1m6-6 2-2m-1 9 2-1" fill="none" stroke="#f5b578"/><path fill="#9fbd65" d="M25 17Q8 15 11 3q11-1 14 14"/><path fill="#85b460" d="M26 18Q24 2 43 5q-2 12-17 13"/><path fill="#c26961" d="M25 29q5-8 16-7l4 10q-1 8-18 10-10-1-2-13"/><ellipse fill="#ffbe50" cx="35" cy="29" rx="10.9" ry="7" transform="rotate(-22 35 29)"/><path d="m16 8 8 8m4-1 8-6"/>',
end:'<path fill="#fff9df" d="M6 25Q7 12 21 16q9-5 13 1 7-1 8 8Z"/><path fill="#86ba84" d="M24 18q8-17 19-11-1 9-19 11"/><path fill="#d97959" d="M3 24h42q-1 16-20 16Q7 39 3 24Z"/><path d="M14 41h20M8 29q4 6 9 5" stroke="#f5c074" stroke-width="2.5"/><path d="M15 12Q10 9 15 3m7 8q-5-4 0-9" fill="none" stroke="#966b45"/>'
};
function draw(t){return `<svg class="picto" viewBox="0 0 48 48" fill="none" stroke="#604f3f" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${drawings[t]}</svg>`}

const all=[...hist,...food], get=id=>all.find(u=>u.id===id),number=u=>u.n||u.count,gy=u=>u.n?+u.id[0]:u.grade;
const name=g=>grade[g]+'年級', term=u=>u.n?grade[gy(u)]+(u.id[1]==='a'?'上':'下'):name(u.grade),type=u=>u.n?'food':duo.includes(u.id)?'end':'history';
const label={history:'金山文史',food:'地瓜食農',end:'畢業專題'};
const local=g=>hist.filter(u=>u.grade===g&&type(u)==='history'), pair=g=>food.filter(u=>gy(u)===g),feasts=hist.filter(u=>duo.includes(u.id));
const text=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lesson=(u,p=1)=>(u.n?'#food/':'#lesson/')+u.id+'/'+p;
const cache=new Map();let permanent=true;
function read(k){if(cache.has(k))return cache.get(k);try{return localStorage.getItem('zj-teach-v1-'+k)}catch{return null}}
function save(k,v){cache.set(k,String(v));try{localStorage.setItem('zj-teach-v1-'+k,v)}catch{permanent=false}}
function ids(k){try{return JSON.parse(read(k)||'[]').filter(id=>get(id))}catch{return []}}
let g=[1,2,3,4,5,6].includes(+read('grade'))?+read('grade'):6,marks=new Set(ids('stars')),recent=ids('recent'),unit=null,p=1,origin='',pos=0,toastTimer,tab='find',searchString='',backPanel=null,modal='',vGroup=0,filter='all';
function flash(t){$('feedback').textContent=t;$('feedback').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('feedback').hidden=true,1900)}
function last(u){let x=Number(read(u.id));return x>1&&x<=number(u)?x:0}
function syncStars(){
 $('nSaved').hidden=!marks.size;$('nSaved').textContent=marks.size;
 document.querySelectorAll('[data-star]').forEach(b=>{let id=b.dataset.star,on=marks.has(id);b.setAttribute('aria-pressed',on);b.title=(on?'取消收藏':'加入收藏')+'・'+get(id).title;b.setAttribute('aria-label',b.title)});
}
function fav(id){let was=marks.has(id);if(was)marks.delete(id);else marks.add(id);save('stars',JSON.stringify([...marks]));if(tab==='saved')$('content').innerHTML=shelf();syncStars();flash((was?'已取消收藏':'已加入我的收藏')+(permanent?'':'（本次開啟期間有效）'))}
const lessonPic=(u,i)=>slides[u.id][i-1];
const img=(u)=>u.n?lessonPic(u,1):covers[u.id];
const focus={
'grade1-crops':[173,57,46],'school-walk':[161,52,41],'new-grade2-water':[187,19,49],'new-grade2-rice':[186,16,46],
'jumpstone':[184,5,47],'lion-head':[149,27,46],'hot-springs':[187,1,44],'jinshan-names':[181,5,48],
'seasons':[174,8,54],'graduation-feast':[175,11,55],
'1a':[217,0,51],'1b':[218,99,48],'2a':[214,1,52],'2b':[219,99,49],
'3a':[174,12,49],'3b':[174,87,53],'4a':[181,7,49],'4b':[182,93,47],
'5a':[181,12,50],'5b':[191,88,51],'6a':[196,3,45],'6b':[202,93,50]};
function art(u){let a=focus[u.id];return `<span class="crop${a?' focus':''}" ${a?`style="--wimg:${a[0]}%;--cx:${a[1]}%;--cy:${a[2]}%"`:''}><img src="${img(u)}" alt="" draggable="false"></span>`}
function star(u){return `<button class="fav" data-star="${u.id}" aria-pressed="${marks.has(u.id)}" aria-label="收藏${u.title}">${ic('star')}</button>`}
function play(u,page=1,custom=''){return `<a class="go" href="${lesson(u,page)}" aria-label="${custom||'開始上課'}，${u.title}">${ic('play')}${custom||'開始上課'}</a>`}
function row(u,wide=false){
 let r=last(u),theme=u.n?term(u)+'　'+tasks[food.indexOf(u)]:tag[u.id]||u.theme;
 if(wide&&!u.n)theme=term(u)+' · '+theme;
 return `<article class="row ${type(u)}"><div class="cover"><button class="openpic" title="預覽完整封面和所有投影片" aria-label="預覽，${u.title}" data-view="${u.id}">${art(u)}<span class="loupe">${ic('magnify')}</span></button>${star(u)}</div>
 <div class="copy"><div class="hint"><b>${theme}</b><span>${u.n?u.stage+' · ':''}${number(u)} 頁</span></div><h3><a href="${lesson(u)}" title="從第 1 頁開始">${u.title}</a></h3><p>${u.task||actions[u.id]||u.summary}</p></div>
 <div class="act">${play(u,r||1,r?'續上第 '+r+' 頁':'')}<button class="pre" data-prep="${u.id}" aria-label="教師備課，${u.title}">${ic('note')}教師備課</button></div></article>`
}
function cat(k,title,tip,arr){return `<section id="${k}" class="cat ${k}"><div class="cathead"><h2>${draw(k)}${title}</h2><small>${tip}</small></div><div class="rows">${arr.map(u=>row(u)).join('')}</div></section>`}
const finale=()=>cat('end','金山四季與中角宴','六年級畢業專題　｜　先選當季食材，再練習說菜',feasts);
const gradeNav=()=>`<nav class="grades" aria-label="選擇年級">${grade.slice(1).map((t,i)=>`<a href="#grade-${i+1}" ${g===i+1?'class="active" aria-current="page"':''}>${draw(i+1)}${name(i+1)}</a>`).join('')}</nav>`;
function videoImage(v){let id=v.route.split('/')[1];return assets[v.thumbnail]|| img(get(id))}
function extraVideos(){
 let list=vids.filter(v=>v.grade===name(g));if(g<4||!list.length)return '';
 return `<div class="aside history"><h3>${ic('movie')}${name(g)}影音<a href="#media">全部影片 →</a></h3>${list.map(v=>`<button data-video="${vids.indexOf(v)}"><span class="mini"><span class="crop"><img alt="" src="${videoImage(v)}"></span></span><span>${v.title}<small>${v.source}　${v.clip||''}</small></span>${ic('play')}</button>`).join('')}</div>`
}
function library(){

 return `<nav class="shortcut" aria-label="本年級快速跳轉"><button data-to="history">金山文史</button><button data-to="food">地瓜食農</button>${g===6?'<button data-to="end">四季與中角宴</button>':''}</nav>
 <div class="twocol"><div>${cat('history','金山文史','從中角出發',local(g))}</div><div>${cat('food','食農・金山地瓜','地瓜田寄來的十二封信',pair(g))}${extraVideos()}</div></div>
 ${g===6?finale():''}
`
}
function overview(){
 let yrs=grade.slice(1).map((s,i)=>`<section class="yr"><a class="year" href="#grade-${i+1}">${draw(i+1)}${s}年級</a>
 <div class="locals">${local(i+1).map(u=>`<a href="${lesson(u)}">${tag[u.id]}</a>`).join('')}</div>${pair(i+1).map(u=>`<a class="unit" href="${lesson(u)}"><strong>${term(u)}　</strong>${u.title}<small>${u.task}</small></a>`).join('')}</section>`).join('');
 return `<div class="lead"><h2>六年課程總表</h2><span>點年級看備課，點課名直接上課。</span></div><div class="planbox"><div class="yr planhead"><span>年級</span><span>金山文史</span><span>地瓜食農・上學期</span><span>地瓜食農・下學期</span></div>${yrs}</div>${finale()}`
}
function vidlink(v){return `<a class="go" href="https://www.youtube.com/watch?v=${v.id}${v.start?'&amp;t='+v.start+'s':''}" ${ext}>${ic('play')}看影片 ↗</a>`}
function video(v,showpic=true){
 let pg=+v.route.split('/')[2];
 return `<article class="video history">${showpic?`<button aria-label="影片介紹，${v.title}" data-video="${vids.indexOf(v)}" class="videoart"><img loading="lazy" src="${videoImage(v)}" alt=""><span>${ic('play')}</span></button>`:''}
 <div class="videobody"><div class="vmeta">${v.grade}　·　${v.source}${v.clip?'　'+v.clip:''}</div><h3>${v.title}</h3><p>${v.question}</p><div class="info">${vidlink(v)}<a href="${v.route}">搭配教材第 ${pg} 頁 →</a></div></div></article>`
}
function movies(){return `<div class="lead"><h2>中角影音區</h2><div class="filters">${[0,2,3,4,5].map(i=>`<button data-group="${i}" aria-pressed="${vGroup===i}">${i?name(i):'全部'}</button>`).join('')}</div></div><div class="videos">${vids.filter(v=>!vGroup||v.grade===name(vGroup)).sort((a,b)=>grade.indexOf(a.grade[0])-grade.indexOf(b.grade[0])).map(v=>video(v)).join('')}</div>`}
function shelf(){
 let grid=arr=>`<div class="listgrid">${arr.map(id=>`<div class="pile">${row(get(id),true)}</div>`).join('')}</div>`;
 return `<div class="lead"><h2>我的收藏</h2><small>${permanent?'收藏和進度只儲存在這個瀏覽器。':'此瀏覽器僅保留本次開啟時的紀錄。'}</small></div>
 ${marks.size?grid([...marks]):`<div class="blank"><img src="${assets.walk}" alt=""><div><h3>把常用的課放在這裡</h3><p>點課程縮圖旁的星星，就能加入收藏。</p><a href="#grade-${g}">回${name(g)}課表 →</a></div></div>`}
 ${recent.length?`<div class="lead"><h2>最近上課</h2><button id="clearRecent">清除最近清單</button></div>${grid(recent)}`:''}`
}
function dialogHead(title,close='panel'){return `<div class="dialoghead"><h2 ${close==='panel'?'id="pTitle"':''}>${title}</h2><button aria-label="關閉" data-dismiss="${close}">${ic('close')}</button></div>`}
function show(cls,html,key){
 const d=$('panel');d.className=cls;modal=key;d.innerHTML=html;
 if(!d.open)d.showModal();d.scrollTop=0;syncStars()
}
function thumbs(u,forProject=false){
 return `<div class="tiles">${Array.from({length:number(u)},(_,j)=>{
 let n=j+1,sub=u.segments?.findIndex(s=>s.p===n)??-1;
 return `<a href="${lesson(u,n)}" aria-label="投影第 ${n} 頁" ${forProject&&p===n?'aria-current="true"':''}>
 ${lessonPic(u,n)?`<img loading="lazy" alt="" src="${lessonPic(u,n)}">`:'<span class="mini10">這一批地瓜苗<br>從哪裡來？<img alt="" src="'+assets.vine+'"></span>'}
 <span>${n}${sub>=0?'　'+grade[sub+1]+'節':''}</span></a>`
 }).join('')}</div>`
}
function preview(u){
 show('preview '+type(u),dialogHead(u.title)+`<div class="inside">
 <img class="fullCover" src="${lessonPic(u,1)}" alt="${u.title}完整封面">
 <div class="rail"><div>${term(u)} · ${label[type(u)]} · ${number(u)} 頁</div><button class="pre" data-prep="${u.id}">${ic('note')}教師備課</button>${play(u,1,'從第 1 頁開始')}</div>
 <div class="thumbhead"><h3>選一頁投影</h3>${last(u)?play(u,last(u),'續上第 '+last(u)+' 頁'):''}</div>${thumbs(u)}</div>`,'preview:'+u.id)
}
function opts(u){return Array.from({length:number(u)},(_,i)=>`<option value="${i+1}">${i+1} / ${number(u)} 頁</option>`).join('')}
function prep(u){
 const r=last(u),clips=vids.filter(v=>v.route.split('/')[1]===u.id);
 let content=u.n?`<p class="question">${u.question}</p><h4>上課前準備</h4><p>${u.prep}</p><h4>學生作品</h4><p>${u.task}</p><h4>從這一節開始</h4>
 ${u.segments.map((s,i)=>`<a class="seg" href="${lesson(u,s.p)}"><strong>第${grade[i+1]}節</strong> ${s.name}<span>第 ${s.p} 頁 →</span></a>`).join('')}
 ${clips.length?'<h4>搭配影片</h4>'+clips.map(v=>video(v,false)).join(''):''}<details><summary>逐頁提問與資料來源</summary><label>選擇頁數　<select id="np">${opts(u)}</select></label><div id="ns"></div></details>`
 :`<p class="question">${u.summary}</p><h4>教學提示</h4><p>${u.teaching}</p><h4>課本對照與教材</h4>
 <p>《從中角出發》第 ${u.pages} 頁</p><div class="info"><a href="${base}book.pdf" ${ext}>開啟課本 ↗</a>${u.download?`<a href="${base}${u.id}.pdf" ${ext}>簡報 PDF ↗</a><a href="${base}${u.id}.pptx" ${ext}>下載 PowerPoint ↗</a>`:''}
 </div>
 ${duo.includes(u.id)?`<h4>畢業專題</h4><a class="seg" href="${u.id==='seasons'?'#lesson/graduation-feast/10':'#lesson/seasons/10'}">${u.id==='seasons'?'接著上中角宴・寫菜卡':'回看金山四季・六月菜單'} <span>第 10 頁 →</span></a>`:''}
 ${clips.length?'<h4>搭配影片</h4>'+clips.map(v=>video(v,false)).join(''):''}`;
 show('memo '+type(u),dialogHead(u.title)+`<div class="inside"><div class="hint"><b>${term(u)} · ${label[type(u)]}</b>${u.stage||''}　${number(u)} 頁</div><div class="info command">${play(u,1,'從第 1 頁開始')}${r?play(u,r,'續上第 '+r+' 頁'):''}<button data-view="${u.id}">${ic('grid')} 看縮圖</button></div>
 <div class="fields"><label>選頁 <select id="goto">${opts(u)}</select></label><a href="${lesson(u,r||1)}" id="targetPage">從這頁上課 →</a></div>${content}</div>`,'prep:'+u.id);
 $('goto').value=r||1;$('goto').onchange=()=>$('targetPage').href=lesson(u,+$('goto').value);
 if(u.n){
  function note(){let n=notes[u.id][+$('np').value-1];let ul=arr=>'<ul>'+arr.map(t=>'<li>'+text(t)+'</li>').join('')+'</ul>';$('ns').innerHTML='<h4>教師提示</h4>'+ul(n.cues)+(n.sources?.length?'<h4>出處</h4>'+ul(n.sources):'')}
  $('np').value=r||1;$('np').onchange=note;note()
 }
}
function showVid(i){let v=vids[i];show('details history',dialogHead('課堂影片')+'<div class="inside"><img class="fullCover" alt="" src="'+videoImage(v)+'">'+video(v,false)+'</div>','video:'+i)}
const norm=s=>String(s).toLowerCase().replaceAll('臺','台').replace(/[\s，、．。？・：]/g,'').replace(/甘[藷薯]|番薯|蕃薯/g,'地瓜');
const catalog=all.map(u=>[u,norm([term(u),name(gy(u)),u.theme,tag[u.id],u.title,u.n?['食農',tasks[food.indexOf(u)],u.question,u.task,u.prep,u.segments.map(x=>x.name).join('')].join(' '):[u.summary,u.teaching].join(' '),label[type(u)]].join(' '))]);
function searchNow(){
 let q=$('keyword').value.trim();searchString=q;let parts=q.split(/\s+/).map(norm).filter(Boolean);
 let match=s=>parts.every(t=>s.includes(t));
 let us=catalog.filter(([u,k])=>match(k)).map(([u])=>u).sort((a,b)=>gy(a)-gy(b));
 let vs=vids.filter(v=>match(norm([v.title,v.grade,v.unit,v.question,v.source].join(' '))));
 let html=`<div class="tally">${us.length} 份教材　·　${vs.length} 支影片</div>`;
 if(!vs.length&&!us.length)html+='<p>找不到這個詞，試試「地瓜」、「老街」或「五上」。</p>';
 $('results').innerHTML=html+us.map(u=>`<div class="result ${type(u)}"><button data-view="${u.id}"><span class="mini">${art(u)}</span><span><small>${term(u)} · ${label[type(u)]}</small>${u.title}</span></button>${play(u,1,'上課')}</div>`).join('')+vs.map(v=>`<div class="result history"><button data-video="${vids.indexOf(v)}">${ic('movie')} <span><small>${v.grade} · 影片</small>${v.title}</span></button>${vidlink(v)}</div>`).join('');
}
function search(q=''){show('searchbox history',dialogHead('搜尋課程與影片')+`<div class="inside"><label class="lookup">${ic('search')}<input id="keyword" autocomplete="off" type="search" aria-label="關鍵字" placeholder="輸入課名、年級、地點或主題"></label><div class="filters">${['地瓜','經濟作物','老街','水尾','中角宴'].map(t=>`<button data-key="${t}">${t}</button>`).join('')}</div><div id="results"></div></div>`,'search');$('keyword').value=q;$('keyword').oninput=searchNow;$('keyword').focus();searchNow()}
function seek(n){
 if(!unit||!Number.isInteger(n)||n<1||n>number(unit))return;
 p=n;save(unit.id,n);if(location.hash!==lesson(unit,n))location.replace(lesson(unit,n));
 $('prev').disabled=n===1;$('next').disabled=n===number(unit);
 $('page').value=n;if(unit.n)$('section').value=unit.segments.filter(s=>s.p<=n).at(-1)?.p||1;
 const url=lessonPic(unit,n);$('miss').hidden=true;$('slide').hidden=!url;$('special').hidden=!!url;
 if(url){if($('slide').getAttribute('src')!==url)$('slide').setAttribute('src',url);$('slide').alt=unit.n?notes[unit.id][n-1].text:unit.title+'，投影片第 '+n+' 頁'}
 $('progress').style.width=100*n/number(unit)+'%';document.title=unit.title+'｜第 '+n+' 頁'
}
function project(u,n){
 if(!unit){pos=scrollY;if($('panel').open)$('panel').close();$('feedback').hidden=true}
 if(unit!==u){
  unit=u;recent=[u.id,...recent.filter(x=>x!==u.id)].slice(0,6);save('recent',JSON.stringify(recent));
  $('lessonname').textContent=term(u)+'　'+u.title;$('section').hidden=!u.n;
  if(u.n)$('section').innerHTML='<option value="1">封面</option>'+u.segments.map((s,i)=>`<option value="${s.p}">第${grade[i+1]}節</option>`).join('');
  $('page').innerHTML=opts(u)
 }
 $('portal').hidden=true;$('viewer').hidden=false;
 seek(Math.min(number(u),Math.max(1,n)))
}
function gallery(){let d=$('jump');d.className=type(unit);d.innerHTML=dialogHead(unit.title,'jump')+'<div class="inside">'+thumbs(unit,true)+'</div>';d.showModal();d.querySelector('[aria-current]')?.focus()}
function render(){
 const h=location.hash,m=/^#(?:food|lesson)\/([a-z0-9-]+)\/(\d+)$/.exec(h);
 if(m&&old.includes(m[1])){location.replace('#grade-'+(old.indexOf(m[1])+1));return}
 if(m&&get(m[1])){project(get(m[1]),+m[2]);return}
 let back=!!unit;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if($('jump').open)$('jump').close();if($('panel').open)$('panel').close();
 unit=null;$('portal').hidden=false;$('viewer').hidden=true;
 const change=/^#grade-([1-6])$/.exec(h);if(change){g=+change[1];save('grade',g)}
 tab=h==='#media'?'movies':h==='#saved'?'saved':h==='#overview'?'map':'find';
 if(tab==='find'&&!change){try{history.replaceState(null,'','#grade-'+g)}catch{}}
 $('find').href=$('brand').href='#grade-'+g;
 for(let i of ['find','map','movies','saved']){let e=$(i);e.classList.toggle('on',i===tab);if(i===tab)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')}
 $('menu').innerHTML=tab==='find'?gradeNav():'';
 $('content').innerHTML=({find:library,movies,map:overview,saved:shelf})[tab]();
 if(back&&backPanel?.open&&document.querySelector('.prior'))document.querySelector('.prior').open=true;
 $('hero').classList.toggle('compact',tab!=='find');syncStars();
 document.title='從中角出發｜'+(tab==='find'?name(g):$(tab).textContent.replace(/\d/g,''));
 scrollTo(0,back?pos:0);
 if(back&&backPanel?.modal==='search')search(searchString);
 backPanel=null;origin=''
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a');if(!b)return;
 let a=b.dataset;
 if(a.star)fav(a.star);
 if(a.view)preview(get(a.view));
 if(a.prep)prep(get(a.prep));
 if(a.video!==undefined)showVid(+a.video);
 if(a.group!==undefined){vGroup=+a.group;$('content').innerHTML=movies()}
 if(a.key){$('keyword').value=a.key;searchNow();$('keyword').focus()}
 if(a.to)$(a.to).scrollIntoView({block:'start'});
 if(a.dismiss)$(a.dismiss).close();
 if(b.id==='clearRecent'){recent=[];save('recent','[]');$('content').innerHTML=shelf();syncStars()}
 if(b.tagName==='A'&&/^#(lesson|food)\//.test(b.getAttribute('href')||'')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
  if(unit){e.preventDefault();$('jump').close();seek(+b.hash.split('/')[2]);return}
  origin=location.hash||'#grade-'+g;
  backPanel={open:document.querySelector('.prior')?.open,modal:$('panel').open?modal:''}
 }
});
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
$('search').onclick=()=>search();$('back').onclick=()=>{if(origin)history.back();else location.replace('#grade-'+gy(unit))};
$('sheet').onclick=gallery;$('prev').onclick=()=>seek(p-1);$('next').onclick=()=>seek(p+1);
$('page').onchange=()=>{seek(+$('page').value);$('page').blur()};$('section').onchange=()=>{seek(+$('section').value);$('section').blur()};
$('fs').hidden=!document.fullscreenEnabled;
$('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('viewer').requestFullscreen()}catch{$('fs').hidden=true}};
document.addEventListener('fullscreenchange',()=>{$('fs').innerHTML=ic('full')+(document.fullscreenElement?'退出':'全螢幕')});
$('slide').onerror=()=>{if(unit&&lessonPic(unit,p)){$('miss').hidden=false;$('slide').hidden=true}};
$('retry').onclick=()=>{if(unit){$('slide').removeAttribute('src');seek(p)}};
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if(!unit&&e.key==='/'){e.preventDefault();search();return}
 if(!unit)return;
 if(e.key.toLowerCase()==='g'){e.preventDefault();gallery();return}
 if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(e.key)){
  e.preventDefault();seek(e.key==='Home'?1:e.key==='End'?number(unit):p+(['ArrowRight','PageDown'].includes(e.key)?1:-1))
 }
});
let start;$('screen').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
$('screen').addEventListener('touchend',e=>{if(start===null||!unit)return;let x=e.changedTouches[0].clientX-start;if(Math.abs(x)>55)seek(p+(x<0?1:-1));start=null},{passive:true});
if('scrollRestoration' in history)history.scrollRestoration='manual';
for(const i of document.querySelectorAll('[data-ico]'))i.innerHTML=ic(i.dataset.ico);
addEventListener('hashchange',render);
render();
