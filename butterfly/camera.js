/* 破蛹・中角蝶境。只在校園插畫裡取景，作品留在這台裝置。 */
(()=>{
'use strict';
const bugs=[['細帶環蛺蝶','水黃皮'],['青鳳蝶','紅楠'],['大白紋鳳蝶','食茱萸'],['橙端粉蝶','魚木']];
const places=[['stage','司令台'],['gazebo','木涼亭'],['trail','林蔭小徑']];
const key='zj.photos.v1',max=12,images=new Map();
const paths={
 camera:'M2 7h5l2-3h6l2 3h5v13H2zM12 10a3.5 3.5 0 1 0 .1 0',
 book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
 download:'M12 2v13m-6-5 6 6 6-6M3 16v5h18v-5',
 trash:'M3 6h18M9 5V3h6v2M6 7l1 14h10l1-14M10 9v9m4-9v9',
 zoom:'M11 3a8 8 0 1 0 .1 0M17 17l5 5M8 11h6M11 8v6',
 leaf:'M4 18C0 6 12 8 21 3Q21 21 7 19M3 22 15 10'
};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const btn=(k,t,img='',cls='')=>'<button type="button" data-zjc="'+k+'" class="'+cls+'">'+(img?svg(img):'')+t+'</button>';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function asset(src){
 if(images.has(src))return images.get(src);
 const pic=new Image();pic.src=src;images.set(src,pic);return pic
}
const ready=p=>p.complete&&p.naturalWidth>0;
let photos=[],place=0,zoom=1,cleanup,touched=false;
function load(){
 if(touched)return;
 try{
  const list=JSON.parse(localStorage.getItem(key));
  if(Array.isArray(list))photos=list.filter(p=>p&&Number.isInteger(p.bug)&&bugs[p.bug]&&Number.isInteger(p.loc)&&places[p.loc]&&typeof p.note==='string'&&typeof p.date==='string'&&/^[0-9/.-]+$/.test(p.date)&&typeof p.src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(p.src)).slice(0,max)
 }catch{}
}
function save(){
 touched=true;
 try{localStorage.setItem(key,JSON.stringify(photos));return true}catch{return false}
}
function destroy(){if(cleanup){cleanup();cleanup=null}}
function mount(container,mode='camera'){
 destroy();load();
 const root=document.createElement('section');root.className='zjc';root.setAttribute('aria-label','中角生態攝影');
 container.appendChild(root);
 const q=s=>root.querySelector(s);
 let clear=()=>{},click=()=>{},open=true;
 function reset(){clear();clear=()=>{};click=()=>{};root.replaceChildren();root.scrollTop=0}
 root.onclick=e=>{
  const b=e.target.closest('[data-zjc]');if(!b||b.disabled)return;
  const k=b.dataset.zjc;
  if(k==='shoot')camera();
  else if(k==='album')album();
  else click(k,b)
 };
 cleanup=()=>{open=false;reset();root.remove()};
 function camera(){
  reset();
  root.innerHTML='<div class="zjc-live"><canvas tabindex="0" aria-label="模擬取景窗。點一下或按方向鍵移動白框，按空白鍵拍照。"></canvas><div class="zjc-status"><div class="zjc-mode">'+svg('camera')+'生態小相機</div>'+btn('album','相簿 '+photos.length,'book')+'</div><div class="zjc-location">'+places.map(([,n],i)=>'<button data-zjc="loc'+i+'" aria-pressed="'+(i===place)+'">'+n+'</button>').join('')+'</div><div class="zjc-control"><div class="zjc-text" role="status">點一下蝴蝶，把牠移進白框，再按快門。</div><div class="zjc-base"><div class="zjc-zoom">'+svg('zoom')+'<input type="range" min="1" max="2.5" step=".1" value="'+zoom+'" aria-label="鏡頭放大倍率"><output>'+zoom.toFixed(1)+'×</output></div><button class="zjc-shutter" data-zjc="catch" aria-label="按快門拍照">'+svg('camera')+'</button></div></div></div>';
  const canvas=q('canvas'),c=canvas.getContext('2d',{alpha:false}),air=q('.zjc-live'),msg=q('.zjc-text'),output=q('output'),range=q('input');
  const wings=bugs.map((_,i)=>asset('b'+(i+1)+'.webp')),backs=places.map(([n])=>asset(n+'.webp'));
  let px=.5,py=.52,drag=null,t=0,raf=0,last=0,w=0,h=0,dpr=1,actual=null,frozen=0,showUntil=0;
  let top=112,bottom=117;
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize(){
    w=Math.max(1,air.clientWidth);h=Math.max(1,air.clientHeight);
    top=q('.zjc-location').offsetTop+q('.zjc-location').offsetHeight+6;
    bottom=h-q('.zjc-control').offsetTop+6;
    dpr=clamp(1900/Math.max(w,h),1,2.35);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);actual=null;
    c.setTransform(dpr,0,0,dpr,0,0);
  }
  const measure=new ResizeObserver(resize);measure.observe(air);measure.observe(q('.zjc-control'));resize();
  function say(txt,ms=2200){msg.textContent=txt;showUntil=performance.now()+ms}
  function draw(){
    const photo=backs[place],u=Math.max(80,h-top-bottom);
    const fw=Math.max(68,Math.min(w*.63,u*.83,410)),fh=fw*.75;
    const cx=clamp(px*w,fw*.5+5,w-fw*.5-5),cy=clamp(py*h,top+fh*.5,Math.max(top+fh*.5,h-bottom-fh*.5));
    const l=cx-fw/2,r=cy-fh/2;
    c.fillStyle='#d9ebdf';c.fillRect(0,0,w,h);
    if(ready(photo)){
     const f=Math.max(w/photo.naturalWidth,h/photo.naturalHeight),bw=f*photo.naturalWidth,bh=f*photo.naturalHeight;
     c.drawImage(photo,(w-bw)*[.5,.59,.36][place],(h-bh)*.5,bw,bh)
    }
    const flyers=[];
    for(let i=0;i<wings.length;i++){
      const im=wings[i];if(!ready(im))continue;
      const phase=t*(.37+.05*i)+i*1.57+place*2.94;
      const x=w*(.5+.34*Math.sin(phase)+.045*Math.sin(t*1.71+i*.84));
      const y=top+u*(.5+.27*Math.sin(phase*1.71+i*2)+.08*Math.cos(t*2+i*3.13));
      const span=clamp(Math.min(w*.15,u*.23),42,111);
      c.save();c.translate(x,y);c.rotate(.49*Math.cos(phase)+.2*Math.sin(t*2+i));
      c.scale(.80+.2*Math.cos(5*t+i),1);
      c.shadowColor='#142c32a0';c.shadowBlur=5*dpr;c.shadowOffsetY=4*dpr;
      c.drawImage(im,-span*.5,-span*.4,span,span*(im.naturalHeight/im.naturalWidth));
      c.restore();flyers.push({x,y,i,span})
    }
    const bounds={x:cx-fw*.5/zoom,y:cy-fh*.5/zoom,w:fw/zoom,h:fh/zoom};
    const caught=flyers.filter(f=>Math.abs(f.x-cx)<bounds.w*.495&&Math.abs(f.y-cy)<bounds.h*.495).sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy));
    const best=caught[0];
    if(zoom>1)c.drawImage(canvas,bounds.x*dpr,bounds.y*dpr,bounds.w*dpr,bounds.h*dpr,l,r,fw,fh);
    actual={bug:best?.i,x:l+4,y:r+4,w:fw-8,h:fh-8};
    c.beginPath();c.rect(0,0,w,h);c.rect(l,r,fw,fh);c.fillStyle='#0b362e46';c.fill('evenodd');
    c.lineWidth=1.4;c.strokeStyle='#ffffffce';c.strokeRect(l,r,fw,fh);
    c.strokeStyle=best?'#ffe37e':'#fff';c.lineWidth=5;c.lineCap='round';c.lineJoin='round';
    for(const a of [-1,1])for(const b of [-1,1]){
      const x=cx+a*fw/2,y=cy+b*fh/2,d=Math.min(fh*.18,25);
      c.beginPath();c.moveTo(x-a*d,y);c.lineTo(x,y);c.lineTo(x,y-b*d);c.stroke()
    }
    if(performance.now()>showUntil){
      const txt=best?'對焦成功！按快門留下這一刻。':'移動白框對準蝴蝶，按下快門。';
      if(msg.textContent!==txt)msg.textContent=txt
    }
    q('.zjc-shutter').classList.toggle('zjc-in',!!best);
  }
  function loop(now){
   if(!last||now-last>32){
     if(motion&&now>=frozen&&drag==null)t+=Math.min((now-last)/1000,.062);
     draw();last=now
   }
   raf=requestAnimationFrame(loop)
  }
  function shoot(){
    if(photos.length>=max){say('相簿滿了。先下載紀念冊，再到相簿整理照片。',4200);return}
    if(!actual||actual.bug==null){say('牠飛走了！點一下蝴蝶讓牠停一會兒。');return}
    const frame=actual,copy=document.createElement('canvas');copy.width=720;copy.height=540;
    copy.getContext('2d').drawImage(canvas,frame.x*dpr,frame.y*dpr,frame.w*dpr,frame.h*dpr,0,0,720,540);
    const snap={bug:frame.bug,src:copy.toDataURL('image/jpeg',.79),note:'',date:new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),loc:place};
    photos.unshift(snap);const ok=save();window.saveFind?.('photo');album(0,true,!ok)
  }
  function point(e){
    const rect=canvas.getBoundingClientRect();px=clamp((e.clientX-rect.left)/w,0,1);py=clamp((e.clientY-rect.top)/h,0,1);
    frozen=performance.now()+3300;draw()
  }
  canvas.onpointerdown=e=>{if(e.button!==0)return;drag=e.pointerId;canvas.setPointerCapture(drag);point(e);canvas.focus({preventScroll:true})};
  canvas.onpointermove=e=>{if(drag===e.pointerId)point(e)};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===drag)drag=null};
  function keys(e){
    if(e.target.tagName==='BUTTON'||e.target.tagName==='INPUT')return;
    const d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(d){
      e.preventDefault();e.stopPropagation();if(actual){px=(actual.x+actual.w/2)/w;py=(actual.y+actual.h/2)/h}
      px+=d[0]*.043;py+=d[1]*.045;frozen=performance.now()+3300;draw()
    }else if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();shoot()}
  }
  canvas.addEventListener('keydown',keys);
  range.oninput=()=>{zoom=+range.value;output.textContent=zoom.toFixed(1)+'×';frozen=performance.now()+3300;draw()};
  click=k=>{
   if(k==='catch')shoot();
   else if(k.startsWith('loc')){
    place=+k.slice(3);px=.5;py=.52;actual=null;
    root.querySelectorAll('[data-zjc^="loc"]').forEach((b,i)=>b.setAttribute('aria-pressed',i===place));canvas.focus({preventScroll:true});draw()
   }
  };
  clear=()=>{measure.disconnect();cancelAnimationFrame(raf);canvas.removeEventListener('keydown',keys)};
  canvas.focus({preventScroll:true});if(photos.length>=max)say('相簿滿了。先下載紀念冊，再到相簿整理照片。',4200);
  raf=requestAnimationFrame(loop)
 }

 function album(index=-1,newShot=false,unsaved=false){
   reset();
   const chosen=photos[index],count=photos.length;
   const warn=unsaved?'瀏覽器空間不足，請先下載紀念冊。':'模擬攝影作品只保存在這台裝置的瀏覽器裡。';
   const nav='<div class="zjc-row">'+btn('shoot',newShot?'再拍一張':'去拍照','camera','zjc-main')+(count?btn('export','下載紀念冊','download'):'')+'</div>';
   let html='<div class="zjc-book"><div class="zjc-wrap"><div class="zjc-head"><div><small>中角國小　·　生態攝影</small><h2>'+(newShot?'拍到了！':'我的觀察日記')+' <small>'+count+' / '+max+'</small></h2></div>'+nav+'</div><div class="zjc-caption" role="status">'+warn+'</div>';
   if(chosen){
     html+='<div class="zjc-detail"><div class="zjc-picture"><img src="'+chosen.src+'" alt="'+bugs[chosen.bug][0]+'的取景作品"></div><div class="zjc-log"><small>'+chosen.date+'　·　'+places[chosen.loc][1]+'</small><h3>'+bugs[chosen.bug][0]+'</h3><label>今天的小發現<textarea rows="3" maxlength="48" aria-label="今天的小發現" placeholder="我發現牠的翅膀……"></textarea></label><small class="zjc-save">寫完就會自動儲存</small><div class="zjc-row">'+btn('life','跟著牠長大','leaf','zjc-main')+btn('album','看相簿','book')+'</div><div class="zjc-remove">'+btn('discard','移除照片','trash')+'</div></div></div>';
   }else if(count){
     html+='<div class="zjc-prints">'+photos.map((p,i)=>'<button data-zjc="pic'+i+'"><img src="'+p.src+'" alt=""><strong>'+bugs[p.bug][0]+'</strong><small>'+places[p.loc][1]+'　·　'+p.date+'</small><em></em></button>').join('')+'</div>';
   }else{
     html+='<div class="zjc-empty"><img src="b2.webp" alt=""><h3>第一頁，留給你遇見的蝴蝶</h3><p>點一下校園裡飛過的蝴蝶，等取景框變金色，按下快門。</p>'+btn('shoot','帶上小相機','camera','zjc-main')+'</div>';
   }
   root.innerHTML=html+'</div></div>';
   if(chosen){
    const field=q('textarea');field.value=chosen.note;
    field.oninput=()=>{chosen.note=field.value.slice(0,48);q('.zjc-save').textContent=save()?'已儲存筆記':'空間不足，請下載紀念冊。'}
   }else root.querySelectorAll('.zjc-prints em').forEach((el,i)=>el.textContent=photos[i].note||'點照片，寫下小發現');
   const active=q('.zjc-wrap'),hint=q('.zjc-caption');
   click=async(k,b)=>{
    if(k.startsWith('pic'))album(+k.slice(3));
    if(k==='life'&&chosen)window.ZJopen?.('life',bugs[chosen.bug][1],bugs[chosen.bug][0]);
    if(k==='discard')q('.zjc-remove').innerHTML='<span>移除這張照片和筆記？</span>'+btn('cancel','保留')+btn('delete','移除');
    if(k==='cancel')q('.zjc-remove').innerHTML=btn('discard','移除照片','trash');
    if(k==='delete'){photos.splice(index,1);const ok=save();album(-1,false,!ok)}
    if(k==='export'){
      b.disabled=true;hint.textContent='正在把照片裝訂成冊……';
      try{
        const file=await makeBook(photos.map(p=>({...p})));
        if(!open||!active.isConnected)return;
        const link=document.createElement('a');link.href=URL.createObjectURL(file);link.download='破蛹・中角蝶境_我的觀察日記.png';
        root.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),20000);
        hint.textContent='已準備好 '+count+' 張照片和筆記的紀念冊。'
      }catch{hint.textContent='下載沒有完成。請再試一次。'}
      b.disabled=false
    }
   }
 }
 if(mode==='album')album();else camera()
}
async function makeBook(pics){
 const canvas=document.createElement('canvas'),cols=pics.length===1?1:2;
 canvas.width=cols*740+60;canvas.height=224+Math.ceil(pics.length/cols)*780;
 const c=canvas.getContext('2d'),set=(size,w=700)=>c.font=w+' '+size+'px "PingFang TC","Microsoft JhengHei",sans-serif';
 c.fillStyle='#e6edd9';c.fillRect(0,0,canvas.width,canvas.height);
 c.textAlign='center';c.fillStyle='#174e41';set(47,900);c.fillText('我的蝴蝶觀察日記',canvas.width/2,82);set(25);c.fillText('中角國小　·　破蛹・中角蝶境　·　模擬攝影',canvas.width/2,135);
 c.textAlign='left';
 for(let i=0;i<pics.length;i++){
  const p=pics[i],x=50+740*(i%cols),y=184+780*Math.floor(i/cols);
  const img=new Image();img.src=p.src;await img.decode();
  c.fillStyle='#fffcf3';c.fillRect(x,y,700,744);c.drawImage(img,x+22,y+22,656,492);
  c.fillStyle='#1c533c';set(35,850);c.fillText(bugs[p.bug][0],x+28,y+569);
  c.fillStyle='#5b715e';set(24,550);c.textAlign='right';c.fillText(p.date+'　'+places[p.loc][1],x+668,y+567);c.textAlign='left';
  c.strokeStyle='#dfdfbc';c.lineWidth=2;c.beginPath();c.moveTo(x+26,y+590);c.lineTo(x+674,y+590);c.stroke();
  set(26,500);c.fillStyle='#214137';
  let row='',line=0;
  for(const ch of p.note.replace(/[\r\n]+/g,' ')){
   if(c.measureText(row+ch).width>638){c.fillText(row,x+30,y+632+line*38);line++;row=''}
   row+=ch
  }
  if(line<=2)c.fillText(row,x+30,y+632+line*38,638)
 }
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(),'image/png'))
}
window.ZJcamera={mount,destroy};
})();
