(()=>{
'use strict';
const {plants,bugs,extra} = {
 "plants": [
  {
   "n": "水黃皮",
   "b": 1,
   "p": 1
  },
  {
   "n": "紅楠",
   "b": 2,
   "p": 2
  },
  {
   "n": "食茱萸",
   "b": 3,
   "p": 3
  },
  {
   "n": "山黃麻",
   "b": 1,
   "p": 4
  },
  {
   "n": "魚木",
   "b": 4,
   "p": 5
  }
 ],
 "bugs": [
  null,
  {
   "n": "細帶環蛺蝶",
   "look": "黑褐色的翅膀上，能看見一道道白色細帶。",
   "hint": "黑褐色翅膀上有白色細帶",
   "egg": "綠色的圓卵",
   "where": "葉尖",
   "detail": "放大看看，卵表面還有許多細細的小刺。",
   "host": "水黃皮和山黃麻",
   "id": 74
  },
  {
   "n": "青鳳蝶",
   "look": "黑色翅膀上有一道亮眼的藍綠色帶，後翅沒有長尾巴。牠也叫青帶鳳蝶。",
   "hint": "黑翅上有亮藍綠色的帶子",
   "egg": "淡黃色的圓卵",
   "where": "嫩葉和新芽",
   "detail": "卵像一顆淡黃色的小珠子，常單獨出現在嫩葉或新芽上。",
   "host": "紅楠",
   "id": 23
  },
  {
   "n": "大白紋鳳蝶",
   "look": "黑翅上有大塊白斑，後翅還拖著小尾巴。",
   "hint": "黑色後翅有大塊白斑和小尾巴",
   "egg": "乳白色的圓卵",
   "where": "幼葉或新芽",
   "detail": "一顆乳白色的小圓卵，可能藏在剛長出的葉片上。",
   "host": "食茱萸",
   "id": 127
  },
  {
   "n": "橙端粉蝶",
   "look": "看看這隻雄蝶，白色的前翅末端有橙色斑塊，邊上鑲了一圈黑色。",
   "hint": "白色前翅的尖端有橙色斑塊",
   "egg": "黃白色的長卵",
   "where": "葉面",
   "detail": "這顆卵直立在葉子上，表面還有一條條縱向的細稜。",
   "host": "魚木",
   "id": 35
  }
 ],
 "extra": {
  "榕樹": {
   "bug": "圓翅紫斑蝶",
   "source": "https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/e8ebf7d1-3ddc-11eb-90c7-2760f1289ae7/",
   "tip": "幼蟲會吃榕樹的葉子。遇到成蝶時，看看翅膀正反兩面是不是都有橢圓形白斑。"
  },
  "小葉桑": {
   "bug": "絹蛺蝶",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?id=185&theme=butterfly_illustration",
   "tip": "幼蟲吃小葉桑，還會把葉子反捲成巢。牠多住在山區，海邊校園未必看得到。"
  },
  "山櫻花": {
   "bug": "靛色琉灰蝶",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?id=53&theme=butterfly_illustration",
   "tip": "山櫻花能餵飽幼蟲。看看花苞或嫩葉上，有沒有扁扁的淡藍白色小卵。"
  },
  "雀榕": {
   "bug": "網絲蛺蝶",
   "source": "https://www.nnp.gov.tw/ch/specialreport/nature-observation-information-taichung/388",
   "tip": "幼蟲從雀榕葉尖開吃，留下細細的葉脈。仔細看，葉脈上有沒有綠色小蟲？"
  },
  "桃樹": {
   "bug": "靛色琉灰蝶",
   "source": "https://biodiv.gov.taipei/page/additional/show.aspx?num=466&page=74",
   "tip": "桃樹和山櫻花都是幼蟲的食物。這種蝶也叫臺灣琉璃小灰蝶，成蝶有時會聚在一起吸水。"
  },
  "山黃梔": {
   "bug": "綠灰蝶",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?id=204&theme=butterfly_illustration",
   "tip": "幼蟲吃山黃梔的花苞和果實。找一找，花苞上有沒有像半顆小白球的卵？"
  },
  "錫蘭饅頭果": {
   "bug": "玄珠帶蛺蝶",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?id=76&theme=butterfly_illustration",
   "tip": "幼蟲吃錫蘭饅頭果的葉子，常在葉下變成像枯葉的蛹。這種蝶在北部較少見。"
  },
  "黃椰子": {
   "bug": "藍紋鋸眼蝶",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?id=100&theme=butterfly_illustration",
   "tip": "幼蟲吃黃椰子的葉子。從下往上看，找找看葉子底下有沒有倒掛著的蛹。"
  }
 }
};
const icon='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18C0 4 12 7 20 3Q21 21 7 19M3 22 15 10"/></svg>';
const link=(url,copy)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+copy+'</a>';
const tab=(key,label,cls='')=>'<button type="button" data-zf="'+key+'" class="'+cls+'">'+label+'</button>';
const plant=n=>plants.find(p=>p.n===n);
const pic=(i,cls='')=>'<img src="b'+i+'.webp" alt="'+bugs[i].n+'示意圖" draggable="false" class="'+cls+'">';
const cards=()=>bugs.slice(1).map((b,i)=>tab('butterfly'+(i+1),pic(i+1)+'<strong>'+b.n+'</strong>','zf-bcard')).join('');
let dispose;
function destroy(){dispose?.();dispose=null}
function mount(container,mode='all',id=0){
 destroy();
 const el=document.createElement('div');el.className='zf-field';el.setAttribute('aria-label','植物與蝴蝶圖鑑');
 container.append(el);
 const all=window.ZJtrees.all,group=n=>all.filter(a=>a.n===n),first=n=>group(n)[0];
 const byId=i=>all.find(t=>t.id===+i);
 const names=[...new Set(all.map(t=>t.n))].sort((a,b)=>group(b).length-group(a).length);
 const q=s=>el.querySelector(s);
 let page='all',current=0,photo=0,tree=null,fromTree=null,find='',previous=[],scroll=0;
 const label=n=>n==='茄冬'?'茄冬（茄苳）':n;
 const titlebar=()=>`<div class="zf-top">${previous.length?tab('back','上一頁','zf-back'):''}${page!=='all'?tab('all','圖鑑目錄','zf-light'):'<h1>自然圖鑑</h1>'}</div>`;
 const head=()=>`<div class="zf-notebook">${titlebar()}`;
 function catalogue(){
  el.innerHTML=head()+`
   <div class="zf-intro"><h2>跟著蝴蝶找食草</h2><small>蝶種與寄主依圖鑑配對，校內出現情形還要實地觀察。</small></div>
   <div class="zf-grid">${cards()}</div>
   <div class="xxMore">${tab('lifeAll','看全部 17 組食草和蝴蝶','zf-light')}${tab('web','逛生態網站','zf-light')}</div>
   <div class="zf-sub"><h2>校園樹木</h2><small>31 種・140 棵</small><input type="search" aria-label="找樹名或樹號" placeholder="找樹名或樹號" maxlength="45" autocomplete="off"></div>
   <div class="zf-index"></div></div>`;
  const input=q('input');input.value=find;input.oninput=()=>{find=input.value;updateList()};updateList()
 }
 function updateList(){
  const str=find.trim().replaceAll('茄苳','茄冬'),digits=str.replace(/[^0-9]/g,'');
  const rows=digits?all.filter(t=>t.tag.replace('-','').includes(digits)):names.map(n=>first(n)).filter(t=>t.aliases.includes(str));
  q('.zf-index').innerHTML=rows.map(t=>{
   const p=plant(t.n);
   return tab('tree'+t.id,(p?'<img src="p'+p.p+'.webp" alt="">':icon)+'<span>'+label(t.n)+'</span><small>'+(digits?t.id:group(t.n).length+' 棵')+'</small>','zf-indexrow')
  }).join('')||'<p>找不到這棵樹，換個名字或樹號試試。</p>'
 }
 function treePage(){
  const t=tree=byId(current)||all[0],p=plant(t.n),s=group(t.n),related=extra[t.n],idx=s.indexOf(t),aliases=t.aliases.split('／').slice(1);
  const other=related?`<aside><b>${related.bug}的食草</b><p>${related.tip}</p>${link(related.source,'查閱這種蝴蝶的資料')}</aside>`:'';
  el.innerHTML=head()+`<div class="zf-spread">
   <div class="zf-side"><div class="zf-photo"></div>
   <div class="zf-caption"><small>${t.tag}</small>${t.pics.length>1?tab('photo','切換照片','zf-light'):''}
   ${typeof window.locateTree==='function'?tab('map','校樹定位','zf-light'):''}</div>
   ${s.length>1?`<div class="zf-switch">${tab('prev','上一棵','zf-light')} <small>同種 ${idx+1} / ${s.length}</small> ${tab('next','下一棵','zf-light')}</div>`:''}
   </div>
   <div class="zf-copy"><h1>${label(t.n)}</h1>${aliases.length?'<small>也叫'+aliases.join('、')+'</small>':''}
   <p>${t.intro}</p>
   <div class="xxMore">${window.LifeData.filter(r=>r.plant===t.n).map(r=>tab('life'+r.id,'陪'+r.bug+'長大','zf-light xxLife')).join('')}${tab('qr','這棵樹的 QR Code','zf-light')}</div>
   ${p?tab('butterfly'+p.b,pic(p.b)+'<span>翻葉找卵<b>'+bugs[p.b].n+'</b></span>','zf-visit'):other}
   <div class="zf-watch"><b>${icon} 到樹旁看一看</b><p>${t.watch}</p></div>
   ${p||related?'<small>這是寄主關係的線索，校內還需要現場觀察。</small>':''}
   <div class="zf-sources">${link(t.src,'教育部原始樹籍')}${link(t.source,'植物資料')}${link(t.pics[photo],'原始照片')}</div>
   </div></div></div>`;
  showPhoto()
 }
 function showPhoto(){
  const t=tree,box=q('.zf-photo'),p=plant(t.n),i=photo;
  const img=new Image();img.referrerPolicy='no-referrer';img.alt='教育部校樹紀錄 '+t.n+' '+t.tag;
  box.innerHTML=(p?'<img src="p'+p.p+'.webp" alt="'+t.n+'示意圖">':'<div class="zf-leafframe">'+icon+'</div>')+
    '<div class="zf-message" role="status">'+(p?'植物插圖 · ':'')+'正在載入校樹照片</div>';
  img.onload=()=>{
   if(!box.isConnected||i!==photo)return;
   box.replaceChildren(img);
   box.insertAdjacentHTML('beforeend',tab('zoom','放大觀察','zf-zoom')+'<div class="zf-message">教育部校樹實拍　'+(i+1)+' / '+t.pics.length+'</div>')
  };
  img.onerror=()=>{
   if(!box.isConnected||i!==photo)return;
   box.querySelector('.zf-message').innerHTML=(p?'植物插圖<br>':'')+'實拍未載入，'+link(t.src,'看原始樹籍')
  };
  img.src=t.pics[i]
 }
 function butterfly(){
  const i=current,b=bugs[i],hosts=plants.filter(p=>p.b===i),p=hosts.find(v=>v.n===fromTree?.n)||hosts[0],base='https://kmweb.moa.gov.tw/theme_data.php?id='+b.id+'&amp;theme=butterfly_illustration';
  el.innerHTML=head()+`
   <div class="zf-spread">
    <div class="zf-side">
    ${tab('wing',pic(i)+'<span>放大看翅紋</span>','zf-hero zf-tint'+i)}
    <div class="zf-switch">${tab('butterfly'+(i===1?4:i-1),'上一隻','zf-light')}<small>成蝶示意圖</small>${tab('butterfly'+(i===4?1:i+1),'下一隻','zf-light')}</div>
    </div>
    <div class="zf-copy"><h1>${b.n}</h1><p>${b.look}</p>
    <h2>幼蟲的食草</h2>
    <div class="zf-hosts">${hosts.map(v=>tab('tree'+(v.n===fromTree?.n?fromTree.id:first(v.n).id),'<img src="p'+v.p+'.webp" alt="">'+v.n,'zf-host')).join('')}</div>
    <div class="zf-reveal">
     ${tab('egg','<img src="p'+p.p+'.webp" alt="'+p.n+'葉片插圖"><span>翻葉找卵</span>','zf-flip')}
     <div class="zf-note" aria-live="polite"><b>${p.n}的${b.where}</b><p>輕點葉片，看看藏在這裡的小生命。</p></div>
    </div>
    <small>${i===4?'校內魚木的種類尚待辨認。':''}生態示意圖，校內出現情形待實地觀察。</small>
    <div class="zf-sources">${link(base,'農業部蝴蝶圖鑑與實拍照片')}</div>
    </div></div></div>`
 }
 function navigate(next,n=0,remember=true,offset=0){
  if(next==='butterfly'&&!bugs[n])n=1;
  if(remember&&el.firstElementChild)previous.push([page,current,el.scrollTop,fromTree,photo]);
  if(next==='butterfly'&&page==='tree')fromTree=tree;
  if(next==='all'){previous=[];fromTree=null}
  page=next;current=+n;photo=0;
  if(page==='tree')treePage();else if(page==='butterfly')butterfly();else catalogue();
  el.scrollTop=offset
 }
 el.onclick=e=>{
  const c=e.target.closest('[data-zf]');if(!c)return;const key=c.dataset.zf;
  if(key==='back'){
   const [a,i,y,f,num]=previous.pop();fromTree=f;navigate(a,i,false,y);
   if(a==='tree'&&num){photo=num;treePage();el.scrollTop=y}return
  }
  if(key==='web')return window.ZJopen('web');
  if(key==='qr')return window.treeQR(tree);
  if(key==='lifeAll')return window.ZJopen('life');
  if(key.startsWith('life')){const r=window.LifeData.find(d=>d.id===+key.slice(4));return window.ZJopen('life',r.plant,r.bug)}
  if(key==='all')return navigate('all');
  if(key.startsWith('tree'))return navigate('tree',+key.slice(4));
  if(key.startsWith('butterfly'))return navigate('butterfly',+key.slice(9),page!=='butterfly');
  if(key==='photo'){photo=(photo+1)%tree.pics.length;const offset=el.scrollTop;treePage();el.scrollTop=offset;return}
  if(key==='map'){window.locateTree?.(tree.id);return}
  if(key==='zoom'){const on=q('.zf-photo').classList.toggle('zf-zoomed');c.textContent=on?'看全景':'放大觀察';return}
  if(key==='wing'){const on=c.classList.toggle('zf-zoomed');c.querySelector('span').textContent=on?'看整隻蝴蝶':'放大看翅紋';return}
  if(key==='prev'||key==='next'){
    const s=group(tree.n),idx=s.indexOf(tree);return navigate('tree',s[(idx+s.length+(key==='prev'?-1:1))%s.length].id,false)
  }
  if(key==='egg'){
   const b=bugs[current],i=current-1,side=c.classList.toggle('zf-open');
   if(!side){butterfly();return}
   c.innerHTML='<div class="zf-egg" role="img" aria-label="'+b.egg+'放大示意" style="background-position:'+(i%2?100:0)+'% '+(i>=2?100:0)+'%"></div><span>翻回葉面</span>';
   q('.zf-note').innerHTML='<b>'+b.egg+'</b><p>'+b.detail+'</p>';window.saveFind?.('egg'+current)
  }
 };
 dispose=()=>{el.remove()};navigate(mode,+id,false)
}
window.ZJfield={mount,destroy};
})();
