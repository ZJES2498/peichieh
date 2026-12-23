/* 破蛹・中角蝶境，飛行與雙翼創作 */
(()=>{
'use strict';
const shapes={
 undo:'M9 4 3 10l6 6M4 10h10a6 6 0 0 1 0 12', redo:'m15 4 6 6-6 6M20 10H10a6 6 0 0 0 0 12',
 brush:'M9 15Q7 12 3 15C2 18 4 19 1 21Q9 23 10 16M8 13 19 2q1-1 3 1L11 16',
 bucket:'M9 3 21 14H6L2 10l9-8M6 14l6 6 7-6M21 18q-3 4 0 4t0-4M7 1l8 8',
 download:'M12 2v13m-6-5 6 6 6-6M3 16v5h18v-5',
 pause:'M7 4v16M17 4v16',play:'M6 4 20 12 6 20Z', reset:'M3 4v7h7M4 10a9 9 0 1 1 1 7',
 flower:'M9 7a3 3 0 1 1 6 0c9-5 10 6 3 6 7 6-3 11-6 4-3 7-13 2-6-4-7 0-6-11 3-6ZM10 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 gust:'M3 12h15a3 3 0 1 0-3-3M3 7h5a2 2 0 1 0-2-2M3 17h12a2 2 0 0 1 0 4',
 drop:'M12 2Q0 17 9 21a7 7 0 0 0 9-6Q18 11 12 2ZM9 15q0 2 2 3',
 check:'M4 12l5 6L21 5', star:'M12 1l3.4 7L23 9l-5.5 5 1.3 8-6.8-4-6.8 4 1.3-8L1 9l7.6-1z',
 hill:'M1 19 9 5l5 8 3-5 6 11zM7 9l2 2 2-2', wave:'M2 9q2 3 5 0t5 0 5 0 5 0M2 15q2 3 5 0t5 0 5 0 5 0',
 leaf:'M4 18C0 6 12 8 21 3Q21 21 7 19M3 22 15 10'
};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[n]+'"/></svg>';
const button=(a,t,c='',n='')=>'<button type="button" data-zjf="'+a+'" class="zjf-btn '+c+'">'+(n?icon(n):'')+t+'</button>';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const records=[
 ['細帶環蛺蝶','水黃皮',1],['青鳳蝶','紅楠',2],['大白紋鳳蝶','食茱萸',3],['橙端粉蝶','魚木',5],['我的彩蝶','花園','']
];
function myWing(){try{const data=localStorage.getItem('zj.mywing');return data&&data.startsWith('data:image/png;base64,')?data:''}catch{return ''}}
let dispose;
function destroy(){if(dispose){dispose();dispose=null}}
function mount(container,mode,selected){
 destroy();
 const root=document.createElement('section');
 root.className='zjf';
 const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 container.appendChild(root);
 let cleanup=()=>{},handler=()=>{},source='',species=0;
 const reset=()=>{cleanup();cleanup=()=>{};handler=()=>{};root.replaceChildren();root.scrollTop=0;root.classList.remove('zjf-locked')};
 root.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-zjf]');if(!b||b.disabled)return;
  const key=b.dataset.zjf;
  if(key==='draw')workshop();
  else if(key==='choose')choose();
  else if(key.startsWith('go-')){species=+key.slice(3);source=species===4?myWing():'b'+(species+1)+'.webp';if(source)fly();else workshop()}
  else handler(key,b);
 });
 dispose=()=>{cleanup();root.remove()};
 function choose(){
  reset();root.setAttribute('aria-label','選一隻蝴蝶');
  const mine=myWing();
  root.innerHTML='<div class="zjf-front"><div class="zjf-start"><div class="zjf-kicker">中角國小　·　飛行遊戲</div><h2>今天，想當哪一隻蝴蝶？</h2><p>選好翅膀就出發，飛過操場採蜜，再到涼亭躲風。</p><div class="zjf-line">'+records.map(([n,h],i)=>i===4&&!mine?'':'<button data-zjf="go-'+i+'"><img src="'+(i===4?mine:'b'+(i+1)+'.webp')+'" alt=""><strong>'+n+'</strong><small>'+(i===4?'想像物種':'找'+h)+'</small></button>').join('')+'</div>'+button('draw',mine?'再畫一雙翅膀':'自己畫翅膀','zjf-alt','brush')+'</div></div>'
 }
 // A game frame is a clear play area between the instruments and the ground.
 function fly(){
  reset();
  const [name,host,pic]=records[species];
  root.setAttribute('aria-label',name+'的校園飛行');
  root.innerHTML='<div class="zjf-game"><div class="zjf-bg"></div><div class="zjf-wind"></div><div class="zjf-hud"><div class="zjf-name"></div><div class="zjf-energy">'+icon('drop')+'<span>體力</span><div role="meter" aria-label="體力" aria-valuemin="0" aria-valuemax="100"><i></i></div></div><button data-zjf="pause" aria-label="暫停">'+icon('pause')+'</button></div><div class="zjf-task" role="status"></div><div class="zjf-air" role="group" tabindex="0" aria-label="點一下、拖曳或用方向鍵飛行。碰到目標就會停下來。"><div class="zjf-goals"></div><div class="zjf-aim"></div><div class="zjf-bug"><img src="'+source+'" alt="'+name+'"></div></div><div class="zjf-tip"></div><div class="zjf-card" hidden><div></div></div></div>';
  const air=q('.zjf-air'),bg=q('.zjf-bg'),goals=q('.zjf-goals'),bug=q('.zjf-bug'),aim=q('.zjf-aim'),meter=q('.zjf-energy i'),tip=q('.zjf-tip'),task=q('.zjf-task'),card=q('.zjf-card'),body=q('.zjf-card>div'),pause=q('[data-zjf="pause"]'),wind=q('.zjf-wind');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scenes=['stage','gazebo','trail','garden'];
  const chapters=['司令台前','木涼亭','林蔭小徑','蝴蝶花園'];
  const heading=['把三朵花的蜜收集起來','飛到木涼亭的屋簷下','停在'+host+'上','飛到奔浪和莉莎身邊'];
  const blossoms=['#df685b','#e59522','#bc6f9b'];
  let t=0,x=.13,y=.53,dx=x,dy=y,pointer=null,energy=67,stage=0,collected=0,raf=0,last=0,state='run',targets=[],keys=new Set(),auto=false,ttl=0,tired=false,spent=0;
  const cleanMotion=()=>{keys.clear();pointer=null;auto=false;aim.hidden=true;dx=x;dy=y};
  const weather=Array.from({length:15},(_,i)=>'<i style="top:'+((i*47)%92)+'%;animation-duration:'+(1.4+i%5*.45)+'s;animation-delay:-'+(i*1.03)+'s">'+(i%3===0?icon('leaf'):'')+'</i>').join('');
  function flower(i){
   return '<svg viewBox="-50 -50 100 100" aria-hidden="true" class="zjf-blossom"><g fill="#60964c" stroke="#426544" stroke-width="2"><path d="M-7 22Q-32 13-47 28Q-31 49-7 22Z"/><path d="M0 27Q17 23 38 38Q16 49 0 27Z"/></g><g fill="'+blossoms[i]+'" stroke="#fff6d9" stroke-width="2">'+Array.from({length:7},(_,j)=>'<ellipse cy="-20" rx="14" ry="19" transform="rotate('+j*360/7+')"/>').join('')+'</g><circle r="15" fill="#ffce45" stroke="#fff5c7" stroke-width="3"/><path d="M-6 1Q-3-6 3-6" stroke="#fff8d5" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'
  }
  function target(a,b,title,html,style=''){
    const el=document.createElement('button');el.className='zjf-object '+style;
    el.type='button';el.style.left=a*100+'%';el.style.top=b*100+'%';el.setAttribute('aria-label',title);
    el.innerHTML=html;
    const goal={a,b,el,used:false};
    el.onclick=()=>{if(!goal.used&&state==='run')steer(goal.a,goal.b)};
    goals.appendChild(el);targets.push(goal);
  }
  function position(){bug.style.left=x*100+'%';bug.style.top=y*100+'%'}
  function showTask(){
    q('.zjf-name').textContent=(stage+1)+' / 4　'+chapters[stage];
    task.innerHTML=icon(['flower','gust','leaf','star'][stage])+heading[stage]+(stage===0?'<b>'+collected+' / 3</b>':'');
  }
  function place(){
    state='run';air.inert=false;pause.disabled=false;card.hidden=true;pointer=null;goals.replaceChildren();targets=[];
    x=.12;y=.51;t=0;cleanMotion();ttl=0;spent=0;position();showTask();
    bg.style.backgroundImage='url('+scenes[stage]+'.webp)';
    bg.style.backgroundPosition=stage===1?'59% center':stage===2?'33% center':'center';
    wind.innerHTML=stage===1?weather:'';
    tip.textContent=stage===1?'有風！點屋簷或按住方向鍵，逆風飛過去。':'點目的地、拖曳，或用方向鍵飛行';
    if(stage===0){
     [[.27,.73],[.53,.24],[.83,.68]].forEach(([a,b],i)=>target(a,b,'第'+(i+1)+'朵花，飛過去採蜜',flower(i),'zjf-nectar'));
    }else if(stage===1){
     target(.595,.46,'躲進涼亭','<span>'+icon('gust')+'避風處</span>','zjf-shelter');
    }else if(stage===2){
     target(.73,.53,'飛到'+host,'<img src="'+(pic?'p'+pic:'garden')+'.webp" alt=""><span>'+host+(pic?' · 寄主':'')+'</span>','zjf-tree');
    }else target(.66,.56,'去找奔浪和莉莎','<img src="guides.webp" alt=""><span>我們在這裡！</span>','zjf-friends');
    air.focus({preventScroll:true})
  }
  function showPanel(kind){
    state=kind;air.inert=true;cleanMotion();pause.disabled=true;card.hidden=false;
    const controls=button('choose','換隻蝴蝶','zjf-alt','reset');
    if(kind==='pause'){
      body.innerHTML='<h2>停在這裡歇一歇</h2><p>點一點想去的地方，或用方向鍵控制飛行。累了就停下來，體力會慢慢恢復。</p><div>'+button('resume','繼續飛','zjf-main','play')+controls+'</div>';
    }else{
      const titles=['花蜜補滿了！','風小了，繼續旅行吧！',species===4?'這是你畫的蝴蝶！':'找到'+host+'了！','完成中角小旅行！'];
      const facts=['吸到花蜜後，有力氣飛到涼亭了。','剛才的風把我們往旁邊推。到屋簷下休息一下，再飛去找'+host+'。',species===4?'牠來自你的想像。花園的下一站，還有兩個朋友在等你。':name+'的幼蟲可以吃'+host+'。'+(species===3?'中角這棵魚木的身分還需要實地確認。':'長大後的蝴蝶，也會另外去找花蜜。'),'跟雙寶一起記住這趟旅程。飛行徽章已收入背包。'];
      const next=['飛去涼亭','找'+host,'去找雙寶'];
      body.innerHTML='<img src="'+source+'" alt=""><div class="zjf-kicker">'+name+'　·　'+(stage+1)+' / 4</div><h2>'+titles[stage]+'</h2><p>'+facts[stage]+'</p><div>'+(stage<3?button('next',next[stage],'zjf-main'):(species<4?button('host','看幼蟲長大','zjf-main','leaf'):button('draw','再畫一隻','zjf-main','brush'))+controls)+'</div>';
    }
    body.querySelector('button').focus({preventScroll:true});
  }
  function reward(g){
    g.used=true;g.el.disabled=true;g.el.classList.add('zjf-taken');
    energy=clamp(energy+28,0,100);tired=false;
    if(stage===0){
      collected++;showTask();
      const plus=document.createElement('b');plus.textContent='花蜜 +1';plus.style.left=g.a*100+'%';plus.style.top=g.b*100+'%';goals.appendChild(plus);
      if(collected<3){tip.textContent='還有 '+(3-collected)+' 朵花！';return}
    }
    if(stage===3)window.saveFind?.('fly');
    cleanMotion();state='land';pause.disabled=true;ttl=reduce?.15:.78;
  }
  function steer(a,b){
    if(state!=='run')return;
    dx=clamp(a,0,1);dy=clamp(b,0,1);auto=true;
    aim.hidden=false;aim.style.left=dx*100+'%';aim.style.top=dy*100+'%';
  }
  function steerEvent(e){
    const r=air.getBoundingClientRect();steer((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
  }
  air.onpointerdown=e=>{
    if(e.button!==0||pointer!=null||state!=='run')return;
    pointer=e.pointerId;air.setPointerCapture(pointer);steerEvent(e)
  };
  air.onpointermove=e=>{if(pointer===e.pointerId)steerEvent(e)};
  air.onlostpointercapture=air.onpointercancel=air.onpointerup=e=>{if(pointer===e.pointerId)pointer=null};
  const arrows=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
  function keydown(e){
    if(!arrows.includes(e.key)||state!=='run')return;
    e.preventDefault();keys.add(e.key);auto=false;aim.hidden=true;
  }
  const keyup=e=>keys.delete(e.key);
  const away=()=>{if(state==='run')showPanel('pause')};
  const hidden=()=>{if(document.hidden)away()};
  function tick(now){
    const dt=last?clamp((now-last)/1000,0,.05):0;last=now;
    if(state==='land'){ttl-=dt;if(ttl<=0)showPanel('arrive')}
    if(state==='run'){
      t+=dt;
      const w=Math.max(1,air.clientWidth),h=Math.max(1,air.clientHeight);
      const speed=clamp(Math.hypot(w,h)*.47,212,620);
      let vx=0,vy=0;
      if(keys.size){vx=+keys.has('ArrowRight')-keys.has('ArrowLeft');vy=+keys.has('ArrowDown')-keys.has('ArrowUp')}
      else if(auto){vx=(dx-x)*w;vy=(dy-y)*h}
      const dist=Math.hypot(vx,vy);
      const moving=keys.size?dist>0:dist>2;
      if(moving&&!tired){
        const gust=stage===1?.16+.105*Math.cos(t*2.8):0;
        const step=Math.min(auto?dist:Infinity,speed*dt);
        x=clamp(x+step*(vx/dist-gust)/w,0,1);
        y=clamp(y+step*(vy/dist+gust*.20*Math.cos(6*t))/h,0,1);
        bug.style.rotate=(vx/dist*27)+'deg';
        energy=Math.max(0,energy-dt*(stage===1?10:6));
        if(!energy){tired=true;tip.textContent='先歇一下，等體力回來就能飛了。'}
      }else{
        if(!tired){auto=false;aim.hidden=true;bug.style.rotate='0deg'}
        energy=Math.min(100,energy+dt*22);
        if(tired&&energy>25){tired=false;tip.textContent='又有力氣了！'}
      }
      position();
      if(!reduce)bg.style.transform='scale(1.05) translate('+((.5-x)*3)+'%,'+((.5-y)*2)+'%)';
      for(const g of targets){
        if(!g.used&&Math.hypot((x-g.a)*w,(y-g.b)*h)<Math.max(30,Math.min(g.el.offsetWidth*.45,64))){reward(g);break}
      }
      meter.style.width=energy+'%';
      if(spent!==Math.ceil(energy)){spent=Math.ceil(energy);meter.parentNode.setAttribute('aria-valuenow',spent);meter.style.background=spent<22?'#d66832':'#29865d'}
    }
    raf=requestAnimationFrame(tick);
  }
  handler=key=>{
   if(key==='pause'&&state==='run')showPanel('pause');
   if(key==='resume'&&state==='pause'){card.hidden=true;air.inert=false;pause.disabled=false;state='run';air.focus({preventScroll:true})}
   if(key==='next'&&stage<3&&state==='arrive'){stage++;place()}
   if(key==='host')window.ZJopen?.('life',host,name)
  };
  root.addEventListener('keydown',keydown);root.addEventListener('keyup',keyup);
  window.addEventListener('blur',away);document.addEventListener('visibilitychange',hidden);
  cleanup=()=>{cancelAnimationFrame(raf);root.removeEventListener('keydown',keydown);root.removeEventListener('keyup',keyup);window.removeEventListener('blur',away);document.removeEventListener('visibilitychange',hidden)};
  place();raf=requestAnimationFrame(tick);
 }

 function workshop(){
   reset();root.setAttribute('aria-label','彩繪蝶翼創作工坊');
   const W=960,H=690,colors=['#137875','#2e7ebe','#7066ae','#e06674','#fa9e43','#ffd558','#83b94f','#fffae2','#293947'];
   const names=['海松綠','海灣藍','暮光紫','珊瑚粉','日落橙','太陽黃','新葉綠','浪花白','墨藍'];
   const tools=[['brush','畫筆'],['bucket','填色'],['wave','海浪'],['hill','山峰'],['flower','小花'],['leaf','葉片'],['star','星星']];
   root.innerHTML='<div class="zjf-work"><div class="zjf-desk"><div class="zjf-title"><div><small>破蛹・中角蝶境　·　創作工坊</small><h2>畫一雙自己的翅膀</h2></div><div class="zjf-steps">'+button('undo','復原','','undo')+button('redo','重做','','redo')+button('clear','重畫','','reset')+'</div></div><div class="zjf-sheet"><div class="zjf-paper"><canvas width="960" height="690" aria-label="對稱翅膀畫布，可在兩側翅膀上點選或拖曳。用方向鍵移動，空白鍵繪製。" tabindex="0"></canvas><i hidden></i></div></div><div class="zjf-palette"><div class="zjf-colors">'+colors.map((c,i)=>'<button data-zjf="color'+i+'" aria-label="'+names[i]+'" title="'+names[i]+'" style="--c:'+c+'">'+icon('check')+'</button>').join('')+'</div><div class="zjf-tools">'+tools.map(([k,t])=>button(k,t,'',k)).join('')+'</div><label class="zjf-size">大小<input aria-label="筆刷和圖案大小" type="range" min="12" max="58" value="29"></label><p class="zjf-msg" role="status"></p><div class="zjf-commit">'+button('save','放飛到校園','zjf-main','check')+button('download','下載紀念卡','zjf-alt','download')+'</div></div></div></div>';
   const canvas=q('canvas'),ctx=canvas.getContext('2d'),msg=q('.zjf-msg'),marker=q('.zjf-paper i');
   let color=5,tool='brush',size=29,ops=[],redo=[],pen=null,temp=null,kx=657,ky=251;
   const ink='#233f43';
   // Coordinates describe the right side. The left wing is painted in the same pass.
   const hind=new Path2D('M9 386 C46 331 176 286 304 328 C395 350 402 453 350 492 Q356 532 312 548 Q310 583 265 592 Q246 629 200 615 Q168 648 130 622 C58 621 40 540 9 432 Z');
   const fore=new Path2D('M10 377 C62 254 170 78 365 47 C446 34 472 71 448 158 L416 240 Q436 265 404 282 Q411 313 379 322 Q376 354 332 360 C265 388 122 354 9 419Z');
   const regions=[
     [hind,'#5fc9a6'],[new Path2D('M35 423 C103 347 327 322 348 408 C365 486 233 567 135 572 C82 567 66 477 35 423Z'),'#f7d263'],
     [fore,'#216c89'],[new Path2D('M39 380 C103 237 225 120 367 94 C399 90 406 114 377 172 C302 313 185 276 39 380Z'),'#83d6d2'],
     [new Path2D('M57 379 Q324 220 353 292 Q370 346 258 333 Q182 334 57 379Z'),'#fff4c8']
   ];
   const mask=new Path2D();mask.addPath(hind);mask.addPath(fore);
   function drawPiece(c,p,fill,border=0,stroke=ink){
     c.fillStyle=fill;c.fill(p);
     if(border){c.lineWidth=border;c.strokeStyle=stroke;c.stroke(p)}
   }
   function oval(c,a,b,rx,ry,r,fill,border=0){
     const p=new Path2D();p.ellipse(a,b,rx,ry,r,0,2*Math.PI);drawPiece(c,p,fill,border)
   }
   function stamp(c,op){
     const [a,b]=op.points[0];
     c.save();c.translate(a,b);c.scale(op.size/10,op.size/10);c.translate(-12,-12);
     c.strokeStyle=op.color;c.fillStyle=op.color;c.lineWidth=2.4;
     const p=new Path2D(shapes[op.tool]);
     if(op.tool==='star')c.fill(p);else c.stroke(p);
     c.restore()
   }
   function paint(c,op){
     if(op.tool==='bucket'){drawPiece(c,regions[op.zone][0],op.color,2);return}
     if(op.tool!=='brush'){stamp(c,op);return}
     let [[a,b]]=op.points;
     if(op.points.length===1){oval(c,a,b,op.size/2,op.size/2,0,op.color);return}
     c.strokeStyle=op.color;c.lineWidth=op.size;c.beginPath();c.moveTo(a,b);
     for(const [u,v] of op.points)c.lineTo(u,v);
     c.stroke()
   }
   function draw(){
     ctx.clearRect(0,0,W,H);ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.translate(W/2,0);
     for(const dir of [1,-1]){
       ctx.save();ctx.scale(dir,1);
       for(const [piece,fill] of regions)drawPiece(ctx,piece,fill,4);
       ctx.save();ctx.clip(mask);
       for(let i=0;i<7;i++)oval(ctx,98+i*45,541+38*Math.sin(i*.78)-i*11,9,16,.1+i*.17,'#fff5bc',3);
       for(const [a,b] of [[389,76],[421,103],[409,164],[382,221],[367,262],[369,302]])oval(ctx,a,b,9,14,.45,'#fff7d8');
       for(const op of visibleOps())paint(ctx,op);
       if(temp)paint(ctx,temp);
       ctx.restore();
       ctx.strokeStyle=ink;ctx.lineWidth=10;ctx.stroke(new Path2D('M361 349 C396 384 394 458 350 492 Q356 532 312 548 Q310 583 265 592 Q246 629 200 615 Q168 648 130 622 C58 621 40 540 9 432'));ctx.stroke(fore);
       ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(4,290);ctx.quadraticCurveTo(21,189,88,131);ctx.stroke();
       oval(ctx,88,131,8,15,.76,ink);
       ctx.restore()
     }
     oval(ctx,0,460,19,110,0,ink);oval(ctx,0,362,26,69,0,ink);oval(ctx,0,292,24,24,0,ink);
     for(const b of [330,357,384,423,449,474,499,524])oval(ctx,0,b,b<420?12:8,5,0,'#f6d964');
     oval(ctx,-6,286,7,5,-.45,'#fffbe5');
     ctx.restore();
     q('[data-zjf="undo"]').disabled=!ops.length;q('[data-zjf="redo"]').disabled=!redo.length;q('[data-zjf="clear"]').disabled=!visibleOps().length;
   }
   function status(){
     qa('.zjf-colors button').forEach((b,i)=>b.setAttribute('aria-pressed',i===color));
     qa('.zjf-tools button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.zjf===tool));
     q('.zjf-size input').disabled=tool==='bucket';
     msg.textContent=tool==='brush'?'畫在一邊，另一邊也會出現！':tool==='bucket'?'輕點翅膀上的色塊，換上新顏色。':'在翅膀上蓋一對「'+tools.find(v=>v[0]===tool)[1]+'」印章。'
   }
   function visibleOps(){let i=ops.length;while(i>0&&ops[i-1].tool!=='clear')i--;return ops.slice(i)}
   function valid(op){
     return op&&tools.some(v=>v[0]===op.tool)&&colors.includes(op.color)&&op.size>=12&&op.size<=58&&Array.isArray(op.points)&&op.points.length>0&&op.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))&&(op.tool!=='bucket'||(Number.isInteger(op.zone)&&!!regions[op.zone]))
   }
   try{const old=JSON.parse(localStorage.getItem('zj.ink'));if(Array.isArray(old)&&old.every(valid))ops=old}catch{}
   function commit(){
     if(temp){ops.push(temp);redo=[];temp=null;draw();status()}
     pen=null
   }
   function start(a,b){
     const u=Math.abs(a-W/2);
     if(!ctx.isPointInPath(mask,u,b)){msg.textContent='把畫筆移到翅膀裡面試試。';return}
     temp={tool,size,color:colors[color],points:[[u,b]]};
     if(tool==='bucket'){
       for(let i=regions.length-1;i>=0;i--)if(ctx.isPointInPath(regions[i][0],u,b)){temp.zone=i;break}
       if(temp.zone===undefined){temp=null;return}
     }
     draw()
   }
   function point(e){
     const r=canvas.getBoundingClientRect();
     return [Math.round((e.clientX-r.left)*W/r.width),Math.round((e.clientY-r.top)*H/r.height)]
   }
   canvas.onpointerdown=e=>{
     if(pen!==null||e.button!==0)return;
     e.preventDefault();marker.hidden=true;start(...point(e));
     if(!temp)return;
     if(tool!=='brush'){commit();return}
     pen=e.pointerId;canvas.setPointerCapture(pen)
   };
   canvas.onpointermove=e=>{
     if(pen!==e.pointerId||!temp)return;const [a,b]=point(e),u=Math.abs(a-W/2),[p,v]=temp.points[temp.points.length-1];
     if(Math.hypot(p-u,v-b)>2){temp.points.push([u,b]);draw()}
   };
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pen)commit()};
   canvas.onblur=()=>marker.hidden=true;
   canvas.onkeydown=e=>{
     const v={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12],Enter:[0,0],' ':[0,0]}[e.key];if(!v||pen!==null)return;
     e.preventDefault();e.stopPropagation();
     kx=clamp(kx+v[0],0,W);ky=clamp(ky+v[1],0,H);marker.hidden=false;marker.style.left=kx/W*100+'%';marker.style.top=ky/H*100+'%';
     if(!v[0]&&!v[1]){start(kx,ky);commit()}
   };
   q('.zjf-size input').oninput=e=>{size=+e.target.value};
   function save(){
     const out=document.createElement('canvas');out.width=500;out.height=360;
     out.getContext('2d').drawImage(canvas,0,0,500,360);
     try{localStorage.setItem('zj.mywing',out.toDataURL('image/png'))}catch{
       msg.textContent='瀏覽器無法儲存，還是可以下載紀念卡喔。';return
     }
     try{localStorage.setItem('zj.ink',JSON.stringify(visibleOps()))}catch{try{localStorage.removeItem('zj.ink')}catch{}}
     window.saveFind?.('draw');
     root.scrollTop=0;root.classList.add('zjf-locked');const done=document.createElement('div');done.className='zjf-card';done.setAttribute('role','dialog');done.setAttribute('aria-label','我的彩蝶');q('.zjf-work').inert=true;
     done.innerHTML='<div><img alt="我的彩蝶" src="'+out.toDataURL('image/png')+'"><h2>你的彩蝶飛進校園了！</h2><p>關掉工坊，回到校園總圖找牠。牠是你創作的想像物種。</p><div>'+button('go-4','變身飛一圈','zjf-main','play')+button('back','繼續創作','zjf-alt')+'</div></div>';
     root.appendChild(done);done.querySelector('button').focus({preventScroll:true})
   }
   function download(){
     const art=document.createElement('canvas');art.width=1500;art.height=1100;
     const c=art.getContext('2d');c.fillStyle='#f9edcb';c.fillRect(0,0,1500,1100);
     c.fillStyle='#fffdf2';c.fillRect(40,40,1420,1020);c.strokeStyle='#408277';c.lineWidth=5;c.strokeRect(59,59,1382,982);
     c.fillStyle=ink;c.textAlign='center';c.font='bold 56px "PingFang TC","Microsoft JhengHei",sans-serif';c.fillText('我的中角蝶',750,155);
     c.save();c.shadowColor='#3a5f6330';c.shadowBlur=22;c.shadowOffsetY=9;c.drawImage(canvas,203,169,1094,787);c.restore();
     c.fillStyle='#346b58';c.font='bold 30px "PingFang TC","Microsoft JhengHei",sans-serif';c.fillText('中角國小　・　破蛹・中角蝶境　・　想像物種創作',750,986);
     for(let i=0;i<4;i++){c.save();c.translate(i%2===0?155:1345,i<2?140:960);c.scale(i%2===0?1:-1,i<2?1:-1);c.strokeStyle='#84af60';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-50,-41);c.quadraticCurveTo(-30,19,25,28);c.stroke();for(let j=0;j<3;j++)oval(c,j*24-35,j*18-28,10,26,.7,'#a6c984');oval(c,39,27,15,15,0,'#ef8e61');c.restore()}
     const a=document.createElement('a');a.download='破蛹・中角蝶境_我的彩蝶.png';a.href=art.toDataURL('image/png');root.appendChild(a);a.click();a.remove();msg.textContent='已準備好彩蝶紀念卡。'
   }
   handler=key=>{
     if(key==='back'){q('.zjf-work').inert=false;root.classList.remove('zjf-locked');q('.zjf-card')?.remove();q('[data-zjf="save"]').focus({preventScroll:true});return}
     if(key.startsWith('color')){color=+key.slice(5);status();return}
     if(tools.some(v=>v[0]===key)){tool=key;status();return}
     if(key==='save')return save();
     if(key==='download')return download();
     if(key==='undo'&&ops.length)redo.push(ops.pop());
     if(key==='redo'&&redo.length)ops.push(redo.pop());
     if(key==='clear'&&ops.length){ops.push({tool:'clear'});redo=[]}
     draw();status()
   };
   draw();status()
 }
 if(mode==='draw')workshop();else if(Number.isInteger(selected)&&selected>=0&&selected<=3){species=selected;source='b'+(selected+1)+'.webp';fly()}else choose()
}
window.ZJflight={mount,destroy};
})();
