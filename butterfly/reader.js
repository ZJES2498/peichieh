(() => {
  'use strict';
  const pages=[
    ['跑道上的小訪客','下課了，奔浪和莉莎沿著紅藍跑道散步。一隻帶著藍綠色彩帶的蝴蝶，輕輕碰了一下紅楠的新葉，就飛走了。','牠留下了什麼？'],
    ['葉子上的小月亮','莉莎舉起放大鏡。嫩葉上，有一顆淡黃色的小圓球。風吹，葉子搖。小圓球卻一直沒有滾下來。','那是水珠，還是卵？'],
    ['誰咬了一小口？','過了幾天，奔浪發現卵殼裂開了。一隻小小的幼蟲正在吃葉子。牠一天一天長大，後來，變成了一顆安靜的蛹。','雙寶決定等一等。'],
    ['跟著風去旅行','有一天，蛹殼打開了。等翅膀伸展開來，青鳳蝶飛過了跑道。奔浪和莉莎把紅楠畫進了中角的校園地圖。','下次，你也會認出牠嗎？']
  ];
  const films=[
    ['山海之間，蝶遇中角','校園短片','42 秒','一起看看水黃皮和紅楠，找出兩種蝴蝶的翅紋。','nature.mp4'],
    ['紅藍跑道旁','操場實拍','15 秒','從蝴蝶裝置、木涼亭，轉向對面的司令台。這段校園實拍沒有聲音。','view.mp4'],
    ['賞蝶趣','公視《我們的島》','YouTube','跟著公視走進蝴蝶的世界，看看毛毛蟲怎麼變成蝴蝶。']
  ];
  let dispose=null;
  const button=(key,label,cls='',extra='')=>'<button type="button" data-rdr="'+key+'" class="'+cls+'" '+extra+'>'+label+'</button>';
  function destroy(){if(dispose){dispose();dispose=null}}
  function mount(container,tab='story') {
    destroy();
    const root=document.createElement('div');
    root.className='zjr';
    root.innerHTML='<div class="zjr-nav" role="group" aria-label="切換繪本與影片">'+button('story','雙寶繪本')+button('movie','生態影院')+'</div><div class="zjr-screen"></div>';
    container.append(root);
    const $=s=>root.querySelector(s), screen=$('.zjr-screen');
    let page=0, film=tab==='live'||tab==='view'?1:tab==='youtube'?2:0, reading=false, speaking=null,start=null;
    const synth=window.speechSynthesis;
    function hush(){if(speaking){speaking.onend=speaking.onerror=null;speaking=null;synth.cancel()}const b=$('.zjr-say');if(b)b.textContent='聽故事'}
    function stop(){
      hush();const video=$('video');if(video)video.pause();
      $('iframe')?.remove();
    }
    function nav(active){
      stop();reading=active==='story';
      root.querySelectorAll('.zjr-nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rdr===active)));
      root.scrollTop=0;
    }
    function book(idx) {
      nav('story');page=Math.max(0,Math.min(3,idx));
      const [title,body,end]=pages[page], next=page===3?'再讀一次':'下一頁';
      screen.innerHTML='<div class="zjr-book"><div class="zjr-paper">'+
        button('next','<span style="background-position:'+(page%2*100)+'% '+(Math.floor(page/2)*100)+'%"></span>','zjr-art','aria-label="'+title+'，'+next+'"')+
        '<div class="zjr-page" aria-live="polite"><div class="zjr-overline"><span>葉子上的小月亮</span><span>'+(page+1)+' / 4</span></div><h2>'+title+'</h2>'+
        '<p>'+body+'</p><strong>'+end+'</strong></div></div>'+
        '<div class="zjr-turn">'+button('prev','上一頁','',page===0?'disabled':'')+
        (synth && window.SpeechSynthesisUtterance?button('say','聽故事','zjr-say'):'')+button('next',next,'zjr-primary')+'</div></div>';
      if(page===3)window.saveFind?.('story');
    }
    function speak(){
      if(speaking){hush();return}
      const b=$('.zjr-say');
      const u=new SpeechSynthesisUtterance(pages[page].join('。'));speaking=u;u.lang='zh-TW';u.rate=.84;
      b.textContent='停止朗讀';
      u.onend=()=>{b.textContent='聽故事';speaking=null};
      u.onerror=()=>{b.textContent='無法朗讀';speaking=null};
      synth.speak(u);
    }
    function movie(which,play=false){
      nav('movie');film=which;
      const f=films[which],external=which===2;
      const player=external?
        '<div class="zjr-yt">'+button('youtube','播放公視影片','zjr-primary')+'</div>':
        '<video controls playsinline preload="metadata" src="'+f[4]+'" aria-label="'+f[0]+'"'+(which===1?' muted poster="look.jpg"':'')+'></video>';
      screen.innerHTML='<div class="zjr-cinema"><div class="zjr-player">'+player+'</div><div class="zjr-info"><small>'+f[1]+'　·　'+f[2]+'</small><h2>'+f[0]+'</h2><p>'+f[3]+'</p>'+
        (external?'<a href="https://www.youtube.com/watch?v=8sUzbXPMkNg" target="_blank" rel="noopener noreferrer">在 YouTube 觀看</a>':'')+
        '<div class="zjr-list" role="group" aria-label="選擇影片">'+films.map((row,i)=>button('film'+i,row[1],'','aria-pressed="'+(i===which)+'"')).join('')+'</div></div></div>';
      if(play && !external)$('video').play().catch(()=>{});
    }
    function playYouTube(){
      $('.zjr-player').innerHTML='<iframe title="公視《我們的島》賞蝶趣" src="https://www.youtube-nocookie.com/embed/8sUzbXPMkNg?autoplay=1&amp;rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button[data-rdr]');if(!b)return;
      const key=b.dataset.rdr;
      if(key==='story')book(page);
      if(key==='prev'||key==='next'){book(key==='prev'?page-1:(page+1)%4);$('.zjr-primary').focus({preventScroll:true})}
      if(key==='say')speak();
      if(key==='movie')movie(film);
      if(key.startsWith('film'))movie(+key.slice(4),true);
      if(key==='youtube')playYouTube();
    });
    function keys(e){
      if(!reading||!root.isConnected||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
      e.preventDefault();book(page+(e.key==='ArrowRight'?1:-1));
    }
    document.addEventListener('keydown',keys);
    root.addEventListener('touchstart',e=>{start=reading?e.touches[0]:null},{passive:true});
    root.addEventListener('touchend',e=>{
      if(!reading||!start)return;
      const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.3) {if(e.cancelable)e.preventDefault();book(page+(dx<0?1:-1))}
    },{passive:false});
    dispose=()=>{stop();document.removeEventListener('keydown',keys);root.remove()};
    if(['film','movie','movies','cinema','video','theater','live','view','youtube'].includes(tab))movie(film);else book(0);
  }
  window.ZJreader={mount,destroy};
})();
