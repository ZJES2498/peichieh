/* A tiny model garden. Food plants are examples, not records of campus sightings. */
(() => {
  'use strict';
  let running = null;
  const plants = [
    { name:'冇骨消', role:'花蜜', species:0 },
    { name:'水黃皮', role:'食草', species:1 },
    { name:'紅楠', role:'食草', species:2 },
    { name:'山黃麻', role:'食草', species:1 }
  ];
  const species = ['', '細帶環蛺蝶', '青鳳蝶'];
  const colors = ['#347751','#6e9e45','#8fb549','#499369','#92bc63','#cc6545','#eb9760'];
  const svg = (box, shape) => '<svg viewBox="'+box+'" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+shape+'</svg>';
  const stem = (d, width, color = '#4a6536') => '<path fill="none" stroke="'+color+'" d="'+d+'" stroke-width="'+width+'" stroke-linecap="round"/>';
  const turn = (x,y,a,s,body) => '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+body+'</g>';
  function leaf(x,y,a,s,color,width=1,serrated=false) {
    const outline = serrated
      ? 'M0 0Q-12 -4 -14 -15L-11 -14L-14 -25L-11 -23L-12 -33L-9 -32L-8 -39L-6 -38L0 -51L5 -39L7 -40L9 -32L11 -34L11 -24L14 -26L12 -15L14 -16Q13 -6 0 0Z'
      : 'M0 0C-19 -6 -16 -31 0 -51C4 -42 17 -34 13 -17Q10 -5 0 0Z';
    return turn(x,y,a,s,'<g transform="scale('+width+' 1)"><path d="'+outline+'" fill="'+colors[color]+'" stroke="'+(color<5?'#365f3c':'#9d543c')+'" stroke-width="1.6"/><path d="M0 -1Q-5 -31 0 -49Q-14 -30 -12 -20Q-10 -5 0 -1" fill="#e6ee8e" opacity=".25"/>'+stem('M0 1Q-2 -21 0 -44M-1 -16L-9 -24M-1 -25L-7 -32M-1 -14L9 -23M-1 -24L6 -32',1.35,'#fff6c09e')+'</g>');
  }
  function bloom(x,y,scale) {
    let body = '';
    for(let j=0;j<7;j++) body += stem('M0 30Q'+(j-3)*6+' 15 '+(j-3)*10+' '+(j-3)**2,1.8);
    const flower = '<path d="M-2 -3C-5 -10 5 -10 2 -3C10 -7 10 3 4 1C10 8 0 10 0 4C-4 11 -10 4 -4 1C-11 1 -8 -8 -2 -3" fill="#fffcdf" stroke="#bdab74" stroke-width=".6"/><circle r="2.5" fill="#efaa2e"/>';
    for (let i=0;i<19;i++) {
      const t=i*2.4, r=Math.sqrt(i);
      body += turn(Math.round(8.3*r*Math.cos(t)),Math.round(4.6*r*Math.sin(t)),i*53,.74+.32*(i%3)/2,flower);
    }
    return turn(x,y,0,scale,body);
  }
  function compound(x,y,a,s) {
    return turn(x,y,a,s,stem('M0 0Q3 -32 0 -80',3)+leaf(1,-17,-61,.86,0)+leaf(1,-17,61,.86,1)+leaf(1,-39,-55,.84,3)+leaf(1,-39,55,.84,2)+leaf(0,-61,-40,.79,1)+leaf(0,-61,40,.79,4)+leaf(0,-75,3,.82,2));
  }
  const drawings = [
    stem('M95 192Q95 109 54 81M96 160Q107 121 147 82M99 146Q104 99 95 52',4)+
      [[86,140,-64],[91,150,58],[81,121,-85],[79,113,15],[110,130,78],[123,112,-14],[101,97,38],[98,89,-31],[56,94,-58],[141,97,47],[95,168,-62],[96,173,53]].map(([x,y,a],i)=>leaf(x,y,a,1+i%3/10,i%5,.7,true)).join('')+
      bloom(49,67,.94)+bloom(144,74,.92)+bloom(94,39,1.06),
    stem('M95 192Q94 160 99 119',7,'#876535')+compound(94,163,-48,.96)+compound(95,143,49,.98)+compound(96,141,-6,1.06)+compound(97,176,77,.7),
    stem('M94 192Q115 112 88 48M100 139Q74 117 50 103M102 118L137 70',5,'#91643f')+
      [[96,156,88],[97,168,-76],[78,124,-91],[78,124,-33],[116,101,72],[119,97,8],[96,97,-69],[98,93,45],[56,107,-49],[58,106,-5],[138,76,52],[139,74,15],[90,57,-37],[91,62,29],[90,58,-6]].map(([x,y,a],i)=>leaf(x,y,a,.85+i%3*.13,i<10?i%5:5+i%2,.81)).join(''),
    stem('M94 192Q88 96 114 54M95 143Q74 107 44 80M95 157Q119 140 149 122',5,'#765637')+
      [[93,177,-70],[97,168,67],[71,111,-98],[62,104,6],[99,113,67],[98,103,-32],[46,83,-53],[122,136,22],[143,125,57],[108,79,54],[108,74,-48],[111,65,5]].map(([x,y,a],i)=>leaf(x,y,a,.9+i%3*.15,i%5,1,true)).join('')
  ].map(s=>svg('0 0 190 200', s));
  const mound=svg('0 0 200 50','<ellipse cx="100" cy="33" rx="95" ry="15" fill="#36532c" opacity=".28"/><path d="M7 34Q12 22 31 23Q46 11 66 13Q84 3 110 9Q128 5 138 13Q155 11 169 21Q189 21 193 33Q183 45 140 43Q111 50 74 45Q13 45 7 34Z" fill="#925333" stroke="#784127" stroke-width="2"/><path d="M12 30Q40 12 71 15Q91 6 107 12Q138 7 169 24Q179 23 186 30Q107 47 12 30" fill="#c3854d"/><path d="M39 26l9 -4 9 3m65 4 5 -3 9 1M81 18l7 -2m63 9 6 1" stroke="#edb56d" stroke-width="4" stroke-linecap="round" fill="none"/>');
  const plus = svg('0 0 32 32',stem('M6 16H26M16 6V26',4,'currentColor'));
  const again = svg('0 0 32 32',stem('M7 10A11 11 0 1 1 6 21M6 4V12H14',2.8,'currentColor'));
  const wing = i => '<span class="zjg-wings" aria-hidden="true">'+[1,2].map(()=>'<span><img alt="" src="b'+i+'.webp" draggable="false"></span>').join('')+'</span>';

  function mount(container) {
    destroy();
    const root = document.createElement('div');
    root.className='zjg';
    const plots=[null,0,null];
    let chosen = null, target = null, drag=null, blockClick=false, prior=null;
    let sipping = false, waiting = 0, flight=0;
    const seen = new Set();
    const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    const stopFlight=()=>{ clearTimeout(waiting); clearTimeout(flight); sipping=false; };
    const htmlButton=(cls,attr,body)=>'<button type="button" class="'+cls+'" '+attr+'>'+body+'</button>';
    root.innerHTML='<div class="zjg-top"><div class="zjg-title"><h2>我的蝴蝶花園</h2><span>生態模擬</span></div><div class="zjg-tip" role="status" aria-live="polite"></div></div>'+
      '<div class="zjg-beds">'+plots.map((v,i)=>htmlButton('zjg-bed','data-bed="'+i+'"','')).join('')+
      [1,2].map(i=>htmlButton('zjg-fly','data-bug="'+i+'" aria-label="觀察'+species[i]+'"',wing(i))).join('')+'</div>'+
      '<div class="zjg-bar" role="group" aria-label="選擇植物">'+plants.map((p,i)=>htmlButton('zjg-seed','data-seed="'+i+'" aria-pressed="false" aria-label="'+p.name+'，'+p.role+'"','<span>'+drawings[i]+'</span><b>'+p.name+'</b>')).join('')+
      htmlButton('zjg-restart','data-restart aria-label="重新種植"',again+'<b>重種</b>')+'</div>'+
      '<div class="zjg-lens" hidden role="dialog" aria-label="葉片上的卵"></div>';
    container.append(root);
    const bedEls=all('.zjg-bed'), flies=all('.zjg-fly'), seeds=all('.zjg-seed'), lens=$('.zjg-lens'), tip=$('.zjg-tip');
    const guide = s=>{tip.textContent=s};
    const suggested = () => {
      if (plots.every(v=>v===null)) return '點一株植物，再點一塊土。';
      if (!plots.includes(0)) return '加一叢冇骨消，讓成蝶有花蜜喝。';
      if (!plots.some(v=>v>0)) return '點白花讓蝴蝶吸蜜，或把樹苗拖進泥土裡。';
      if (plots.some(v=>v>0 && !seen.has(v))) return '點樹苗翻開葉子，看看蝴蝶留下了什麼。';
      if (!plots.includes(2)) return '種一棵紅楠，看看青鳳蝶會在哪裡停下來。';
      if (!plots.includes(1) && !plots.includes(3)) return '換種水黃皮或山黃麻，看看細帶環蛺蝶的卵。';
      return '兩種蝴蝶都有食草了！換一棵樹，再看看誰會來。';
    };
    function renderChoices() {
      seeds.forEach((el,i)=>el.setAttribute('aria-pressed',String(chosen===i)));
      bedEls.forEach((el,i)=>{el.classList.toggle('is-target',target===i);el.classList.toggle('is-ready',chosen!==null && plots[i]===null)});
    }
    function drawBed(i) {
      const el=bedEls[i], v=plots[i], p=plants[v];
      el.setAttribute('aria-label',['左邊','中間','右邊'][i]+'的花圃，'+(p?p.name+(v?'，翻葉觀察':'，觀察吸蜜'):'點選種植'));
      el.innerHTML='<span class="zjg-mound">'+mound+'</span>'+
       (p?'<span class="zjg-sapling">'+drawings[v]+'</span>':'<span class="zjg-plus">'+plus+'</span>')+
       '<span class="zjg-tag">'+(p?p.name+' · '+(v?'翻葉':'吸蜜'):'種在這裡')+'</span>';
      el.classList.toggle('is-empty',v===null);
    }
    function move(i,plot,hover=false,both=false) {
      const el=flies[i-1];
      const side = i===1?-1:1;
      el.hidden=plot<0;
      if (plot<0) return;
      el.style.left = ((plot+.5)*100/3)+'%';
      el.style.setProperty('--flight-x',(side*(both?0.30:0.08))+'em');
      el.style.setProperty('--flight-y', (hover?1.01:.72)+'em');
      el.style.setProperty('--angle',(-side*(hover?25:53))+'deg');
      el.classList.toggle('is-sipping',!hover);
    }
    function settle() {
      stopFlight();
      const n=plots.indexOf(0);
      for (const i of [1,2]) {
        const food=plots.findIndex(v=>plants[v]?.species===i);
        move(i,food>=0?food:n,true,food<0);
      }
    }
    function nectar(i) {
      stopFlight();sipping=true;
      move(1,i,false,true);move(2,i,false,true);
      guide('冇骨消的白花間，有一個個裝花蜜的小黃杯。');
      bedEls[i].classList.add('is-blooming');
      waiting=setTimeout(()=>{
        bedEls[i].classList.remove('is-blooming');
        settle();
        guide(plots.some(v=>v>0)?'蝴蝶喝飽了，點樹苗翻葉找卵。':'成蝶喝花蜜，毛毛蟲吃什麼？試著種一棵樹。');
      },3800);
    }
    function clearChoice(){
      chosen=target=null;
      renderChoices();
    }
    function plant(i,v) {
      all('.is-blooming').forEach(el=>el.classList.remove('is-blooming'));
      plots[i]=v;drawBed(i);clearChoice();settle();
      if (v===0) {nectar(i);return}
      const who=plants[v].species;
      move(who,i,false);
      guide(species[who]+'飛到'+plants[v].name+'了。點葉子，放大看看！');
      flight=setTimeout(()=>move(who,i,true),1500);
    }
    function inspect(i) {
      const v=plots[i], p=plants[v], who=p.species;
      seen.add(v);settle();move(who,i,false);
      prior=bedEls[i];root.classList.add('viewing');
      lens.hidden=false;
      lens.innerHTML='<div class="zjg-glass"><div class="zjg-egg zjg-egg'+who+'" role="img" aria-label="'+species[who]+'的卵，放大示意"></div></div>'+
        '<div class="zjg-facts"><img src="b'+who+'.webp" alt=""><div><small>'+p.name+' · 放大示意</small><h3>'+species[who]+'的卵</h3><p>'+(who===1?'葉尖上有顆綠球，表面長滿小刺。':'嫩葉上有顆淡黃色的卵，像一粒小珠子。')+'幼蟲孵出來就能吃'+p.name+'的葉子。</p></div>'+htmlButton('zjg-return','data-back','回花園')+'</div>';
      $('.zjg-return').focus({preventScroll:true});
      window.saveFind?.('garden');
    }
    function back() {
      root.classList.remove('viewing');lens.hidden=true;lens.innerHTML='';prior?.focus({preventScroll:true});prior=null;settle();guide(suggested());
    }
    function handleClick(e) {
      const btn=e.target.closest('button');
      if(blockClick && e.detail>0) {blockClick=false;return}
      if (!lens.hidden) { if (btn?.hasAttribute('data-back') || e.target===lens) back();return }
      if (!btn) return;
      if (sipping) {all('.is-blooming').forEach(x=>x.classList.remove('is-blooming'));settle()}
      const d=btn.dataset;
      if ('seed' in d) {
        const v=Number(d.seed);
        if (target!==null) {plant(target,v);return}
        chosen=chosen===v?null:v;renderChoices();
        guide(chosen===null?suggested():'點一塊泥土種下'+plants[v].name+'，也可以替換已種的植物。');
      } else if ('bed' in d) {
        const i=Number(d.bed);
        if (chosen!==null) {plant(i,chosen);return}
        if (plots[i]===null) {
          target=target===i?null:i;renderChoices();guide(target===null?suggested():'在這裡種什麼呢？點下方的一株植物。');return
        }
        clearChoice();
        if (plots[i]===0) nectar(i);else inspect(i);
      } else if ('bug' in d) {
        const i=Number(d.bug);clearChoice();settle();
        guide(i===1?'細帶環蛺蝶的幼蟲會吃水黃皮，也會吃山黃麻。':'青鳳蝶的幼蟲會吃紅楠。仔細看看新長的嫩葉。');
      } else if ('restart' in d) {
        clearChoice();seen.clear();plots.fill(null);plots.forEach((_,i)=>drawBed(i));settle();guide(suggested());
      }
    }
    function dragBed(e) {
      const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.zjg-bed');
      return el && root.contains(el) ? Number(el.dataset.bed) : null;
    }
    function endDrag(e) {
      if (drag?.id!==e.pointerId) return;
      const d=drag;drag=null;
      all('.under-seed').forEach(el=>el.classList.remove('under-seed'));
      if (!d.item) return;
      d.item.remove();blockClick=true;
      if (e.type==='pointerup') {
        const i=dragBed(e);
        if(i!==null){plant(i,d.seed);return}
      }
      guide(suggested());
    }
    root.addEventListener('pointerdown',e=>{
      if (!e.isPrimary || e.button!==0) return;
      blockClick=false;
      const el=e.target.closest('[data-seed]');if(!el || !lens.hidden) return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,seed:Number(el.dataset.seed),el};
      el.setPointerCapture(e.pointerId);
    });
    root.addEventListener('pointermove',e=>{
      if (drag?.id!==e.pointerId) return;
      if (!drag.item && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7) return;
      if(!drag.item){
        drag.item=document.createElement('span');drag.item.className='zjg-ghost';drag.item.innerHTML=drawings[drag.seed];root.append(drag.item);
        clearChoice();
      }
      const bounds=root.getBoundingClientRect();
      drag.item.style.left=(e.clientX-bounds.left)+'px';drag.item.style.top=(e.clientY-bounds.top)+'px';
      const b=dragBed(e);bedEls.forEach((el,i)=>el.classList.toggle('under-seed',b===i));
    });
    root.addEventListener('pointerup',endDrag);root.addEventListener('pointercancel',endDrag);
    root.addEventListener('click',handleClick);
    root.addEventListener('keydown',e=>{
      if (!lens.hidden && e.key==='Escape') {e.stopPropagation();e.preventDefault();back()}
      if (!lens.hidden && e.key==='Tab') {e.preventDefault();$('.zjg-return').focus()}
    });
    plots.forEach((_,i)=>drawBed(i));guide(suggested());settle();
    running=()=>{stopFlight();root.remove();};
  }
  function destroy(){if(running){running();running=null}}
  window.ZJgarden={mount,destroy};
})();
