/* 中角校園記憶。遊戲採插畫重現，原始紀錄另附校方連結。 */
(() => {
'use strict';
const school='https://www.jjps.ntpc.edu.tw/var/file/0/1000/img/';
const timeline=school+'134/498371867.pdf#page=4';
const farm=school+'184/154710040.pdf#page=';
const lampSource='https://kmweb.moa.gov.tw/subject/subject.php?id=29083';
const moa='https://kmweb.moa.gov.tw/theme_data.php?id=63&theme=butterfly_illustration';
const destinations={history:'時光隧道',wall:'側門牆縫',pond:'夜訪水池'};
const popupNames={history:'校園老相簿',wall:'牆縫裡的小房客',pond:'熄燈後的星星'};
const years=[
 [2012,'老師種下了什麼？','這年十一月，幾位老師開始整理校園綠地，種下原生植物。','有些植物的葉子可以餵飽毛毛蟲，另一些開花時能讓蝴蝶吸蜜。','garden','leaf','看校園讀本','study'],
 [2014,'一千多株新鄰居','學校和原生植物復育協會辦了黑點大白斑蝶復育活動，在校園各處種下一千多株原生植物。','大白斑蝶的小寶寶吃爬森藤。一起看看牠怎麼變成一顆閃亮的金蛹。','garden','white','跟著大白斑蝶','爬森藤'],
 [2017,'水從哪裡來？','學校整理上操場的親水園區，把校外的活水引到水生池旁的集水塔。','水從集水塔出發，沿途滋潤了校園的花圃、水生池，還有中角農場。','trail','drop','走進水生池','pond'],
 [2020,'留一點黑夜給牠','下操場的水生池旁，多了一處螢火蟲復育園區。老師們希望這裡能讓螢火蟲安心生活。','校方的紀錄裡還有一條觀察螢火蟲的步道。一起試試看，熄燈後有什麼改變。','pond','firefly','到池邊熄燈','pond'],
 [2021,'從牆縫開始的故事','翻開 2020 至 2021 年的學校報告，側門旁有學生彩繪的笑臉貓，牆縫還有小房客。','校方在牆邊記錄到黑端豹斑蝶的幼蟲。小小一條縫，也可以是生命的家。','gate','larva','去撥開草叢','wall']
];
const svg=body=>'<svg aria-hidden="true" viewBox="0 0 180 140" fill="none" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const leaf=(x,y,r,s,base='#78a548',edge='#406d3a')=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><path d="M0 0Q-44-38 -2-88Q36-45 0 0Z" fill="'+base+'" stroke="'+edge+'" stroke-width="2"/><path d="M0 2Q-3-43-2-83M-2-22L-14-39M-2-37L-16-56M-2-53L-11-65M-1-30L11-46M-2-46L10-59" stroke="#f4efad" opacity=".7" stroke-width="2"/></g>';
function wing(){
 return '<g fill="#fffdf0" stroke="#252927" stroke-width="4"><path d="M0 60C-5 38-38 6-75 5C-94 8-80 54-67 66Q-44 83-4 71Z"/><path d="M-4 64Q-82 56-67 104Q-49 137-21 119Q-3 111-4 64Z"/><g fill="none" stroke-width="2"><path d="M-6 63Q-40 36-73 10M-5 67Q-59 43-81 37M-8 68L-67 63M-8 63L-48 15M-11 68L-62 89M-9 68Q-31 86-53 117M-6 68L-29 118M-10 42L-31 54L-32 65"/></g><g fill="#252927" stroke="none">'+[[71,15,5,3],[73,27,5,4],[64,37,5,3],[69,46,4,4],[61,57,5,3],[54,27,5,3],[43,35,3,4],[38,49,5,4],[49,58,4,3],[55,74,4,3],[60,86,4,4],[60,99,3,3],[52,110,4,4],[43,115,4,5],[32,115,4,5],[22,105,4,4],[29,95,5,3],[41,90,4,4],[36,75,3,4],[28,43,3,4]].map(([x,y,a,b])=>'<ellipse cx="-'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"/>').join('')+'</g></g>';
}
function art(id){
 switch(id){
 case 'white':return svg('<g transform="translate(90 4)">'+wing()+'<g transform="scale(-1 1)">'+wing()+'</g><path d="M-2 51Q-6 28-17 24M2 51Q6 28 17 24" stroke="#282e30" stroke-width="2"/><ellipse cy="75" rx="5.5" ry="27" fill="#29272c"/><circle cy="48" r="6" fill="#29272c"/></g>');
 case 'leaf':return svg('<path d="M88 128Q64 89 103 32" stroke="#395a31" stroke-width="6"/>'+leaf(85,114,-65,.94)+leaf(86,91,54,.94,'#9db845')+leaf(92,69,-24,.73,'#a9c456')+leaf(98,48,28,.52));
 case 'drop':return svg('<ellipse cx="90" cy="118" rx="70" ry="12" fill="#73bccd" opacity=".48"/><ellipse cx="90" cy="118" rx="54" ry="9" stroke="#f5fafb" stroke-width="3"/><path d="M90 8C82 41 48 60 48 83A42 40 0 0 0 132 83C132 60 105 39 90 8Z" fill="#5dbacf" stroke="#1d6d84" stroke-width="3"/><path d="M57 83Q56 66 81 44M58 93L60 96" stroke="white" stroke-width="7"/>');
 case 'firefly':return svg('<circle cx="88" cy="96" r="39" fill="#fff780" opacity=".17"/><g transform="rotate(29 90 70)" stroke="#253646" stroke-width="4"><path d="M86 34Q75 11 58 14M94 34Q105 11 122 14M75 53L57 42L53 44M105 53L123 42L127 44M74 70L53 74L47 81M106 70L127 74L133 81M74 84L59 91L54 105M106 84L121 91L126 105"/><rect x="73" y="36" width="34" height="82" rx="15" fill="#fff574"/><path d="M90 53Q42 50 28 89T90 53Q138 50 152 89T90 53Z" fill="#a3d9c1"/><circle cx="90" cy="37" r="10" fill="#29363c"/><rect x="71" y="38" width="38" height="56" rx="13" fill="#304a50"/><path d="M72 53Q69 33 90 34Q111 33 108 53Z" fill="#ed763d"/><path d="M90 55V91" stroke="#7ca09a" stroke-width="2"/></g>');
 case 'violet':return svg('<path d="M90 129Q87 64 101 45" stroke="#466c2b" stroke-width="5"/><g fill="#79a458" stroke="#355f38" stroke-width="2">'+[-1,1].map(s=>'<g transform="translate(90 124) scale('+s+' 1)"><path d="M0 0C-5-21 5-44 23-35C17-63 52-57 75-54C64-20 56-2 25-10Q14 8 0 0Z"/><path d="M-4 5L69-50M24-16L30-34M41-29L54-27" fill="none"/></g>').join('')+'</g><g transform="translate(100 46)">'+[0,72,144,216,288].map((a,i)=>'<path d="M0 1C-35-4-24-39 0-36C23-39 32-9 0 1Z" transform="rotate('+a+')" fill="'+['#9e81c6','#c2a2df','#e9dff8','#d1b5ea','#aa91dd'][i]+'" stroke="#825a9f" stroke-width="1.6"/>').join('')+'<path d="M-10 10L-3 1 0 16 3 1 9 11" stroke="#744a96" stroke-width="2"/><circle r="6" fill="#f2c059"/></g>');
 case 'larva':return svg('<g transform="rotate(-11 90 80)">'+Array.from({length:11},(_,i)=>{
 const x=21+i*13,y=Math.round(87-28*Math.sin(i*Math.PI/12)),s=i<2?.77:i>9?.95:1;
 return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-3 6L-1 21l6 2" stroke="#492e24" stroke-width="4"/><ellipse rx="12" ry="15" fill="#302326" stroke="#171814" stroke-width="2"/><path d="M-8-10L4-12" stroke="#f66333" stroke-width="4"/><circle cy="1" r="4" fill="#fb762e"/><circle cx="-3" cy="8" r="1.3" fill="#fff4d6"/><g stroke="#372427" stroke-width="2"><path d="M0-12L-7-30M-4-23V-28M-3-19L-8-21M1 1L7-13"/></g></g>'}).join('')+'<circle cx="159" cy="79" r="12" fill="#211c22" stroke="#17151a" stroke-width="2"/><path d="M156 71L159 76M163 88l3 4" stroke="#f26743" stroke-width="2"/><circle cx="162" cy="81" r="1.8" fill="#ecddc4"/></g>');
 default:return svg('<g stroke="#805420" stroke-width="2.6"><path d="M68 103Q72 53 137 34M41 60Q66 68 82 103"/><g stroke="#9f8a45" fill="#fdf5cd">'+[0,45,90,135,180,225,270,315].map(d=>'<path d="M0 0Q-9-31-3-27Q-2-39 0-30Q9-37 0 0Z" transform="translate(126 39) rotate('+d+')"/>').join('')+'</g><ellipse cx="68" cy="104" rx="10" ry="17" transform="rotate(26 68 104)" fill="#af713a"/></g>');
 }
}
const link=(href,title)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
const action=(k,text,cls='')=>'<button type="button" class="zm-action '+cls+'" data-zm="'+k+'">'+text+'</button>';
let teardown;
function destroy(){teardown?.();teardown=null}
function mount(container,tab='history'){
 destroy();
 const root=document.createElement('section');
 root.className='zm-place';
 root.innerHTML='<nav class="zm-tabs" aria-label="校園時光與生態">'+Object.entries(destinations).map(([k,s])=>action(k,s)).join('')+'</nav><div class="zm-scene"></div>';
 container.append(root);
 const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)],body=q('.zm-scene');
 const awarded=new Set(),visited=new Set(),blades=new Set(),found=new Set();
 let num=0,place='',lamp=true,drag=0,focusOn=0;
 const go=(name,plant)=>window.ZJopen?.(name,plant);
 const mark=id=>{if(!awarded.has(id)){awarded.add(id);window.saveFind?.(id)}};
 function enter(scene){
   body.scrollTop=0;place=scene;root.dataset.place=place;root.setAttribute('aria-label',popupNames[place]);drag=0;
   qa('.zm-tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.zm===place));
   if(scene==='history')album();
   else if(scene==='wall')wall();
   else night();
 }
 function album(){
   body.innerHTML='<div class="zm-album"><div class="zm-arch" aria-live="polite"></div><div class="zm-track"><div class="zm-yearBtns">'+years.map(([y],i)=>'<button type="button" data-zm="y'+i+'">'+y+'</button>').join('')+'</div><input type="range" aria-label="翻到哪一年" min="0" max="'+(years.length-1)+'" value="'+num+'" step="1"><div class="zm-tracknote"></div></div></div>';
   q('input').oninput=e=>turn(+e.target.value);turn(num);
 }
 function turn(i){
   num=i;visited.add(i);const [year,title,prose,note,image,ill,cta,next]=years[i];
   const all=visited.size===years.length;
   if(all)mark('history');
   q('.zm-arch').innerHTML='<div class="zm-photo"><img src="'+image+'.webp" alt="'+title+'情境插畫"><div class="zm-tape"></div><div class="zm-illustration">'+art(ill)+'</div><b>'+year+'</b></div>'+
      '<div class="zm-entry"><span>中角國小・校史插畫</span><h2>'+title+'</h2><p>'+prose+'</p><p>'+note+'</p><div class="zm-cta">'+action(next,cta,'zm-strong')+action('next',i===years.length-1?'回到第一頁':'翻下一頁')+'</div><div class="zm-sources">'+link(i===4?farm+'8':timeline,'翻閱校方原文')+(i===1?link('https://kmweb.moa.gov.tw/theme_data.php?id=62&theme=butterfly_illustration','大白斑蝶圖鑑'):'')+'</div></div>';
   q('input').value=i;q('input').setAttribute('aria-valuetext',year+' 年');
   qa('.zm-yearBtns button').forEach((b,j)=>{b.classList.toggle('zm-done',visited.has(j));b.setAttribute('aria-pressed',i===j)});
   q('.zm-tracknote').textContent=all?'翻完五頁，收下時光徽章！':'拖動時光軸，或點年份翻頁　'+visited.size+' / '+years.length;
 }

 const clues=[
   ['seed','風送來的小禮物','看看小小的牆縫。校方在迎風的一側留下空隙，讓種子有機會在這裡發芽。'],
   ['violet','蝴蝶寶寶的餐桌','小小的堇菜能養大黑端豹斑蝶的幼蟲。這朵花是遊戲裡的食草示意。'],
   ['larva','原來是黑端豹斑蝶！','黑端豹斑蝶也叫斐豹蛺蝶。中角國小的舊報告裡，就有一張牆縫邊的幼蟲照片。']
 ];
 const grass=n=>svg([[-53,.75],[-31,1.12],[-12,.89],[7,1.18],[28,.96],[54,.77],[-68,.78],[70,.61],[-22,.62],[20,.66]].map(([r,s],j)=>leaf(90+((j*3+n)%5-2)*9,132,r+n*4,s,['#315c33','#74973d','#4d8336','#3c7542','#81ae3a','#709233','#618338','#92ad48','#91a93c','#638d35'][j],'#426725')).join(''));
 const order=[1,2,0];
 function wall(){
   body.innerHTML='<div class="zm-backdrop zm-gate"></div><div class="zm-lead"><small>中角國小・校史情境重現</small><h2>牆縫裡的小房客</h2></div>'+
    '<div class="zm-bushes" aria-label="撥開草叢找幼蟲">'+order.map((i,j)=>'<button class="zm-bush" type="button" data-zm="b'+i+'" aria-label="撥開'+['左邊','中間','右邊'][j]+'的草叢"><span class="zm-gem">'+art(clues[i][0])+'</span><span class="zm-blades">'+grass(j)+'</span><i></i></button>').join('')+'</div>'+
    '<div class="zm-strip"><div class="zm-caption" aria-live="polite"></div><div class="zm-cta"></div><div class="zm-sources">'+link(farm+'8','校方的牆縫照片')+link(moa,'蝴蝶圖鑑')+'</div></div>';
   if(blades.size){restoreWall()}else showWall(-1);
 }
 function restoreWall(){
   blades.forEach(i=>{const b=q('[data-zm="b'+i+'"]');b.classList.add('zm-open');b.setAttribute('aria-label',clues[i][1])});showWall(focusOn)
 }
 function showWall(i){
   focusOn=i;
   q('.zm-caption').innerHTML=i<0?'<b>笑臉貓守著一個祕密</b><p>輕輕滑過三叢草，或點一下草尖。哪裡藏著毛毛蟲呢？</p>':'<b>'+clues[i][1]+'</b><p>'+clues[i][2]+'</p>';
   const done=blades.has(2);
   q('.zm-cta').innerHTML=(done?action('堇菜','跟牠長大','zm-strong'):action('tip','給我線索'))+(blades.size===3?action('resetWall','再找一次'):('<span>'+blades.size+' / 3</span>'));
   qa('.zm-bush').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.zm[1]===i));
 }
 function reveal(i){
   if(i===2&&!blades.has(i))mark('wallbug');
   blades.add(i);focusOn=i;restoreWall();
 }
 const points=[[16,41],[47,53],[80,32]];
 const firsts=['光點一閃一閃，螢火蟲正在發送訊號。','有些螢火蟲會靠閃光的節奏尋找伴侶。','在戶外賞螢時，記得把相機的閃光燈關掉。'];
 function night(){
   body.innerHTML='<div class="zm-backdrop zm-night"></div><div class="zm-beam" aria-hidden="true"></div>'+
     '<div class="zm-lead"><small>中角國小・夜間生態模擬</small><h2>熄燈後的星星</h2></div>'+
     '<div class="zm-search" role="group" tabindex="0" aria-label="拖動光圈，可用方向鍵移動。按空白鍵開關燈。">'+
     points.map(([x,y],i)=>'<button class="zm-glow" type="button" style="left:'+x+'%;top:'+y+'%;--n:'+i+'" data-zm="f'+i+'" aria-label="觀察第'+(i+1)+'隻螢火蟲"><i></i></button>').join('')+'</div>'+
     '<div class="zm-cloud" aria-hidden="true">'+Array.from({length:42},(_,n)=>'<i style="--d:'+((n*2.7)%6).toFixed(2)+'s;left:'+((17+n*53)%100)+'%;top:'+(24+(n*31%45))+'%;--r:'+(n%4+3)+'px"></i>').join('')+'</div>'+
     '<div class="zm-strip"><div class="zm-caption" aria-live="polite"></div><div class="zm-cta"></div><div class="zm-sources">'+link(timeline,'校方復育紀錄')+link(lampSource,'賞螢守則')+'</div></div>';
   showNight();
 }
 function showNight(i){
   const done=found.size===3;
   root.dataset.lamp=lamp?'1':'0';root.classList.toggle('zm-show',done&&!lamp);
   qa('.zm-glow').forEach((b,j)=>{b.hidden=lamp;b.setAttribute('aria-pressed',found.has(j));b.classList.toggle('zm-seen',found.has(j))});
   const msg=lamp?['拖動暗紅色光圈看池畔','2020 年，學校在下操場水生池旁開闢螢火蟲復育區。試著熄燈，讓眼睛慢慢適應黑暗。']:
   done?['收下微光徽章！','你看，池邊亮起來了。真正賞螢時要安靜觀察，別用燈直照牠們。']:
   ['碰一下會呼吸的光　'+found.size+' / 3',i===undefined?'有三盞小燈在草叢和水面上方閃爍。找到牠們，看看還有誰會出現。':firsts[i]];
   q('.zm-caption').innerHTML='<b>'+msg[0]+'</b><p>'+msg[1]+'</p>';
   q('.zm-cta').innerHTML=action('lamp',lamp?'熄燈等一等':'開啟紅光','zm-strong')+(done&&!lamp?action('again','再看一次'):action('study','校園讀本'));
   if(done&&!lamp)mark('pond');
 }
 function aim(x,y){
   const b=body.getBoundingClientRect();
   body.style.setProperty('--x',Math.max(0,Math.min(x,b.width))+'px');
   body.style.setProperty('--y',Math.max(0,Math.min(y,b.height))+'px');
   if(!lamp)qa('.zm-glow').forEach((button,i)=>{
      if(found.has(i))return;const r=button.getBoundingClientRect();
      if(Math.hypot((b.left+x)-(r.left+r.width/2),(b.top+y)-(r.top+r.height/2))<34){found.add(i);showNight(i)}
   })
 }
 function glide(e){
   if(place==='wall'&&drag){
     qa('.zm-bush').forEach(b=>{const r=b.getBoundingClientRect();let i=+b.dataset.zm[1];
       if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&(!blades.has(i)||focusOn!==i))reveal(i)
     });
   }
   if(place==='pond'&&(drag||lamp&&e.pointerType==='mouse')){
     const b=body.getBoundingClientRect();aim(e.clientX-b.left,e.clientY-b.top)
   }
 }
 body.onpointerdown=e=>{
   if(place==='history'||e.target.closest('.zm-strip')||e.button!==0)return;
   drag=1;glide(e)
 };
 body.onpointermove=glide;
 body.onpointercancel=body.onpointerleave=body.onpointerup=()=>{drag=0};
 body.onkeydown=e=>{
   if(place!=='pond'||!e.target.classList.contains('zm-search'))return;
   const key=e.key;
   if(key===' '||key==='Enter'){e.preventDefault();lamp=!lamp;showNight();return}
   if(!key.startsWith('Arrow'))return;
   e.preventDefault();
   aim((parseFloat(body.style.getPropertyValue('--x'))||body.clientWidth*.5)+({ArrowLeft:-25,ArrowRight:25}[key]||0),(parseFloat(body.style.getPropertyValue('--y'))||body.clientHeight*.53)+({ArrowUp:-25,ArrowDown:25}[key]||0))
 };
 root.onclick=e=>{
    const b=e.target.closest('[data-zm]');if(!b)return;
    const key=b.dataset.zm;
    if(Object.hasOwn(destinations,key)){enter(key);return}
    switch(key){
      case '爬森藤':case '堇菜':go('life',key);break;
      case 'study':go('study');break;
      case 'next':body.scrollTop=0;turn((num+1)%years.length);q('[data-zm="next"]').focus({preventScroll:true});break;
      case 'resetWall':blades.clear();wall();break;
      case 'tip':q('.zm-caption p').textContent='看中間那叢搖動的草，底下有一抹黑色和橘色。';q('[data-zm="b2"]').classList.add('zm-tip');break;
      case 'lamp':lamp=!lamp;showNight();q('[data-zm="lamp"]').focus({preventScroll:true});break;
      case 'again':found.clear();lamp=true;showNight();break;
      default:if(key[0]==='y')turn(+key[1]);if(key[0]==='b')reveal(+key[1]);if(key[0]==='f'){found.add(+key[1]);showNight(+key[1])}
    }
 };
 teardown=()=>{root.remove()};
 enter(Object.hasOwn(destinations,tab)?tab:'history')
}
window.ZJmemory={mount,destroy,art};
})();
