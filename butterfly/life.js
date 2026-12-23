/* 生活史互動。圖像為教學示意，不呈現精確比例。 */
(()=>{
'use strict';
const data=window.LifeData, school='https://www.jjps.ntpc.edu.tw/var/file/0/1000/img/', km='https://kmweb.moa.gov.tw/theme_data.php?id=53&theme=butterfly_illustration';
const ways={1:1,2:2,3:3,4:1,5:4};
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=(v,c)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+v+'" stroke-linecap="round" stroke-linejoin="round">'+c+'</svg>';
const path=(d,fill='none',line='none',width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+width+'"/>';
const oval=(x,y,rx,ry,c,a=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+a+' '+x+' '+y+')"/>';
const group=(t,c)=>'<g transform="'+t+'">'+c+'</g>';
const moved=(x,y,a,s,c)=>group('translate('+x+' '+y+') rotate('+a+') scale('+s+')',c);
const grad=(id,c,radial=false)=>(radial?'<radialGradient cx=".36" cy=".29"':'<linearGradient x2=".9" y2=".54"')+' id="zl-'+id+'">'+c.map((v,i)=>'<stop offset="'+i/(c.length-1)+'" stop-color="'+v+'"/>').join('')+(radial?'</radialGradient>':'</linearGradient>');
const paint=id=>'url(#zl-'+id+')';
const wings={6:['#422e42','#53427a','#b9ddff'],7:['#312d33','#424038','#cff2f2'],8:['#242136','#6381e4','#b0daff'],9:['#56382d','#fff1c4','#f2ab46'],10:['#242136','#6381e4','#b0daff'],11:['#25293c','#1c64af','#c0e2da'],12:['#28292d','#614237','#faf4d7'],13:['#211f2c','#462e65','#e07a52'],14:['#322f42','#4578b8','#badcf4'],15:['#222630','#fff9dc','#fff8e7'],16:['#33282d','#f8a83d','#faf5ec'],17:['#452e25','#724330','#f9f6de']};
function wing(i){
 const [dark,mid,light]=wings[i], small=[8,10,11,14].includes(i);
 const front=small?'M-1 7Q12 -38 58 -48Q86 -51 68 4Q63 16 4 21Z':i===15||i===7?'M0 8Q23 -53 73 -60Q99 -64 82 -14Q79 0 50 10L0 18Z':'M0 8Q13 -33 57 -45Q76 -51 88 -51Q98 -36 86 -17Q87 -11 78 -8Q80 3 52 10L0 18Z';
 const hind='M0 9Q28 -7 64 7Q73 19 62 30Q59 40 52 42Q45 52 34 50Q17 55 9 37Q4 31 0 9Z';
 const transparent= i===7||i===15||i===9;
 let body=path(hind,mid,dark,small?5:4)+path(front,mid,dark,small?5:4);
 const veins=path('M2 12L56 -43M6 8L80 -30M2 13L76 -11M3 13L60 8M4 14L60 29M3 14L44 46M3 14L21 45M30 -15Q45 -10 48 3M31 16Q31 22 22 29','none',transparent?dark:'#26172055',i===15?2.4:1);
 if(i===6)body+=path('M5 7L31 -9L43 -14L39 -10L9 6',light)+oval(37,23,4,3,'#edf3ff',28)+oval(48,-12,5,2.4,'#edf3ff',-45);
 if(i===7)body+=path('M44 -43Q60 -26 49 9L78 -5L89 -43L74 -59Z',dark)+seq(6,j=>oval(56+j*3,-9-j*8,3,5,light,25))+path('M18 38L58 13L63 29Q47 56 25 48Z',dark)+seq(5,j=>oval(27+j*7,42-j*4,3,5,light,40));
 if(i===9)body+=path('M41 -37Q39 -13 53 4M63 -44Q55 -18 70 0M46 8Q43 29 26 49M6 15L67 22M18 26L52 41','none',dark,3.3)+path('M70 -44L85 -48Q87 -32 76 -19L65 -20Z M18 38L28 33L39 47L25 48Z',light,dark,2.5)+path('M61 26L69 50L55 36',dark);
 if(i===12||i===17)body+=path('M4 6L43 -25L32 -9Z M47 -26L59 -29L62 -21L53 -19Z M59 -15L71 -19L70 -10L61 -8Z M54 -5L66 -7L63 4L51 6Z M3 13L50 7L52 16L7 20Z M10 31Q34 34 57 18L54 29Q35 44 13 38Z',light);
 if(i===12)body+=seq(5,j=>oval(17+7*j,36-Math.max(0,j-2)*3,1.9,1.9,'#271e17'));
 if(i===13)body+=path('M7 7L31 -15L40 -30L31 -4Z M44 -32L57 -34L43 -13L38 -10Z M57 -23L69 -25L59 -9L51 -6Z M65 -8L77 -9L69 1L59 1Z','#7982c3')+path('M13 32Q36 55 61 19Q49 60 20 45Z',light);
 if(i===15)body+=seq(7,j=>oval(15+6*j,35-j*.8,2.3+j%2,3+j%2,dark,j*15))+seq(4,j=>oval(32+j*12,-20+(j%2)*9,3.7,6,dark,-42));
 if(i===16)body+=path('M42 -38Q58 -14 68 0Q80 0 86 -19L89 -48Z',dark)+seq(4,j=>oval(56+j*5,-30+j*6,4,6,light,-25))+[[18,0],[31,-17],[40,-5],[29,5],[51,-7],[18,20],[28,26],[37,18],[48,24],[37,38],[27,36],[45,7]].map(([x,y])=>oval(x,y,3.8,3,dark,26)).join('');
 if(!small)body+=veins+seq(7,j=>oval(15+6.4*j,37+7*Math.sin(j*.62)-j*.9,1.9,2.3,i===6||i===12||i===17?light:dark,42))+seq(6,j=>oval(78-j*4,-38+j*7,1.9,2.8,i===15?dark:light,-45));
 if(small)body+=path('M4 15L57 -40M8 13L67 -20M7 16L64 -3M8 18L58 27M6 20L44 44M5 19L21 44','none','#181d3a60',1.3)+path('M7 19Q30 11 68 8','none',dark,2)+path('M55 -44Q70 -47 65 -19M59 23Q44 50 24 46','none',light,1.4)+(i===14?path('M16 44L11 62L21 46',dark)+oval(22,40,3,3,'#111'):i===11?path('M23 46L16 61L27 47',dark):'');
 return body
}
function art(name){
 const i=typeof name==='number'?name:data.find(b=>b.bug===name)?.id||1;
 if(ways[i]||!wings[i])return '<img alt="" src="b'+(ways[i]||1)+'.webp" draggable="false">';
 const side=wing(i);
 return svg('-100 -71 200 142',side+group('scale(-1 1)',side)+path('M0 -10Q-7 -21 -16 -28M0 -10Q7 -21 16 -28','none','#241e28',1.7)+oval(-16,-28,1.7,2.4,'#241e28')+oval(16,-28,1.7,2.4,'#241e28')+oval(0,12,4.7,27,'#201e24')+oval(0,-8,5,5,'#201e24')+path('M-1 -4L-1 23','none','#a6af91',1.4))
}
const adult=i=>'<span class="zl-adult"><span>'+art(i)+'</span><span>'+art(i)+'</span></span>';
const sprig=path('M-16 255Q89 190 196 202Q277 214 369 154','none','#785b40',13)+path('M-16 251Q89 186 196 198Q277 210 369 150','none','#b99c61',4);
const outline={
 broad:'M59 203C137 13 374 32 517 141C373 256 167 331 59 203Z',
 maple:'M58 210L40 130L124 146L81 83L240 111L328 29L332 112L510 132L340 197L388 274L241 220L152 298L143 245L61 255Z',
 palm:'M48 218Q218 88 533 127Q271 159 48 218Z',
 violet:'M151 197C31 204 39 81 140 62C249 41 314 105 465 148C352 173 290 280 164 279C53 280 45 217 151 197Z'
};
const face=i=>i===17?'maple':i===13?'palm':i===16?'violet':'broad';
const flowered=i=>[8,11,14].includes(i);
function foliage(i,back=false,bites=0){
 const t=face(i), palm=t==='palm', xa=t==='violet'?150:58,leaf=outline[t];
 
 let blade=path(leaf,paint(back?'back':'green'),'#426634',3.2);
 blade+=path('M'+xa+' 204Q294 136 '+(t==='violet'?452:502)+' '+(palm?127:142),'none',back?'#ffffdd':'#dceaa0',back?4:3.3);
 if(!palm){let veins='';for(let j=0;j<7;j++){let x=xa+31+(510-xa-65)*j/7,y=205-.187*(x-xa);veins+='M'+x+' '+y+'q12 -73 110 -106M'+x+' '+y+'q52 30 98 95'}
 blade+=path(veins,'none','#e3eda3aa',back?3:2)}
 if(t==='maple')blade+=path('M60 205L320 38M60 205L367 263M60 205L93 95M60 205L155 285','none','#e3edaa',4);
 if(!palm)blade+=oval(153,142,6,4,'#f3ffddbb')+oval(168,128,3,3,'#f3ffddaa');
 const marks=[[402,85],[386,112],[358,110]].map(([x,y],j)=>oval(x,palm?127:y,23,palm?14:23,'black')).slice(0,bites).join('');
 return '<defs>'+grad('green',['#456b37','#95c455','#418353','#245e46'])+grad('back',['#63855a','#cddf85','#6fa75a','#597746'])+'<clipPath id="zl-blade">'+path(leaf,'white')+'</clipPath><mask id="zl-bites" maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="330"><rect width="560" height="330" fill="white"/>'+marks+'</mask></defs>'+path('M-5 231L'+xa+' 202','none','#667337',9)+'<g mask="url(#zl-bites)" clip-path="url(#zl-blade)">'+blade+'</g>'
}
function petals(i,bites){
 const pink=i===8,purple=i===14;
 const col=pink?'#e58593':purple?'#b582c1':'#ede3bd',hi=pink?'#ffdee1':purple?'#f4e2fd':'#fffdf8';
 const bud=path('M0 0C-41 -14 -25 -84 -1 -86C24 -85 37 -13 0 0',paint('bud'),'#99734b',1.8)+path('M-16 -68Q0 -65 3 -25M17 -68Q3 -53 0 -29','none',col,2.3)+path('M0 8L-31 -35L-12 -19L-5 -40L9 -17L30 -29L6 8Z','#618646','#557333',2);
 const detail=moved(260,275,11,1.38,path('M-108 4Q-56 15 135 -19','none','#567f4c',5)+moved(-26,2,-51,.88,bud)+moved(33,0,5,1.13,bud)+moved(84,-10,49,.75,bud));
 const hiB=path('M0 0Q-33 -1 -34 -39Q-13 -56 -2 -29Q12 -66 25 -41Q38 -16 0 0',paint('bud'),'#73545a',1.5);
 return '<defs>'+grad('bud',[col,hi,hi,col])+'</defs>'+sprig+path('M86 204Q107 278 206 258M133 251Q215 233 421 243','none','#647642',5)+moved(126,147,5,.43,foliage(i))+path('M171 207Q311 129 457 99','none','#5a7033',6)+moved(164,205,-33,1.14,bud)+moved(222,177,13,1.27,bud)+moved(295,152,-3,1.3,bud)+moved(375,121,41,.98,bud)+[ [436,111,71],[390,102,26],[364,128,-23] ].slice(bites).map(([x,y,a])=>moved(x,y,a,1.4,hiB)).join('')+(purple?detail:moved(174,199,65,.8,bud))
}
const eggAt=i=>[1,4].includes(i)?[487,145]:flowered(i)?[291,91]:i===13?[325,135]:i===16?[165,205]:[308,148];
function egg(i){
 const shade=['','#95bc46','#f5df7e','#f6f0d9','#95bc46','#ffe083','#ffe6b0','#f4f1e7','#afdceb','#fdba37','#afdceb','#f1ecd5','#fac54a','#efbb31','#fbf8e9','#f7d4ca','#ffe04d','#d6d283'][i];
 let form=[5,6,15].includes(i)?'long':[8,10,14].includes(i)?'disc':i===7||i===16?'hat':i===11?'half':'orb';
 const shell=({disc:'M-38 0C-34 -35 30 -36 38 -3C42 24 -38 26 -38 0Z',long:'M-22 36Q-22 -40 -4 -43L4 -43Q22 -39 22 36Q0 46 -22 36Z',half:'M-38 22A38 39 0 0 1 38 22Q0 34 -38 22Z',hat:'M-43 22Q-25 -3 -5 -31L5 -31Q24 -4 43 22Q3 42 -43 22Z',orb:'M-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0'})[form];
 let deco='';
 if([1,4,12].includes(i))deco=seq(17,j=>moved(0,0,j*360/17,1,path('M-3 -32L0 -41L3 -32',shade,'#596338',1.6)))+seq(19,j=>oval(Math.cos(j*2.4)*Math.sqrt(j)*6,Math.sin(j*2.4)*Math.sqrt(j)*6,2,2,'#455d2388'));
 if(['hat','half','long'].includes(form)||i===9)deco=seq(7,j=>path('M'+(j-3)*1.9+' '+(form==='long'?-42:form==='hat'?-29:form==='half'?-16:-29)+'Q'+(j-3)*10+' -2 '+(j-3)*(form==='long'?6:form==='hat'?12:form==='half'?10:6)+' '+(form==='long'?37:form==='hat'?26:form==='half'?23:28),'none','#8b783674',1.3));
 if(form==='disc'||form==='half')deco+=seq(25,j=>oval(Math.cos(j*2.4)*Math.sqrt(j)*6,Math.sin(j*2.4)*Math.sqrt(j)*3,2.4,1.8,'#8d8c693f'));
 if(i===14)deco+=seq(19,j=>oval(Math.cos(j*2.4)*Math.sqrt(j)*8,Math.sin(j*2.4)*Math.sqrt(j)*5,6,5,'#ffffffb3'));
 return '<defs>'+grad('egg',['#fff',shade,shade,'#bfab77'],true)+'</defs>'+oval(3,form==='disc'?15:31,37,8,'#1e442844')+path(shell,paint('egg'),'#6d7343',1.5)+deco+oval(-9,-11,7,4,'#ffffffaa',-25)
}
function larva(i){
 const col=['','#857943','#78a138','#7fa647','#857943','#8dbd45','#2e2927','#6c974c','#86af56','#6fa641','#8fad4a','#c88740','#874e38','#87bd46','#b58967','#252b33','#483629','#826648'][i];
 const thorn=[1,4,12,16,17].includes(i),soft=i===6||i===15,gray=[8,10,11,14].includes(i);
 let shape='<defs>'+grad('worm',['#ffffff77',col,col,'#403b27'],true)+'</defs>';
 for(let j=0;j<=11;j++){
   let x=-154+14*j,y=-8-Math.sin(j/11*Math.PI)*(gray?4:10),r=(gray?9:11)+Math.sin(j/11*Math.PI)*(gray?6:4);
   if(!gray&&[1,4,5,6,7,9,10,11].includes(j))shape+=path('M'+x+' '+y+'q2 19 7 18','none','#44381f',5);
   if((soft&&[1,4,9,10].includes(j))||(thorn&&([1,4,17].includes(i)?[1,4,8,10].includes(j):true))){
     const spike=soft?path('M0 1Q-2 -33 -11 -36','none','#252233',3.5):path('M0 0L-6 -22L4 1M-2 -11L-10 -15M-4 -14L1 -19','#5d4332','#462e22',2.8);
     shape+=moved(x,y-r+3,j>7?26:-4,1,spike)
   }
   shape+=oval(x,y,r,r,paint('worm'))+oval(x-3,y-r*.4,5,2,'#ffffff5f',-15);
   if(soft)shape+=path('M'+(x+1)+' '+(y-r+2)+'q-6 8 -1 '+(2*r-4),'none',i===6?'#ffdf57':'#fff2ca',5)+oval(x+5,y+4,3,3,'#d4543e');
   if(i===5||i===16)shape+=path('M'+(x-7)+' '+(y-1)+'h14','none',i===16?'#fa782c':'#fffdea',5)+path('M'+(x-7)+' '+(y+2)+'h14','none','#ac3d34',2);
   if(gray||thorn||i===3)shape+=oval(x+2,y+3,2.7,1.9,'#f2da8c');
 }
 return shape+oval(4,-8,10,11,gray?'#836342':col)+oval(8,-9,1.9,1.9,'#211d17')+path('M10 -1l5 2','none','#41331b',2.5)
}
function pupa(i){
 const branch=path('M-6 40Q141 90 277 61T566 40','none','#6f5338',15)+path('M-6 36Q141 86 277 57T566 36','none','#aa854e',6);
 const g=[2,3,5,8,10,11,14].includes(i),gray=[8,10,11,14].includes(i),metal=[6,15].includes(i),leafP=[1,4,9,12,17].includes(i);
 const col=metal?i===15?['#69562c','#ffd437','#fffdb7','#efb714','#fff49c','#9c6327']:['#546971','#eaebde','#849898','#ffffec','#7b8989']:leafP||gray||i===16?['#71412b','#c08c44','#f3dba0','#93633f','#633d25']:['#246b37','#abd651','#ceed82','#589d43','#255537'];
 const outline=metal?'M0 4Q-9 26 -24 47C-40 85 -30 136 0 136C35 135 40 78 21 44Q7 25 0 4Z':leafP||i===16?'M0 4L-9 25L-31 58L-21 67L-33 79L-25 118L-4 152L15 119L36 105L24 81L34 62L9 37Z':gray?'M0 4C-24 16 -34 42 -25 78C-16 107 14 123 24 85C37 33 13 17 0 4Z':'M0 4Q-17 23 -25 54L-43 63L-27 71L-36 121L-28 114L-11 154L1 138L16 154L26 116L29 83L39 69L21 57Q14 20 0 4Z';
 let bg=branch+moved(440,41,19,.75,path('M0 0Q38 -37 165 33Q96 79 0 0','#508937','#2f6e3a',3))+moved(160,63,156,.72,path('M0 0Q61 -78 199 43Q87 98 0 0','#779f43','#2f6e3a',3));
 if(g)bg=path('M13 300Q250 235 545 248','none','#775237',24)+path('M13 295Q250 230 545 243','none','#b18c5a',5)+moved(170,266,178,.66,path('M0 0Q61 -78 199 43Q87 98 0 0','#b69a4b','#67502a',3));
 if(i===11)bg=path('M282 234Q285 254 288 313','none','#41653e',10)+oval(279,167,82,118,'#557e3a')+oval(279,165,69,107,'#e8af40')+oval(277,166,53,94,'#895523');
 const bug=path(outline,paint('pupa'),'#563f26',2)+seq(5,j=>path('M'+(-6-j*3.4)+' '+(24+j*6)+'q'+(6+j*3.5)+' 8 '+(12+j*7)+' 0','none','#332a1d77',1.6))+path('M-19 58Q-5 101 10 '+(gray?97:125)+'Q5 82 20 58','none','#563f274d',2)+seq(6,j=>oval(-12+6*j,58+4*Math.sin(j/5*Math.PI),metal||gray?2.6:1.7,2.6,metal||gray?'#272225':'#fbe1a3'))+seq(4,j=>oval(-17+10*j,81+j%2*6,metal||gray?3:2,2.6,metal||gray?'#302725':'#865f39'))+(g?path('M-36 2Q-37 102 24 66L44 1','none','#fffcdf',2.6):'');
 return '<defs>'+grad('pupa',col)+'</defs>'+bg+moved(278,g?(i===11?240:256):57,g?168:7,1.28,path('M0 -7V6','none','#776244',4)+bug)
}
function scene(d,p){
 const i=d.id, n=Math.max(0,p-4), food=flowered(i)&&(i!==8||p<4), [ex,ey]=eggAt(i), turns=p===2&&[7,15].includes(i);
 let content=food?petals(i,n):foliage(i,p===2&&[7,15].includes(i),n);
 if(p===8)return svg('0 0 560 330',pupa(i));
 if(p===2)content+=oval(ex,ey,23,23,'#fff4b75f')+moved(ex,ey,0,.42,egg(i));
 if(p===3)content+='<path d="M'+ex+' '+ey+'L278 151" stroke="#fffbe1" stroke-width="5"/>'+oval(280,157,125,125,'#255744a1')+oval(280,150,124,124,'#fffbe8')+oval(280,150,113,113,'#d3eaa1')+moved(280,143,0,2.23,egg(i));
 if(p>=4&&p<=7)content+=moved((food?421:405)-18*n,(food?108:face(i)==='palm'?128:94)+5*n,-7,.68+.29*n,larva(i));
 return svg('0 0 560 330','<g class="'+(turns?'zl-twist':'')+'">'+content+'</g>');
}
const icon=(p)=>svg('0 0 24 24',path(p,'none','currentColor',2));
const book=icon('M3 4Q8 2 12 6Q16 2 21 4V20Q16 18 12 21Q8 18 3 20ZM12 6V21');
const star=icon('M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z');
const redo=icon('M4 4V10H10M4 9A9 9 0 1 1 4 17');
const storageKey='zhongjiao.life.v1';
let dispose;
function destroy(){dispose?.();dispose=null}
function mount(container,plantName='',optionalBugName=''){
 destroy();
 const root=document.createElement('div');root.className='zl-life';container.append(root);
 let progress={},chosen=null,phase=0,grouping=0;
 try{let s=JSON.parse(localStorage.getItem(storageKey));if(s&&typeof s==='object'&&!Array.isArray(s))progress=s}catch{}
 const q=s=>root.querySelector(s), btn=(k,title,cls='',attr='')=>'<button type="button" class="'+cls+'" data-life="'+k+'" '+attr+'>'+title+'</button>';
 const getStage=id=>{let p=progress[id]?.p;return Number.isInteger(p)&&p>=0&&p<=10?p:0};
 function save(){
   const id=chosen.id;
   progress[id]={p:phase,done:phase===10||!!progress[id]?.done,last:Date.now()};
   try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}
 }
 const tags=['跟著飛','看看植物','找卵','卵','幼蟲','幼蟲','幼蟲','幼蟲','蛹','剛羽化','成蝶'];
 const label=d=>d.id===17?'山區延伸':d.id===14||d.id===15||d.id===16?'校園故事':'校樹寄主';
 const done=id=>progress[id]?.done;
 const half=id=>getStage(id)>0&&getStage(id)<10;
 function list(){
   chosen=null;
   const count=data.filter(x=>done(x.id)).length;
   const list=data.filter(d=>grouping===0||grouping===1&&half(d.id)||grouping===2&&label(d)==='校園故事'||grouping===3&&done(d.id));
   const partial=data.filter(d=>half(d.id)).sort((a,b)=>progress[b.id].last-progress[a.id].last)[0];
   root.innerHTML='<div class="zl-index"><div class="zl-intro"><h2>跟著蝴蝶長大</h2><p>點一隻蝶，看看牠在哪裡留下卵。<span>已展翅 '+count+' / '+data.length+'</span></p></div><div class="zl-filters">'+['全部','繼續觀察','校園故事','已展翅'].map((name,i)=>btn('filter'+i,name,grouping===i?'zl-on':'','aria-pressed="'+(grouping===i)+'"')).join('')+(partial&&grouping===0?btn('start'+partial.id,'接著看'+partial.bug,'zl-resume'):'')+'</div><div class="zl-tiles">'+list.map(d=>{
    const state=half(d.id)?'上次在看'+tags[getStage(d.id)]:done(d.id)?'已展翅':label(d);
    return btn('start'+d.id,'<span class="zl-pic">'+art(d.id)+'</span><span class="zl-pair"><b>'+d.bug+'</b><span>'+d.plant+'</span><small>'+state+'</small></span>','zl-tile'+(done(d.id)?' zl-finished':''));
   }).join('')+'</div>'+(list.length?'':'<p class="zl-empty">'+(grouping===3?'還沒有蝴蝶展翅，從一顆小卵開始吧！':'目前沒有觀察到一半的蝴蝶。')+btn('filter0','去看看','zl-action')+'</p>')+'<p class="zl-disclaim">植物來自中角樹籍與校園資料。這裡用插畫模擬牠們的成長，大小與時間已調整。實際出現的蝴蝶要到現場觀察。</p></div>';
 }
 function pick(d){
   chosen=d;phase=getStage(d.id);render();
 }
 function render(advance=false){
   const d=chosen,i=d.id,p=phase,food=flowered(i),bite=i===11?'花苞':i===14?'花朵':'葉子';
   const companions=data.filter(a=>a.plant===d.plant&&a.id!==d.id);
   const same=data.find(a=>a.bug===d.bug&&a.id!==d.id);
   const look=[7,15].includes(i)?'翻到葉背':food?'點開'+d.spot:'靠近'+d.spot;
   const action=['跟牠飛',look,'放大蝶卵','過幾天','咬一口','再咬一口','最後一口','慢慢化蛹','再過一段時間','展開翅膀','再看一次'][p];
   const tale=p===0?'跟著'+d.bug+'，看看牠在'+d.plant+'哪裡停下來。':p===1?'輕輕點一下'+(food?d.spot:'葉子')+'，靠近看看。':p===2?'輕點'+d.spot+'附近的小圓圈，放大看看這顆卵。':p===3?d.egg:p===4?'小幼蟲孵出來了，點一下'+bite+'，讓牠吃第一口。':p<=7?d.larva:p===8?d.pupa:p===9?'蝴蝶鑽出蛹殼了，等翅膀慢慢展開、變硬，就能起飛。':d.adult;
   const active=p<=3?0:p<=7?1:p===8?2:3;
   const more=i===10?km:i===14?school+'184/154710040.pdf#page=7':i===15?school+'134/498371867.pdf#page=4':i===16?school+'184/154710040.pdf#page=8':'';
   const link=(href,n)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+n+'</a>';
   const illustration=p===0||p>=9?adult(i):scene(d,p);
   let alternate='';
   if(companions.length)alternate=btn('start'+companions[0].id,'也看'+companions[0].bug,'zl-sibling');
   else if(same&&p===10)alternate=btn('start'+same.id,'牠也吃'+same.plant,'zl-sibling');
   root.innerHTML='<div class="zl-frame"><header class="zl-head">'+btn('back',book+'<span>選蝴蝶</span>','zl-back','aria-label="選蝴蝶"')+'<h2>'+d.plant+' <i>和</i> '+d.bug+'</h2>'+alternate+'</header><div class="zl-steps" aria-label="成長過程">'+['卵','幼蟲','蛹','成蝶'].map((name,j)=>btn('jump'+j,name,(j===active?'zl-active':j<active?'zl-seen':''),j>active?'disabled':j===active?'aria-current="step"':'')).join('')+'</div><div class="zl-field">'+btn(p===10?'again':'step',illustration+(p===2?'<span class="zl-beacon" style="left:'+eggAt(i)[0]/5.6+'%;top:'+eggAt(i)[1]/3.3+'%"></span>':'')+(p===10?'<span class="zl-sparks">'+seq(8,j=>'<i style="--n:'+j+'">'+star+'</i>')+'</span>':''),'zl-drawing zl-phase'+p+(advance?' zl-anim':''),'aria-label="'+action+'，'+d.bug+'"')+'</div><footer class="zl-foot"><div class="zl-copy" aria-live="polite"><p><strong>'+(p===10?'展翅成功！':p===3?'發現蝶卵！':p===8?'變成蛹了！':'')+'</strong>'+tale+'</p>'+(d.note?'<small>'+d.note+'</small>':'')+'</div><div class="zl-control">'+btn(p===10?'again':'step',(p===10?redo:'')+action,'zl-action')+(p===10?btn('back','換一隻蝶','zl-sibling'):'')+'</div><div class="zl-info">'+label(d)+' · 模擬觀察　'+link(d.source,'蝴蝶資料')+(more?'　'+link(more,i===10?'成長資料':'中角紀錄'):'')+'</div></footer></div>';
 }
 root.addEventListener('click',event=>{
   const b=event.target.closest('[data-life]');if(!b||b.disabled)return;
   const k=b.dataset.life,keyboard=event.detail===0;
   if(k==='back'){if(grouping===1&&phase===10)grouping=0;list()}
   else if(k.startsWith('filter')){grouping=+k.slice(6);list()}
   else if(k.startsWith('start'))pick(data.find(d=>d.id===+k.slice(5)));
   else if(chosen){
     if(k==='again')phase=0;
     else if(k==='step')phase=Math.min(10,phase+1);
     else if(k.startsWith('jump'))phase=[1,4,8,9][+k.slice(4)];
     if(phase===3&&ways[chosen.id])window.saveFind?.('egg'+ways[chosen.id]);
     if(phase===10)window.saveFind?.('life');
     save();render(true)
   }
   if(keyboard)q(chosen?'.zl-action':'.zl-on')?.focus({preventScroll:true})
 });
 dispose=()=>root.remove();
 const pn=String(plantName||'').replace(/菫/g,'堇'),bn=String(optionalBugName||'');
 const candidates=pn?data.filter(d=>d.plant===pn):data;
 const match=bn?candidates.find(d=>d.bug===bn):pn?candidates[0]:null;
 if(match)pick(match);else list();
}
window.ZJlife={mount,destroy,art};
})();
