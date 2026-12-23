(()=>{
'use strict';
const $=s=>document.querySelector(s), world=$('#world'),scene=$('#scene'),vp=$('#viewport'),layer=$('#layer'),inside=$('#inside'),sheet=$('#sheet'),paper=$('#paper'),audio=$('#audio');
const paths={
 back:'M15 5l-7 7 7 7',forward:'M9 5l7 7-7 7',x:'M5 5l14 14M19 5L5 19',
 help:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20M9 9a3 3 0 1 1 5 2.3c-1.2 1-2 1-2 3M12 17h.02',
 sound:'M3 10v4h4l5 5V5l-5 5zM15 8q4 4 0 8M18 5q7 7 0 14',
 mute:'M3 10v4h4l5 5V5l-5 5zM16 10l5 5M21 10l-5 5',
 leaf:'M4 18C-1 2 14 7 21 3Q22 22 7 19M3 22L15 10',
 flower:'M12 9a3.5 3.5 0 1 0 .01 0M8 7C8-1 16-1 16 7 23 3 26 13 18 14 24 21 15 25 12 18 9 25 0 21 6 14 -2 13 1 3 8 7Z',
 sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 winter:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-.3L6 6M20 14l-4 .3 2 3.7M6 18l2-3.7L4 14M18 6l-2 3.7 4 .3',
 stage:'M2 5h20v3H2zM5 8v10h14V8M2 21h20M8 15a4 4 0 0 1 8 0',
 pavilion:'M2 10l10-7 10 7H2ZM6 10v10M18 10v10M4 21h16M8 16h8',
 wall:'M12 22C6 22 2 18 2 12a10 10 0 0 1 20 0c0 5-4 4-8 4s3 6-2 6ZM7 11h.5M11 7h.5M16 9h.5',
 hall:'M4 21V5h16v16M2 21h20M2 4h20M9 21v-6h6v6M8 9h1m6 0h1',
 trail:'M12 2l7 9h-3l5 7H3l5-7H5zM12 18v4',
 swap:'M3 8h17l-4-4M21 16H4l4 4',
 lens:'M11 3a8 8 0 1 0 .1 0M17 17l5 5M8 11h6M11 8v6',
 camera:'M3 7h4l2-3h6l2 3h4v13H3zM12 10a3.4 3.4 0 1 0 .1 0',
 star:'M12 2l3 7 7 .5-5 5 1.4 7L12 18l-6.4 3.5L7 14.5l-5-5L9 9z'
};
const svg=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const sprite=n=>'<span aria-hidden="true" class="sprite" style="--pos:'+(n%3*50)+'% '+(n>2?100:0)+'%"></span>';
$('#dock').innerHTML='<button data-go="bag">'+sprite(5)+'探險背包<small id="count" hidden></small></button>';
const scenes={map:'校園總圖',stage:'彩虹司令台',gazebo:'樹下涼亭',hall:'穿堂前',trail:'林蔭小徑'};
let view='map', module=null,previous=0,music=false,timer=0,now=0,mapLeft=null;
const saved=new Set();
try{for(const id of JSON.parse(localStorage.getItem('zhongjiao.trails.v1')||'[]'))saved.add(id)}catch{}
const birds=['細帶環蛺蝶','青鳳蝶','大白紋鳳蝶','橙端粉蝶'];
const treasures=[
 ...birds.map((b,i)=>['egg'+(i+1),b,'bug'+(i+1),-1]),
 ['wall','彩繪尋寶','wall',4],['word','穿堂的祕密','hall',0],['garden','種出蝶園','garden',3],['story','繪本讀者','story',1],
 ['life','展翅時刻','life',4],['fly','飛行高手','fly',2],['draw','彩蝶畫家','draw',3],['history','時光旅行','history',0],['wallbug','小小房客','sidegate',4],['pond','池邊星光','pond',4],['photo','生態攝影','camera',2],['book','選書小幫手','books',1],['read','中角故事迷','read',1],['fieldtrip','校樹足跡','trees',0]
];
function count(){let n=treasures.filter(t=>saved.has(t[0])).length;$('#count').textContent=n;$('#count').hidden=n===0}
function store(){try{localStorage.setItem('zhongjiao.trails.v1',JSON.stringify([...saved]))}catch{}count()}
window.saveFind=id=>{if(saved.has(id))return;saved.add(id);store();if(!sheet.open&&!layer.open)toast('新發現已放進背包！')};
count();
function toast(t){const x=$('#toast');x.textContent=t;x.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>x.classList.remove('on'),2900)}
const seasons=[
 ['春','flower','厚葉石斑木',127210,'春天，找找枝頭成簇的小白花，湊近看花心的顏色。','https://www.jjps.ntpc.edu.tw/p/406-1000-5222,r115.php'],
 ['夏','sun','穗花棋盤腳',127198,'夏天的傍晚，垂下來的花穗開始綻放。隔天早晨，可以找找樹下掉落的粉白色花絲。','https://nativetree.forest.gov.tw/tree/Info/0a2463a1ce4a4893b846da66f02e3f34'],
 ['秋','leaf','水黃皮',126986,'秋天也有機會看見淡紫色的花。把目光移到葉尖，找找細帶環蛺蝶留下的小小線索。','https://www.ntsec.gov.tw/article/detail.aspx?a=1455'],
 ['冬','winter','山櫻花',127055,'留意冬季的枝條，等一月、二月天氣變化時，看看枝頭有沒有冒出粉紅的花苞。','https://climate.cwa.gov.tw/ClimatePedia/detail_page/2']
];
const times=['清晨','白天','黃昏','夜晚'],weathers=['晴朗','微雨','起風'];
let hour=1,weather=0,auto=true,helpOn=false;
function syncClock(){
 if(!auto)return;
 const date=new Date(Date.now()+28800000),h=date.getUTCHours();
 now=Math.floor(((date.getUTCMonth()+10)%12)/3);
 hour=(h<5||h>=19)?3:h<9?0:h<17?1:2
}
syncClock();
function recolor(){
 const [s,i]=seasons[now];$('#season').innerHTML=icon(i)+s+'・'+times[hour]+(weather?'・'+weathers[weather]:'');
 $('#season').setAttribute('aria-label',s+'天'+times[hour]+weathers[weather]+'，切換季節、時間與天氣');
 scene.style.setProperty('--tint',['#ffd4dc59','#edff9a20','#ffb14385','#b6d5f168'][now]);
 $('#season i').style.color=['#d76776','#cb841c','#b75229','#4688a5'][now];
 world.dataset.time=hour;world.dataset.weather=weather;
 const air=$('#air');air.innerHTML='';
 const type=weather===1?'rain':weather===2?'wind':hour===3?'glow':now===0?'petal':now===2?'gold':'';
 for(let j=0;type&&j<(type==='rain'?86:type==='glow'?21:11);j++){
   const part=document.createElement('i');part.className=type;part.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;--d:'+(.74+Math.random()*.78)+';animation-delay:-'+Math.random()*16+'s';air.append(part)
 }
 const walkers=$('.walk');if(walkers){
   const n=hour===3?4:weather===1?3:view==='gazebo'?1:view==='trail'?2:view==='stage'?5:0;
   walkers.style.backgroundPosition=(n%3*50)+'% '+(n>2?100:0)+'%';walkers.dataset.pose=n;
   walkers.dataset.go=['hint','read','life','season','pond','camera'][n];
   walkers.setAttribute('aria-label','奔浪和莉莎，'+['一起找祕密','一起讀故事','看毛毛蟲','一起看天氣','去水池探險','一起拍照'][n])
 }
}
setInterval(()=>{const was=hour+'-'+now;syncClock();if(was!==hour+'-'+now)recolor()},60000);
function calendar(){
 const [s,i,name,n,txt,url]=seasons[now];
 const row=(items,prefix,which)=>'<div class="options">'+items.map((a,j)=>'<button class="chip '+(j===which?'chosen':'')+'" data-go="'+prefix+j+'" aria-pressed="'+(j===which)+'">'+a+'</button>').join('')+'</div>';
 popup('中角的天空',row(seasons.map(a=>icon(a[1])+a[0]),'season',now)+row(times,'time',hour)+row(weathers,'weather',weather)+'<div class="note"><h2>'+s+'天的'+name+'</h2><p>'+txt+'</p><button class="smallbtn" data-go="tree'+n+'">看看這棵樹</button><a href="'+url+'" target="_blank" rel="noopener">花期資料</a></div><div class="xxMore"><button class="smallbtn" data-go="close">回校園看看</button><button class="chip" data-go="'+(hour===3?'pond':'fly')+'">'+(hour===3?'夜訪水池':'跟蝴蝶飛')+'</button><button class="chip" data-go="auto">'+(auto?'✓ ':'')+'跟著臺灣時間</button></div><small>天氣為遊戲模擬。花期每年都可能不同。</small>','skySheet')
}
const icons={camera:'camera',album:'camera',day:'sun',wall:'wall',draw:'wall',season:'sun',pond:'winter',help:'help',hint:'lens',stage:'stage',hall:'hall',trail:'trail',gazebo:'pavilion',badges:'star',sidegate:'leaf',history:'pavilion',fly:'flower'};
const pages=[
 [['life','陪蝴蝶長大',-2],['fly','跟蝴蝶飛',-3],['garden','蝴蝶花園',3],['camera','生態相機'],['draw','畫一隻蝶'],['history','校園老相簿'],['sidegate','側門牆縫'],['pond','夜訪水池'],['wall','彩繪尋寶']],
 [['books','到校借書',1],['read','故事和紀錄',2],['web','逛生態網站',4],['list','我的書單',5],['movie','樹下放映室',2],['story','有聲繪本',1]],
 [['trees','校樹地圖',0],['field','生態圖鑑',1],['badges','我的徽章'],['album','觀察相簿'],['season','四季日夜'],['hint','顯示提示'],['stage','司令台'],['gazebo','木涼亭'],['hall','校舍穿堂'],['trail','林蔭小徑'],['help','怎麼玩']]
];
function backpack(i=0){
 const tabs=['去探險','自主學習','地圖與收藏'].map((name,j)=>'<button data-go="pack'+j+'" aria-pressed="'+(i===j)+'" class="chip '+(i===j?'chosen':'')+'">'+name+'</button>').join('');
 popup('探險背包','<div class="options">'+tabs+'</div><div class="xxGrid">'+pages[i].map(([go,title,n])=>'<button data-go="'+go+'">'+(n===undefined?icon(icons[go]):n<0?'<img src="b'+(n===-2?1:2)+'.webp" alt="">':sprite(n))+'<span>'+(go==='hint'&&helpOn?'收起提示':title)+'</span></button>').join('')+'</div><div class="xxFooter"><button data-go="badges">'+icon('star')+'徽章 '+treasures.filter(t=>saved.has(t[0])).length+' / '+treasures.length+'</button><button data-go="list">'+icon('leaf')+'我的書單</button></div>','xxBag')
}
function showMyWing(){
 scene.querySelector('.customfly')?.remove();
 try{const img=localStorage.getItem('zj.mywing');if(!/^data:image\/png;base64,[a-zA-Z0-9+/]+=*$/.test(img))return;
 const b=document.createElement('button');b.className='flutter customfly';b.dataset.go='fly';b.setAttribute('aria-label','帶我畫的蝴蝶飛一圈');b.style.cssText=pos(view==='map'?42:56,25)+'--delay:-1s;--deg:-16deg';const wing=new Image();wing.src=img;wing.alt='';b.append(wing);scene.append(b)
 }catch{}
}
const object=(x,y,k,label,num,cls='')=>'<button class="prop '+cls+'" style="'+pos(x,y)+'" data-go="'+k+'" aria-label="'+label+'">'+(typeof num==='number'?sprite(num):icon(num))+'<span>'+label+'</span></button>';
function secrets(v){
 let s='';
 if(v==='map'){
  s+=object(17.8,58.6,'books','圖書館',1,'labelled')+object(72,63,'camera','拍蝴蝶','camera')+zone(60,27,10,12,'tree126898','樹冠裡的榕樹')+zone(37,12,12,13,'tree127055','看看山櫻花')+zone(78,22,13,15,'tree127093','看看青楓')+zone(61,87,17,14,'garden','走進蝴蝶花園')+zone(93,83,12,23,'garden','走進蝴蝶花園')+zone(7,89,14,22,'garden','走進蝴蝶花園')+zone(90,6,15,10,'season','看天空');
 }else if(v==='stage'){
  s+=object(34,54,'books','圖書館',1,'labelled')+object(78,57,'movie','放映室',2)+zone(50,11,65,19,'season','看天空')+zone(35,42,12,20,'tree126990','看看紅楠');
 }else if(v==='gazebo'){
  s+=object(59,61,'history','翻老相簿',1,'labelled')+object(72,69,'pond','夜訪水池','winter')+zone(27,35,10,19,'tree126986','看看水黃皮')+zone(50,10,40,16,'season','看天空');
 }else if(v==='hall'){
  s+=object(32,52,'books','圖書館',1)+object(68,50,'movie','放映室',2)+zone(50,8,54,14,'season','看天空');
 }else{
  s+=object(24,57,'sidegate','側門牆縫','leaf','labelled')+object(52,74,'pond','夜訪水池','winter')+object(67,48,'web','上網查一查',4)+zone(87,83,21,28,'garden','種植花園')+zone(61,9,9,15,'season','看天空')
 }
 if(v!=='hall'){const [x,y]=({stage:[43,76],gazebo:[48,81],trail:[34,81],map:[35,48]})[v];s+='<button class="walk" style="'+pos(x,y)+'"></button>'}
 return s
}
function chase(i){
 const name=birds[i-1],plant=i===1&&view==='trail'?'山黃麻':['水黃皮','紅楠','食茱萸','魚木'][i-1];
 popup(name,'<div class="xxCatch"><img src="b'+i+'.webp" alt="'+name+'插畫"><p>「一起飛吧！也可以去'+plant+'，找找我小時候的模樣。」</p></div><div class="xxMore"><button class="smallbtn" data-go="ride'+i+'">跟我飛</button><button class="chip" data-go="raise'+i+'">陪我長大</button><button class="chip" data-go="bug'+i+'">翻葉找卵</button></div><div class="xxFooter"><button data-go="camera">'+icon('camera')+'拍蝴蝶</button><button data-go="life">找其他蝴蝶 ›</button></div>','xxCard')
}
window.treeQR=t=>{
 const link='https://zjes2498.github.io/peichieh/butterfly/?tree='+t.id;
 popup(t.n+'・'+t.tag,'<div class="xxQr"><img src="qr/'+t.id+'.svg" alt="'+t.n+'的樹籍 QR Code"><p>用手機掃描，直接開啟這棵樹的照片和觀察頁。</p><a href="qr/'+t.id+'.svg" download="中角國小_'+t.n+'_'+t.id+'.svg">下載樹牌 QR Code</a>　<a target="_blank" rel="noopener" href="'+link+'">開啟連結</a><p><small>掃碼需要連上網路。到樹旁觀察，請把花和葉子留在樹上。</small></p></div>')
};
const pos=(x,y)=>'--x:'+x+'%;--y:'+y+'%;';
const pin=(x,y,go,title,type=go,bg='#267760')=>'<button class="pin" style="'+pos(x,y)+'--bg:'+bg+'" data-go="'+go+'">'+icon(type)+title+'</button>';
const zone=(x,y,w,h,go,label,cls='spot')=>'<button class="'+cls+'" style="'+pos(x,y)+'--w:'+w+'%;--h:'+h+'%" data-go="'+go+'" aria-label="'+label+'"></button>';
const flight=(x,y,i,d)=>'<button aria-label="跟著'+birds[i-1]+'" class="flutter" data-go="chase'+i+'" style="'+pos(x,y)+'--delay:-'+(i*2.34)+'s;--deg:'+d+'deg"><img src="b'+i+'.webp" alt=""></button>';
const leaf=(x,y,id)=>'<button class="flora" style="'+pos(x,y)+'" data-go="tree'+id+'" aria-label="觀察'+ZJtrees.all.find(t=>t.id===id).n+'">'+svg('leaf')+'</button>';
const hintMap={map:['點蝴蝶，跟牠飛！','彩繪牆裡藏了誰？','點小書本，挑一本書'],stage:['往右找山海彩繪牆','點彩虹看校園實景'],gazebo:['椅子上有本老相簿！','點綠葉看校園的樹'],trail:['點綠葉，認識校園樹','點蝴蝶，再把葉子翻過來'],hall:['點點穿堂上的七個字','從穿堂走進繪本裡']};
let hintIdx=0;
function draw(v){
 world.dataset.scene=v;world.classList.toggle('hints',helpOn);
 let markup='<img class="art" draggable="false" src="'+v+'.webp" alt="'+scenes[v]+'手繪場景"><div class="colorwash"></div>';
 let turns=[];
 if(v==='map'){
   markup+=zone(10,21,13,16,'wall','山海彩繪牆')+zone(15.5,47,14,15,'stage','走到司令台前')+zone(50,41,12,14,'gazebo','走到木涼亭前')+zone(37,72,38,16,'hall','走到校舍穿堂前')+zone(79,54,25,26,'trail','往下操場的林蔭小徑')
    +pin(11.5,15.7,'wall','山海彩繪牆','wall','#cd6547')+pin(16.4,42,'stage','司令台','stage','#4278a4')
    +pin(49.9,35.1,'gazebo','木涼亭','pavilion','#967044')+pin(37.9,64.5,'hall','校舍穿堂','hall','#40809b')+pin(76.8,33.5,'trail','林蔭小徑','trail')
    +flight(26,27,1,-24)+flight(63,53,2,21)+flight(83,74,4,-14);
 }else if(v==='stage'){
   markup+=zone(50,51,12,16,'live','司令台實景')+zone(90,46,16.4,27,'wall','放大山海彩繪牆')+pin(90,32,'wall','找彩繪裡的小動物','lens','#cd6547')+pin(50,44,'live','看實景','camera','#447ca3')+leaf(18,49,126986)+flight(28,61,1,-27)+flight(71,38,3,25);
   turns=[['gazebo','看對面的涼亭'],['mural','往彩繪牆']];
 }else if(v==='gazebo'){
   markup+=zone(59,51,24,29,'live','涼亭實景')+pin(59,40,'live','看實景','camera','#447ca3')+zone(88.6,59,5,12,'statue','找到白色蝴蝶雕塑')+leaf(36,51,126990)+leaf(78,49,126959)+flight(43,63,2,32)+flight(17,35,4,-23);
   turns=[['stage','看對面的司令台']];
 }else if(v==='hall'){
   markup+=zone(50.5,49,28,8,'word','真善美愛與希望')+zone(50,61,10,11,'story','穿過走廊，打開繪本')+zone(49.8,80.8,10,26,'story','奔浪和莉莎牽著手看校舍，一起讀繪本')+pin(50.5,45,'word','讀讀穿堂上的字','star','#c45d46')+leaf(30,65,127240)+leaf(71,64,127187)+flight(39,39,4,-10)+flight(63,60,1,12);
   turns=[['front','對照實景'],['stage','去司令台']];
 }else{
   markup+=leaf(20,42,127240)+leaf(39,56,126990)+leaf(71,83,126959)+pin(78,38,'garden','種座蝴蝶花園','flower','#c86746')+flight(31,56,1,-26)+flight(55,46,2,18)+flight(81,63,3,-30);
   turns=[['trees','找校園的樹'],['gazebo','去木涼亭']];
 }
 if(v==='hall')markup=markup.replace('穿堂前手繪場景','穿堂前的奔浪和莉莎，穿著黃上衣、海藍和草綠短褲，望向真善美愛與希望七個字');
 scene.className=v==='map'?'':'side';scene.innerHTML=markup+secrets(v);showMyWing();
 $('#guides').setAttribute('aria-label',v==='hall'?'探索工具':'奔浪和莉莎的提示');$('#brand').hidden=v!=='map';$('#where').hidden=v==='map';$('#where h1').textContent=scenes[v];
 $('#turn').innerHTML=turns.map(([k,t])=>'<button class="chip" data-go="'+k+'">'+icon(k==='front'?'camera':k==='mural'?'forward':'swap')+t+'</button>').join('');
 hintIdx=0;$('#guides span').textContent=hintMap[v][0];recolor();
}

function panButtons(){
 const width=scene.offsetWidth-vp.clientWidth;
 scene.classList.toggle('movable',width>3);
 $('#panL').hidden=vp.scrollLeft<3;$('#panR').hidden=vp.scrollLeft>=width-3;
}
function scrollToAt(x,animate=true){
 vp.scrollTo({left:x,behavior:animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});panButtons()
}
function goTo(v){
 if(view==='map')mapLeft=vp.scrollLeft;
 view=v;draw(v);
 const focus=({stage:.50,gazebo:.59,hall:.5,trail:.37,map:.334})[v];
 scrollToAt(v==='map'&&mapLeft!==null?mapLeft:scene.offsetWidth*focus-vp.clientWidth/2,false);
}
vp.addEventListener('scroll',panButtons,{passive:true});
vp.addEventListener('wheel',e=>{if(scene.offsetWidth<=vp.clientWidth||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();vp.scrollLeft+=e.deltaY},{passive:false});
let dragOrigin=null,slid=false;
vp.addEventListener('pointerdown',e=>{slid=false;if(e.pointerType==='mouse'&&e.button===0&&scene.offsetWidth>vp.clientWidth)dragOrigin=[e.clientX,vp.scrollLeft]});
vp.addEventListener('pointermove',e=>{if(!dragOrigin)return;const dx=dragOrigin[0]-e.clientX;if(!slid&&Math.abs(dx)<5)return;slid=true;vp.setPointerCapture(e.pointerId);scene.classList.add('drag');vp.scrollLeft=dragOrigin[1]+dx});
function endDrag(){dragOrigin=null;scene.classList.remove('drag')}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
vp.addEventListener('click',e=>{if(slid&&e.detail){e.stopPropagation();slid=false}},true);
const resize=new ResizeObserver(()=>{
 let fraction=previous?(vp.scrollLeft+vp.clientWidth/2)/previous:matchMedia("(max-aspect-ratio:3/4)").matches?.317:.334;
 if(previous!==scene.offsetWidth&&previous!==0&&vp.scrollLeft<3)fraction=view==='map'?.334:view==='gazebo'?.59:.5;
 previous=scene.offsetWidth;scrollToAt(fraction*previous-vp.clientWidth/2,false)
});
resize.observe(vp);
function popup(title,html,cls=''){
 sheet.className=cls;paper.innerHTML='<h2>'+title+'</h2>'+html;paper.scrollTop=0;
 if(!sheet.open)sheet.showModal()
}
function closePopup(){if(sheet.open)sheet.close()}
function closeLayer(){
 module?.destroy();module=null;inside.replaceChildren();showMyWing();if(layer.open)layer.close();
 if(music&&audio.paused)audio.play().catch(()=>{})
}
function launch(m,...params){
 closePopup();module?.destroy();inside.replaceChildren();module=m;
 if(m===ZJreader)audio.pause();else if(music&&audio.paused)audio.play().catch(()=>{});
 if(!layer.open)layer.showModal();
 m.mount(inside,...params)
}
window.showTree=n=>launch(ZJfield,'tree',n);
window.locateTree=n=>launch(ZJtrees,n);
const hidden=[[50,50,6,7,'黃蝴蝶','一對翅膀像兩片檸檬黃的花瓣。'],[63.8,33,4,6,'瓢蟲','紅色的背上有黑色的小圓點。'],[73,60.5,7,8,'蜻蜓','透明的長翅膀，一左一右伸到水面上。'],[23,65.5,9,7,'蚱蜢','牠綠綠的身體跟草地幾乎融在一起。']];
function wall(){
 popup('山海彩繪牆','<div class="gallery"><img src="mural.webp" alt="學校提供的完工圖。彩繪有海浪、白鷺、老鷹、樹木和地底的地瓜與芋頭。">'+hidden.map(([x,y,w,h,t],i)=>zone(x,y,w,h,'find'+i,t,'secret'+(saved.has('wall'+i)?' found':''))).join('')+'</div><div class="captionline"><p id="foundText"></p><button class="smallbtn" data-go="clue">給我提示</button></div><div class="xxFooter"><small>中角國小提供的彩繪完工示意圖</small><button data-go="draw">創作我的蝴蝶 ›</button></div>','wall');progress()
}
function progress(i=-1){
 let n=paper.querySelectorAll('.found').length;
 if(n===4)window.saveFind('wall');
 $('#foundText').textContent=n+' / 4　'+(n===4?'全找到了！彩繪牆徽章已收入背包。':i<0?'找找畫中的四隻昆蟲，輕輕碰一下。':'找到'+hidden[i][4]+'！'+hidden[i][5]);
 if(n===4){let btn=paper.querySelector('[data-go=clue]');btn.dataset.go='replay';btn.textContent='再找一次'}
}
function find(i){const target=paper.querySelector('[data-go=find'+i+']');target.classList.add('found');saved.add('wall'+i);store();progress(i)}
function clue(){
 const i=hidden.findIndex((_,i)=>!paper.querySelector('[data-go=find'+i+']').classList.contains('found'));
 if(i===-1)return;
 $('#foundText').textContent=['看正中央，草坡上有一對黃色的翅膀。','老鷹左上方，有一點紅紅的。','看右邊水田上方，有一隻藍色的飛行高手。','左下角，芋頭上方有對綠色的長腿。'][i]
}
function bag(){
 popup('我的發現　'+treasures.filter(t=>saved.has(t[0])).length+' / '+treasures.length,'<div class="badgegrid">'+treasures.map(([id,n,go,i],j)=>'<button class="'+(saved.has(id)?'':'yet')+'" data-go="'+go+'">'+(i===-1?'<img src="b'+(j+1)+'.webp" alt="">':sprite(i))+'<span>'+(saved.has(id)?'✓ ':'')+n+'</span></button>').join('')+'</div><p>點圖案就能出發。掃描校樹的 QR Code，可以留下校樹足跡。</p><small>收藏留在這台裝置的瀏覽器裡。</small>')
}
function live(key){
 const hall=key==='front'||key==='word';
 const stage=view==='stage';
 if(key==='word')window.saveFind('word');
 popup(hall?'真善美愛與希望':stage?'從操場看司令台':'從操場看涼亭','<img class="schoolShot" src="'+(hall?'front':stage?'live19.2':'live5.2')+'.webp" alt="校園實景"><p>'+(hall?'穿堂上方的七個字，跟校園裡的一樣。仔細看，其中哪幾個是紅色的呢？':stage?'彩虹就在兩棟校舍中間，站上司令台，正前方就是樹下的木涼亭。':'從樹蔭下往操場看，越過紅藍跑道和排球場，就是司令台。')+'</p><div class="options"><button class="chip" data-go="'+(hall?'story':stage?'gazebo':'stage')+'">'+(hall?'走進繪本':stage?'看對面的涼亭':'看對面的司令台')+'</button><button class="chip" data-go="tour">看操場影片</button></div>')
}
function help(){
 popup('歡迎來中角國小！','<p>跟著奔浪和莉莎，沿著紅藍跑道，找一找蝴蝶留下的線索。</p><div class="note"><p>① 點一棟校舍或木涼亭，左右滑動看風景。</p><p>② 碰一碰飛過的蝴蝶，再把牠停過的葉子翻開。</p><p>③ 點綠葉看校樹照片。想借書就點小書本，找其他玩法就打開探險背包。</p></div><button class="smallbtn" data-go="stage">到司令台看看</button><p><small>校園插畫依中角國小實景繪製，建物比例、植物與飛蝶位置為示意。樹籍和照片取自<a href="https://edutreemap.moe.edu.tw/trees/" target="_blank" rel="noopener">教育部校園樹木資訊平臺</a>，蝴蝶與植物的關係可在生態圖鑑查閱。飛蝶為遊戲角色，不代表校內實地紀錄。</small></p>')
}
function toggleMusic(){
 if(music){audio.pause();music=false}else{music=true;audio.volume=.35;audio.play().catch(()=>{music=false;musicUI();toast('音樂暫時無法播放')})}musicUI()
}
function musicUI(){const b=$('#music');b.innerHTML=icon(music?'sound':'mute');b.setAttribute('aria-label',music?'暫停音樂':'播放音樂');b.setAttribute('aria-pressed',String(music))}
window.ZJopen=(k,...p)=>k==='life'?launch(ZJlife,...p):k==='study'?launch(ZJstudy,p[0]||'read'):act(k);
function act(k){
 if(k==='qrclose')return closePopup();
 if(k==='badges')return bag();
 if(k==='bag'||k==='toolbox')return backpack();
 if(/^pack[012]$/.test(k))return backpack(+k.slice(4));
 if(k==='auto'||/^(time|season|weather)\d$/.test(k)){
  auto=k==='auto';
  if(auto){syncClock();weather=0}else if(k.startsWith('time'))hour=+k.slice(4);
  else if(k.startsWith('weather'))weather=+k.slice(7);else now=+k.slice(6);
  recolor();calendar();$('#guides span').textContent=hour===3?'去水池看看星光！':'去看看'+seasons[now][2]+'！';return
 }
 if(k==='books'||k==='web'||k==='read'||k==='list')return launch(ZJstudy,({books:'books',web:'links',read:'read',list:'saved'})[k]);
 if(['history','pond','sidegate'].includes(k))return launch(ZJmemory,k==='sidegate'?'wall':k);
 if(['fly','draw'].includes(k))return launch(ZJflight,k);
 if(['camera','album'].includes(k))return launch(ZJcamera,k);
 if(['movie','youtube'].includes(k))return launch(ZJreader,k);
 if(k==='life')return launch(ZJlife);
 if(k.startsWith('chase'))return chase(+k.slice(5));
 if(k.startsWith('ride'))return launch(ZJflight,'fly',+k.slice(4)-1);
 if(k.startsWith('raise')){const i=+k.slice(5);return launch(ZJlife,i===1&&view==='trail'?'山黃麻':['水黃皮','紅楠','食茱萸','魚木'][i-1],birds[i-1])}

 if(k==='close')return closePopup();
 if(k==='exit')return closeLayer();
 if(k==='season')return calendar();
 if(k.startsWith('find'))return find(+k.slice(4));
 if(k==='clue')return clue();
 if(k==='replay'){hidden.forEach((_,i)=>saved.delete('wall'+i));store();return wall()}
 if(k==='wall')return wall();
 if(k==='help')return help();
 if(k==='music')return toggleMusic();
 if(k==='live'||k==='front'||k==='word')return live(k);
 if(k==='statue')return popup('樹林裡的白蝴蝶','<p>你找到藏在樹下的蝴蝶雕塑了！打開操場影片，從第一秒就能看到它。</p><button class="smallbtn" data-go="tour">看操場影片</button>');
 closePopup();
 if(Object.hasOwn(scenes,k)){if(layer.open)closeLayer();goTo(k);return}
 if(k==='hint'){helpOn=!helpOn;world.classList.toggle('hints',helpOn);let a=hintMap[view];hintIdx=(hintIdx+1)%a.length;$('#guides span').textContent=a[hintIdx];toast(helpOn?'小提示出現了！再點雙寶就能收起來。':'已收起提示');return}
 if(k==='left'||k==='right')return scrollToAt(vp.scrollLeft+(k==='left'?-1:1)*vp.clientWidth*.68);
 if(k==='mural'){if(view!=='stage')goTo('stage');scrollToAt(scene.offsetWidth*.90-vp.clientWidth/2);return wall()}
 if(k==='garden')return launch(ZJgarden);
 if(k==='trees')return window.locateTree();
 if(k==='field')return launch(ZJfield);
 if(k.startsWith('tree'))return window.showTree(+k.slice(4));
 if(k.startsWith('bug'))return launch(ZJfield,'butterfly',+k.slice(3));
 if(k==='story'||k==='tour')return launch(ZJreader,k==='tour'?'live':'story')
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)act(b.dataset.go);else if(e.target===sheet)closePopup()});
layer.oncancel=e=>{e.preventDefault();closeLayer()};
document.addEventListener('keydown',e=>{
 if(sheet.open||layer.open)return;
 if(e.key==='Escape'&&view!=='map')act('map');
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();act(e.key==='ArrowLeft'?'left':'right')}
});
draw('map');
const deep=new URLSearchParams(location.search).get('tree');
if(deep&&ZJtrees.all.some(t=>t.id===+deep)){window.showTree(+deep);window.saveFind('fieldtrip')}
window.addEventListener('load',()=>{for(const name of ['stage','gazebo','hall','trail']){const pic=new Image();pic.fetchPriority='low';pic.src=name+'.webp'}});
})();
