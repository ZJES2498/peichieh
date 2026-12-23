(()=>{
'use strict';
const catalog='https://esa.ntpc.edu.tw/014664/library',detail='https://esa.ntpc.edu.tw/web-cms_portal/templates/book_data/book_data.html?';
const shelf=[
[99134388,'有耐心的蝴蝶','黛安娜．哈茨．阿斯頓','C6-2','387.793 / 7145','RThRVWRTZk1ycCtlL3VxTnpIbFRkZz09','繪本','把書裡的蝴蝶和校園裡的比一比，哪一隻翅膀像兩片花瓣？','life'],
[99137226,'蝴蝶飼養與觀察（2025 增訂版）','洪裕榮','A7-1','387.793 / 3439','RThRVWRTZk1ycDlzRUNvUERGVnRXdz09','觀察','先看看卵和蛹的樣子。到樹下，用眼睛找一找，讓小房客留在原來的家。','sidegate'],
[99132794,'台灣蝴蝶羅申芳攝影集','羅申芳','F3-3','957.4 / 6054','RThRVWRTZk1ycDgrOHdEWkdaNUxHdz09','攝影','選一張喜歡的照片，看看蝴蝶在畫面的哪裡。帶著相機，換你試試！','camera'],
[99136131,'蝴蝶小孩','馬克．麥耶斯基','A8-5','876.599 / 8355','RThRVWRTZk1ycDlsN0lGaUdNYmVYUT09','繪本','想像背上長出一對翅膀。你會選什麼顏色？到彩繪牆畫下來。','draw'],
[99132329,'台灣蝴蝶食草與蜜源植物大圖鑑（上）','林春吉','C6-2','375.23 / 8744','RThRVWRTZk1ycCtpeVlWOTVXdjVSUT09','植物','翻翻索引，找一棵你在學校看過的樹。毛毛蟲喜歡吃它的葉子嗎？','field'],
[99132330,'台灣蝴蝶食草與蜜源植物大圖鑑（下）','林春吉','C6-2','375.23 / 8744','RThRVWRTZk1ycDlOVUlrSGVvZnQzZz09','植物','設計一個小花園，讓毛毛蟲有葉子吃，長大後也有花蜜喝。','garden'],
[99133034,'蝴蝶飼養與觀察（2016 初版）','洪裕榮','C6-2','387.793 / 3439','RThRVWRTZk1ycDk0ZUh3bVhqTmtGQT09','觀察','毛毛蟲快要化蛹時，會停在哪裡？仔細看看牠是怎麼固定身體的。','life'],
[98060314,'蝴蝶100','張永仁','','387.793 / 1132','d2tWQlFtV2p6NlFwQkpLL2FBSEtmdz09','辨識','找出一組展翅和合翅的照片，看看哪些顏色躲起來了，再畫出你記住的花紋。','draw'],
...[['上','C6-2','RThRVWRTZk1ycDhXVkNuMG1XaXF3Zz09'],['中','C6-2','RThRVWRTZk1ycCttRzdRYzlwOXZmUT09'],['下','','RThRVWRTZk1ycCtMd0pTNU1LZENDZz09']].map(([vol,loc,key],i)=>[99132331+i,'臺灣蝴蝶圖鑑（'+vol+'）','徐堉峰',loc,'387.7 / 2842',key,'辨識',['找一隻有尾巴的蝴蝶，再找一隻沒有尾巴的。','看同一隻蝴蝶展翅和合翅時，顏色有什麼改變？','挑兩隻長得很像的蝴蝶。沿著翅膀邊緣，找一個只屬於牠的花紋。'][i],['field','fly','life'][i]]),
[99123735,'蝴蝶新衣','郝廣才','','859.4 / 4704','RThRVWRTZk1ycCtGUEI1ckpkL1k4UT09','繪本','如果蝴蝶請你幫忙設計新衣，你想在兩邊翅膀畫上一樣的花紋嗎？','draw']];
const play={life:'陪蝴蝶長大',sidegate:'去找小房客',camera:'帶相機出發',draw:'設計我的蝶翼',garden:'去種花',field:'查查校樹',fly:'試著飛一圈',history:'翻校園相簿',pond:'到池邊看看',movie:'看一段影片',story:'翻開繪本',youtube:'到放映室',trees:'打開校樹地圖',gatebook:'翻開小書',goldbook:'翻開小書',trail:'到林蔭小徑'};
const school='https://www.jjps.ntpc.edu.tw/',moa='https://kmweb.moa.gov.tw/theme_data.php?theme=butterfly_illustration&id=';
const reads=[
 ['story','葉子上的小月亮','跟著奔浪和莉莎，看看紅楠的嫩葉上躲著誰。','story','有聲繪本'],
 ['gatebook','牆縫裡的房客','笑臉貓每天看著一叢草。有一天，葉子少了一角。','gate','中角小故事'],
 ['goldbook','誰掛了一盞小金燈？','葉子下面亮了一下，是誰帶來了陽光？','garden','中角小故事'],
 [school+'var/file/0/1000/img/184/154710040.pdf#page=7','中角美麗花蝴蝶','翻到第 7、8 頁，看學校拍到的幼蟲和真正的牆縫。','gate','學校紀錄 PDF','sidegate'],
 [school+'var/file/0/1000/img/134/498371867.pdf#page=4','中角生態環境巡禮','從第 4 頁找找，老師們為什麼在校園裡種下這麼多植物？','gazebo','學校紀錄 PDF','history'],
 ['movie','樹下放映室','看校園影片，也可以選公視《我們的島》的賞蝶故事。','trail','影片']];
const links=[
 [moa+153,'卵上有一層泡泡？','讀農業部的雅波灰蝶圖鑑，在水黃皮上找找另一種蝶卵。','p1','農業知識入口網','life','水黃皮','雅波灰蝶'],
 ['https://www.ymsnp.gov.tw/ch/specialreport/butterflies/3721','海邊的白色大蝴蝶','看看大白斑蝶的蛹，再回來找牠小時候吃的爬森藤。','garden','陽明山國家公園','life','爬森藤','大白斑蝶'],
 [school+'p/406-1000-5214,r112.php','中角的月桃','看看學校拍的葉子和花，散步時試試能不能認出它。','trail','中角國小植物介紹','trail'],
 [moa+23,'像一條藍綠色的彩帶','放大青鳳蝶的照片，看看那條線穿過幾片翅膀。','b2','農業知識入口網','life','紅楠','青鳳蝶'],
 ['https://tphcc.ebook.hyread.com.tw/','在家借一本電子書','搜尋「蝴蝶」或「自然觀察」。借閱時需要新北市圖的讀者帳號。','studyart','新北市立圖書館','story'],
 ['https://www.youtube.com/watch?v=8sUzbXPMkNg','跟著鏡頭去賞蝶','看看野外的蝴蝶怎麼停、怎麼飛，再回校園試試追焦。','stage','公視《我們的島》・YouTube','camera']];
const tales={
 gatebook:[['gate','「今天也來看我呀？」側門的笑臉貓，天天都這樣笑著。'],['gate','莉莎蹲下來。「我在看你腳下的葉子。昨天，它還沒有這個小缺口。」'],['堇菜','「是誰在吃堇菜？」奔浪把手放在膝蓋上，靜靜地等。帶刺的小傢伙動了一下。'],['黑端豹斑蝶','小房客長大以後，會帶著一身斑點飛走。明天，牆縫還會有新客人嗎？']],
 goldbook:[['gazebo','一束陽光，從涼亭的屋簷溜下來。奔浪彎下腰，葉子背後也有一點光。'],['garden','「誰掛了一盞小金燈？」莉莎輕聲說，「我們明天再來看。」'],['爬森藤','風吹過爬森藤，小金燈跟著搖。原來那是蛹，裡頭有一隻正在變身的蝴蝶。'],['大白斑蝶','後來，葉子下只剩一個空殼。枝頭，一雙黑白翅膀慢慢打開，接住了陽光。']]};
let dispose;
const action=(key,text,cls='')=>'<button class="'+cls+'" data-zs="'+key+'">'+text+'</button>';
const ext=(url,text)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+text+' ↗</a>';
const sources=[
 [
  "9789865730499",
  "https://esa.ntpc.edu.tw/central/isbnlib/bookpic/9789865730499.jpg"
 ],
 [
  "9786264201407",
  "https://bsfs.morningstar.com.tw/books/mid/0143005.jpg"
 ],
 [
  "9789575813802",
  "https://assets.mercari-shops-static.com/-/large/plain/2JZvN4uDffy9PUQKLvWAyG.jpg@jpg"
 ],
 [
  "9786269835546",
  "https://read.k12ea.gov.tw/central/isbnlib/bookpic/9786269835546.jpg"
 ],
 [
  "9789862161128",
  "https://imgs.cwgv.com.tw/books/BBT/BBT1019/cover/thumb/BBT1019.png"
 ],
 [
  "9789862161135",
  "https://imgs.cwgv.com.tw/books/BBT/BBT1020/cover/thumb/BBT1020.png"
 ],
 [
  "9789864431014",
  "https://cdnec.sanmin.com.tw/product_images/986/986443101.jpg"
 ],
 [
  "9789573259831",
  "https://read.k12ea.gov.tw/central/isbnlib/bookpic/9789573259831.jpg"
 ],
 [
  "9789861776699",
  "https://esa.ntpc.edu.tw/central/isbnlib/bookpic/9789861776699.jpg"
 ],
 [
  "9789861776705",
  "https://bsfs.morningstar.com.tw/books/mid/0129026.jpg"
 ],
 [
  "9789861776682",
  "https://bsfs.morningstar.com.tw/books/mid/0129027.jpg"
 ],
 [
  "9789577451439",
  "https://esa.ntpc.edu.tw/central/isbnlib/bookpic/9789577451439.jpg"
 ]
];
const cover=i=>'<span class="zs-cover"><img src="covers/'+sources[i][0]+'.jpg" alt="書籍封面"></span>';
let wanted=new Set(),done=new Set();
try{const o=JSON.parse(localStorage.getItem('zj.borrow')||'{}');wanted=new Set(o.w);done=new Set(o.d)}catch{}
const remember=()=>{try{localStorage.setItem('zj.borrow',JSON.stringify({w:[...wanted],d:[...done]}));return true}catch{return false}};
function destroy(){dispose?.();dispose=null}
function mount(container,mode='books'){
 destroy(); const root=document.createElement('section');root.className='zs';container.append(root);
 const tabs={books:'到校借書',read:'現在讀',links:'逛網站',saved:'我的書單'};
 let view=Object.hasOwn(tabs,mode)?mode:'books',back=0,focused=-1,story='',page=0,category='全部',temp=false;
 const intro='<header><h1>中角小書房</h1></header><nav aria-label="自主學習"></nav><div class="zs-pane"></div>';
 root.innerHTML=intro;
 const pane=root.querySelector('.zs-pane'),nav=root.querySelector('nav');
 const head=()=>nav.innerHTML=Object.keys(tabs).map(t=>'<button data-zs="'+t+'" aria-pressed="'+(view===t)+'">'+tabs[t]+(t==='saved'&&wanted.size?' '+wanted.size:'')+'</button>').join('');
 const address=(b)=>b[3]?'書架 '+b[3]:'架位請問圖書館';
 function index(y=0){
   focused=-1;story='';head();root.classList.remove('zs-inner');
   if(view==='books'||view==='saved'){
    const personal=view==='saved';
    const subset=shelf.map((b,i)=>[b,i]).filter(([b])=>personal?(wanted.has(b[0])||done.has(b[0])):category==='全部'||b[6]===category);
    pane.innerHTML='<div class="zs-summary"><span>'+(personal?'帶著書名、架位和索書號去找書。':'中角國小館藏 · '+shelf.length+' 冊　點一本，找書架')+'</span>'+ext(catalog,'查學校館藏')+'</div>'+
     (!personal?'<div class="zs-filters">'+['全部',...new Set(shelf.map(b=>b[6]))].map(n=>action('cat'+n,n,category===n?'active':'')).join('')+'</div>':'')+
     (subset.length?'<div class="zs-books">'+subset.map(([b,i])=>action('book'+i,cover(i)+'<span class="zs-binfo"><strong>'+b[1]+'</strong><small>'+address(b)+'</small>'+(personal?'<small>'+b[4]+'</small>':'')+'<em>'+(wanted.has(b[0])?'想借 ':'')+(done.has(b[0])?'✓ 讀過':'')+'</em></span>','zs-vol')).join('')+'</div>':'<div class="zs-empty"><img src="guides.webp" alt=""><h2>想帶哪一本回家？</h2><p>點喜歡的書，再按「加入借書單」。</p>'+action('books','挑一本書','zs-primary')+'</div>')+
     (!personal&&['全部','攝影'].includes(category)?'<p class="zs-extra">想再看一冊？　'+ext(detail+'RThRVWRTZk1ycC96K25ZMVMxSk4xUT09','查金．泰勒攝影《蝴蝶》')+'　A5-2 書架</p>':'')+'<footer>借閱狀態以中角圖書館的即時資料為準。'+(personal?'書單只記在這台裝置，借書要到圖書館辦理。':'')+'</footer>';
   }else{
     const arr=view==='read'?reads:links;
     pane.innerHTML='<div class="zs-summary">'+(view==='read'?'跟雙寶讀故事，也翻翻中角留下的照片。':'選一個想知道的祕密，看完回到校園試一試。')+'</div><div class="zs-resources">'+arr.map(([target,name,desc,img,type,next],i)=>'<article><img class="'+(/^[bp]\d$/.test(img)?'zs-contain':'')+'" src="'+img+'.webp" alt=""><div><small>'+type+'</small><h2>'+name+'</h2><p>'+desc+'</p><div class="zs-row">'+(target.startsWith('https')?ext(target,type.includes('PDF')?'看學校紀錄':'前往網站'):action(target,play[target],'zs-primary'))+(next?action('try'+i,play[next]):'')+'</div></div></article>').join('')+'</div>';
   }
   root.scrollTop=y;
 }
 function detailPage(i,keep=false){
    const b=shelf[i];focused=i;head();root.classList.add('zs-inner');
    pane.innerHTML=action('back',view==='saved'?'‹ 回到我的書單':'‹ 回到書架','zs-back')+'<div class="zs-detail">'+cover(i)+'<div><small>中角國小圖書館 · '+b[6]+'</small><h2>'+b[1]+'</h2><p>'+b[2]+'</p>'+(i===6?'<p class="zs-altname">在學校查書時，請輸入「蝴蝶這樣養，就對了」。</p>':'')+'<div class="zs-card"><b>'+address(b)+'</b><br>索書號　'+b[4]+'<br>登錄號　'+b[0]+'</div><div class="zs-bib"><small>ISBN　'+sources[i][0]+'</small>'+ext(sources[i][1],'封面來源')+'</div><div class="zs-row">'+action('want',wanted.has(b[0])?'✓ 已加入，移出書單':'＋ 加入借書單','zs-primary')+action('done',done.has(b[0])?'✓ 讀過了':'標記讀過')+'</div><p class="zs-status" role="status">'+(temp?'暫時只能記在這個頁面。':wanted.has(b[0])?'已放進我的書單，還要到圖書館借喔！':'')+'</p><div class="zs-row">'+ext(detail+b[5],'查借閱狀態')+ext(catalog,'到圖書館查書名')+'</div><small>若單本頁面沒開啟，請在中角館藏輸入登錄號或書名，再按「搜書籍」。</small><div class="zs-next">'+b[7]+' '+action(b[8],play[b[8]]+' ›')+'</div></div></div>';
    if(!keep)root.scrollTop=0
 }
 function tale(){
   const [img,txt]=tales[story][page],gate=story==='gatebook',title=reads[gate?1:2][1];root.classList.add('zs-inner');
   let art=page<2?'<img class="zs-pano" style="object-position:'+(page===1?'28%':'65%')+' 56%;scale:'+(page===1?'1.55':'1')+'" src="'+img+'.webp" alt="">':'<img class="zs-pano" src="'+(gate?'gate':'garden')+'.webp" alt=""><div class="zs-portrait">'+(page===3?ZJlife.art(img):'<img src="kids.webp" style="width:300%;height:200%;max-width:none;transform:translateX(-66.666%)" alt="">')+'</div>';
   pane.innerHTML=action('back','‹ 回到書房','zs-back')+'<div class="zs-spread"><div class="zs-art">'+art+'</div><div><small>中角小故事　'+(page+1)+' / 4</small><h2>'+title+'</h2><p>'+txt+'</p><div class="zs-row">'+(page?action('prev','上一頁'):'')+action(page===3?(gate?'sidegate':'gold'):'next',page===3?(gate?'到牆邊找找':'去看金蛹'):'翻下一頁','zs-primary')+'</div></div></div><footer>依中角校園紀錄創作的故事。'+ext(reads[gate?3:4][0],'讀學校原始紀錄')+'</footer>';
   if(page===3)window.saveFind('read');root.scrollTop=0;
 }
 root.addEventListener('click',e=>{
    const k=e.target.closest('[data-zs]')?.dataset.zs;if(!k)return;
    if(Object.hasOwn(tabs,k)){view=k;category='全部';return index()}
    if(k==='back')return index(back);
    if(k.startsWith('cat')){category=k.slice(3);return index()}
    if(/^book\d+$/.test(k)){back=root.scrollTop;return detailPage(+k.slice(4))}
    if(k==='want'||k==='done'){
       const set=k==='want'?wanted:done,id=shelf[focused][0];if(set.has(id))set.delete(id);else {set.add(id);window.saveFind('book')}
       temp=!remember();detailPage(focused,true);root.querySelector('[data-zs="'+k+'"]').focus({preventScroll:true});return
    }
    if(Object.hasOwn(tales,k)){story=k;back=root.scrollTop;page=0;return tale()}
    if(k==='next'||k==='prev'){page+=k==='next'?1:-1;return tale()}
    if(k==='gold')return ZJopen('life','爬森藤');
    if(k.startsWith('try')){const b=(view==='read'?reads:links)[+k.slice(3)];return ZJopen(b[5],b[6],b[7])}
    ZJopen(k);
 });
 index();dispose=()=>root.remove()
}
window.ZJstudy={mount,destroy};
})();
