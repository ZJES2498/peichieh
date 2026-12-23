/* 校樹資料來自教育部校園樹木資訊平臺，校園配置為示意。 */
(()=>{
'use strict';
const species = {
 "榕樹":[
  "榕樹",
  "從樹枝垂下來的長鬍鬚，叫做「氣生根」。榕樹的小花躲在圓圓的花托裡，從外面看不見。",
  "抬頭找找榕樹的鬍鬚，再順著它往下看，哪幾條已經碰到地面了？",
  "https://www.mcc.gov.tw/mcct/index.php?category=8"
 ],
 "茄冬":[
  "茄冬／重陽木",
  "茄苳又叫重陽木。一根葉柄頂端有三片小葉，這叫「三出複葉」。果實成熟時，像迷你葡萄一串串掛在枝頭。",
  "用眼睛沿著三片小葉往回找，看看它們在哪裡會合。",
  "https://www.ntsec.gov.tw/article/detail.aspx?a=1472"
 ],
 "山欖":[
  "山欖／樹青",
  "山欖常生長在臺灣海邊。它的葉子正面是綠色，背面帶點銀光，有些葉尖還凹了一小口。",
  "找一片落葉，畫出葉尖的形狀。換一片看看，兩片一樣嗎？",
  "https://theme.forest.gov.tw/forestplant/info/000120"
 ],
 "黃椰子":[
  "黃椰子",
  "帶著黃色的莖一叢一叢地長，一節一節像竹竿。長長的葉子向外彎，兩側排滿細長的小葉。",
  "從地面往上找，數一數同一叢裡有幾根莖，再看看莖上的圓環。",
  "https://cptfri.tfri.gov.tw/view.php?id=13230&subtheme=&theme=plants"
 ],
 "琉球女貞":[
  "琉球女貞／日本女貞",
  "琉球女貞的葉子厚厚的，形狀像橢圓。中間的葉脈在正面凹下去，在背面凸起來。小白花還帶著淡淡的香氣。",
  "找一片落葉，從側面看葉子中央。翻面後，原來的小凹溝變成了什麼？",
  "https://www.tydares.gov.tw/ws.php?id=8706&print=Y"
 ],
 "銀葉樹":[
  "銀葉樹",
  "葉背密密的小鱗片，讓銀葉樹閃著銀白色的光。它的果實很輕，能跟著海水漂到遠方。",
  "等一陣風吹過，看看葉子的哪一面翻過來時，樹枝上的葉子突然亮了起來。",
  "https://theme.forest.gov.tw/forestplant/info/000095"
 ],
 "食茱萸":[
  "食茱萸／刺楤／紅刺楤",
  "食茱萸的嫩枝上有許多尖刺。一片大葉子由許多小葉組成，小葉中央的粗葉脈上也可能有刺。",
  "站在步道上，用相機放大枝條。找找小葉排成幾對，手和臉都要離尖刺遠一點。",
  "https://kmweb.moa.gov.tw/subject/subject.php?id=17985"
 ],
 "龍柏":[
  "龍柏",
  "枝條彎彎地向上盤旋，像一條往上爬的龍。它有兩種葉子，有的像小鱗片，有的像細針。",
  "先從遠處看整棵樹的樣子，再走近看小枝。你能找到幾種形狀的葉子？",
  "https://www.tydares.gov.tw/ws.php?id=8628"
 ],
 "苦楝":[
  "苦楝",
  "春天，枝頭冒出新葉，也開出帶香氣的粉紫色小花。橢圓形的果實成熟後會變黃。樹皮和果實都有毒。",
  "站在步道上，看看樹上有哪些顏色。記下日期，下次來比一比。只看不摘，也不入口。",
  "https://web.wra.gov.tw/wrasbtrip/News_Content.aspx?n=9503&s=71226"
 ],
 "海南菜豆樹":[
  "海南菜豆樹／旺財樹／海南山菜豆",
  "海南菜豆樹的葉子邊緣像小波浪。細長的果實像一條條菜豆，有的能長到四十公分。",
  "用手指在空中沿著葉子邊緣慢慢畫一次，看看要轉幾個彎。",
  "https://www.future.url.tw/plant/view/268"
 ],
 "水黃皮":[
  "水黃皮",
  "一片葉子通常由 5 到 7 片小葉組成。扁扁的豆莢能浮在水上，帶著種子去旅行。",
  "沿著葉子中間的細長軸線往前數，找找哪片小葉沒有配對。",
  "https://www.taroko.gov.tw/ch/titlelist/conservation-work/3130"
 ],
 "紅楠":[
  "紅楠／豬腳楠",
  "紅楠剛冒出的芽和新葉常常是紅色的。等果實熟了，鮮紅的果梗上會掛著紫黑色的小果子。",
  "從枝條最前端往回看，找出最嫩的葉子。它和後面的葉子顏色一樣嗎？",
  "https://www.mdares.gov.tw/ws.php?id=5583"
 ],
 "小葉桑":[
  "小葉桑",
  "葉緣有一排細細的鋸齒。小樹的新枝上，有些葉子還會裂出深深的缺口，好像換了造型。",
  "找兩片輪廓不同的葉子，用手指在空中描一遍，比比看哪裡不一樣。",
  "https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=2249"
 ],
 "海桐":[
  "海桐",
  "海桐的葉子密密地長在枝條末端。花有五片花瓣，剛開時是白色，過一陣子會漸漸變黃。",
  "先找出葉子最密的地方。碰上花季時，看看同一枝上能不能找到兩種顏色的花。",
  "https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=2299"
 ],
 "光蠟樹":[
  "光蠟樹／白蠟樹／白雞油",
  "灰褐色的樹皮會一片片剝落，留下像雲朵的斑紋。細長的果實帶著薄薄的翅膀，叫作「翅果」。",
  "找找樹幹上的雲朵圖案，挑一朵畫下來，請同學猜它在哪裡。",
  "https://kmweb.moa.gov.tw/subject/subject.php?id=27028"
 ],
 "山櫻花":[
  "山櫻花",
  "一朵朵紫紅色的花，像小小的鈴鐺。等到果實轉紅，還可能有鳥兒飛來吃果子。",
  "開花時站在樹旁，看看這些小鈴鐺的開口大多朝哪裡。",
  "https://nativetree.forest.gov.tw/tree/Info/461cb462f46349aea4fb6b6c9de1bb5b"
 ],
 "錫蘭饅頭果":[
  "錫蘭饅頭果",
  "葉子背面是灰綠色，靠近葉柄的地方有點歪。橘色的果實扁扁圓圓，像個小饅頭。",
  "找一片落葉，沿著中間的葉脈看，左右兩邊從同樣的高度開始嗎？",
  "https://tpbg.tfri.gov.tw/mobile/plant.php?rid=132"
 ],
 "錫蘭橄欖":[
  "錫蘭橄欖／橄欖樹",
  "橢圓形的葉子邊緣有一排小鋸齒。白色花瓣的末端分成一絲一絲，像剪成細條的白紙。",
  "把落葉放在淺色的紙上，沿著葉邊畫出三個小鋸齒。",
  "https://memorial-tree.tycg.gov.tw/species/6"
 ],
 "臭娘子":[
  "臭娘子",
  "臭娘子的葉子有股很重的氣味。它會開淡綠白色的小花，果實像暗紫色的小圓珠。",
  "讓葉子好好留在樹上。看看枝條兩側，哪兩片葉子剛好面對面？",
  "https://cptfri.tfri.gov.tw/view.php?font-size=l&id=13250&subtheme=&theme=plants"
 ],
 "桃樹":[
  "桃樹／桃子",
  "桃樹的葉子又細又長，邊緣有一排小鋸齒。桃花的花梗很短，看起來像是直接貼在枝條上。",
  "挑一段樹枝畫下來。今天能看到葉子、花苞、花，還是果實？下個月再來比一比。",
  "https://www.future.url.tw/plant/view/399"
 ],
 "青楓":[
  "青楓",
  "青楓的葉子像張開的手掌，兩片葉子在枝條上面對面生長。它的果實還長著一對小翅膀。",
  "把手掌張開，對著一片青楓葉。從葉柄往外數，這片葉子伸出幾根「手指」？",
  "https://theme.forest.gov.tw/forestplant/Info/000043"
 ],
 "黑板樹":[
  "黑板樹",
  "好幾片葉子從枝條的同一處向外長，圍成一圈，叫作「輪生」。細長的果實垂下來，像一條條麵。",
  "抬頭找一圈完整的葉子，選一片當起點，繞一圈數數看。",
  "https://www.mdares.gov.tw/ws.php?id=5542&print=Y"
 ],
 "海檬果":[
  "海檬果",
  "葉子聚在枝條末端，白花中央透著淡紅色。果實成熟時會變成暗紅色。海檬果整株有毒。",
  "站在步道上看，哪根樹枝的末端最像一束綠色花束？枝葉和落果都不要碰。",
  "https://www.mdares.gov.tw/theme_data.php?id=29&theme=plant"
 ],
 "魚木":[
  "魚木",
  "圖鑑裡的魚木，一根長葉柄頂端有三片小葉。白色或淡黃色的花裡，暗紅色的雄蕊伸得很長。",
  "中角這棵樹的身分還要再確認。拍下整片葉子，有花也拍下來，比一比和圖鑑哪裡像。",
  "https://theme.forest.gov.tw/forestplant/Info/000085"
 ],
 "穗花棋盤腳":[
  "穗花棋盤腳／水茄苳",
  "金山海邊也能見到它。整串花從枝頭垂下，夜裡開花，露出淡紅色的細長花蕊。第二天清晨，花朵就會掉落。",
  "夏天早上到樹下看看，有沒有像小粉撲的落花？再抬頭找找花串。",
  "https://www.taiwan.nps.gov.tw/home/zh-tw/eco-gallery/21648"
 ],
 "厚葉石斑木":[
  "厚葉石斑木／革葉石斑木",
  "這種灌木在臺灣海邊也看得到。它的葉片厚實，像皮革一樣，春天會開出一簇簇白花。",
  "沿著一根小樹枝從下往上看，葉子都長在同一邊，還是左右錯開？",
  "https://nativetree.forest.gov.tw/tree/Info/f6bb352bf8bc4f7fb42b3578f806dafb"
 ],
 "山黃梔":[
  "山黃梔／梔子花",
  "白色的梔子花香氣濃。枝條上的葉子常常兩兩相對，像一雙雙張開的手。",
  "沿著一根小枝往上看，數一數有幾對葉子面對面。",
  "https://hctbg.tfri.gov.tw/view.php?id=3664&subtheme=&theme=plants"
 ],
 "七里香":[
  "七里香／月橘",
  "白色小花有五片花瓣，香氣很濃。花謝後長出綠果子，熟了就變成橘紅色。",
  "開花時，選一小簇花看一分鐘。記下有沒有昆蟲停在花上。",
  "https://www.ntsec.gov.tw/article/detail.aspx?a=1458"
 ],
 "雀榕":[
  "雀榕／鳥榕",
  "雀榕的小果子能長在樹枝上，也能直接長在樹幹上。果子熟了會變成淡紅色，表面還有小斑點。",
  "從樹幹一路往上看。找到果子時，記下它長在樹幹上，還是樹枝上。",
  "https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=2315"
 ],
 "山黃麻":[
  "山黃麻",
  "山黃麻的葉尖細細的，葉邊排著小鋸齒。翻看落葉，還能看到葉背披著灰白色的細毛。",
  "用放大鏡看看落葉邊緣，挑三個相連的小鋸齒，把它們畫下來。",
  "https://hctbg.tfri.gov.tw/view.php?id=3799&subtheme=&theme=plants"
 ],
 "火筒樹":[
  "火筒樹",
  "新長的葉子鮮紅，長大後轉成深綠色。果實也會換色，從紅色變成黑色。",
  "找找看，今天枝頭有紅色嗎？如果有，那是展開的嫩葉，還是圓圓的果實？",
  "https://www.ntsec.gov.tw/article/detail.aspx?a=1460&print=1"
 ]
};
const raw = [
[126898,"榕樹",121.630824,25.239779,"B0028108-6025-457F-9804-2CE4A349C504.jpg"],
[126905,"茄冬",121.629895,25.24009,"image.jpg"],
[126910,"榕樹",121.630775,25.239741,"253FF978-687C-416A-B286-77F0B6DB3613.jpg"],
[126913,"榕樹",121.630757,25.239725,"DA4346FA-D8E5-4306-BA7B-2E84B69F4195.jpg"],
[126916,"榕樹",121.630738,25.239707,"007CDD4C-E034-40B0-A6CD-6421E7B4CD52.jpg"],
[126921,"榕樹",121.630716,25.239689,"78596BA7-F281-4121-8CE4-9B8526085B0E.jpg"],
[126941,"茄冬",121.629863,25.240122,"image.jpg"],
[126944,"山欖",121.630591,25.240032,"P_20210507_111454_vHDR_Auto_HP.jpg"],
[126946,"黃椰子",121.62985,25.240116,"image.jpg"],
[126950,"琉球女貞",121.629839,25.240108,"image.jpg"],
[126953,"榕樹",121.62981,25.240069,"image.jpg"],
[126956,"銀葉樹",121.630578,25.240042,"P_20210507_111849_vHDR_Auto_HP.jpg","P_20210507_111505_vHDR_Auto_HP.jpg"],
[126959,"食茱萸",121.630754,25.23984,"C6F97AD8-0E73-4B16-A2C1-F2F597FD45E0.jpg"],
[126960,"銀葉樹",121.630567,25.240053,"P_20210507_111834_vHDR_Auto.jpg","P_20210507_111511_vHDR_Auto_HP.jpg"],
[126961,"龍柏",121.630741,25.239824,"DDFC01BC-0C25-4793-89E9-665073449BB9.jpg"],
[126966,"苦楝",121.629924,25.240214,"image.jpg"],
[126970,"榕樹",121.630435,25.240158,"P_20210507_112531_vHDR_Auto_HP.jpg"],
[126975,"榕樹",121.630472,25.240132,"P_20210507_112523_vHDR_Auto_HP.jpg"],
[126978,"茄冬",121.6299,25.240192,"image.jpg"],
[126979,"海南菜豆樹",121.630657,25.239744,"26F710AF-FFBD-423E-AB77-199A5B2ED279.jpg"],
[126980,"榕樹",121.630512,25.240098,"P_20210507_111939_vHDR_Auto_HP.jpg"],
[126981,"茄冬",121.629887,25.240169,"image.jpg"],
[126986,"水黃皮",121.630541,25.240076,"P_20210507_111928_vHDR_Auto_HP.jpg"],
[126987,"茄冬",121.629875,25.240151,"image.jpg"],
[126988,"水黃皮",121.630492,25.240117,"P_20210507_112515_vHDR_Auto_HP.jpg"],
[126990,"紅楠",121.629866,25.240152,"image.jpg"],
[126995,"榕樹",121.630102,25.240351,"image.jpg"],
[126999,"榕樹",121.630654,25.239644,"4CC18D24-FF1A-4C51-8DA5-E986A5A5F190.jpg"],
[127000,"水黃皮",121.63015,25.24041,"image.jpg"],
[127004,"榕樹",121.630643,25.239626,"2E7B8EDB-22B2-4F7F-B5F1-668644835B65.jpg"],
[127007,"茄冬",121.630133,25.240398,"image.jpg"],
[127009,"榕樹",121.630374,25.240208,"P_20210507_113005_vHDR_Auto_HP.jpg"],
[127010,"榕樹",121.630564,25.239558,"A3346CB0-A5B5-4B44-973E-70347681E247.jpg"],
[127012,"茄冬",121.630118,25.240379,"image.jpg"],
[127013,"榕樹",121.630328,25.240254,"P_20210507_113030_vHDR_Auto_HP.jpg"],
[127017,"榕樹",121.630551,25.239547,"20208D7B-73FF-4CCB-9312-965D00936B57.jpg"],
[127018,"水黃皮",121.630351,25.240233,"P_20210507_113013_vHDR_Auto_HP.jpg"],
[127019,"小葉桑",121.630129,25.24028,"image.jpg"],
[127021,"榕樹",121.630496,25.2395,"9567E811-F128-48C2-8783-F21069101DEF.jpg"],
[127022,"水黃皮",121.630307,25.240275,"P_20210507_113039_vHDR_Auto_HP.jpg"],
[127026,"海桐",121.630108,25.240292,"image.jpg"],
[127046,"光蠟樹",121.630083,25.240284,"image.jpg"],
[127051,"水黃皮",121.630274,25.240309,"P_20210507_113431_vHDR_Auto_HP.jpg"],
[127055,"山櫻花",121.630024,25.240325,"image.jpg"],
[127071,"錫蘭饅頭果",121.630257,25.240326,"P_20210507_113910_vHDR_Auto_HP.jpg"],
[127073,"錫蘭橄欖",121.630258,25.240368,"P_20210507_113940_vHDR_Auto.jpg"],
[127077,"山櫻花",121.630272,25.240357,"P_20210507_114010_vHDR_Auto_HP.jpg"],
[127078,"臭娘子",121.630039,25.24028,"image.jpg"],
[127081,"山櫻花",121.63003,25.240269,"image.jpg"],
[127084,"茄冬",121.630004,25.240254,"image.jpg"],
[127086,"桃樹",121.630194,25.239561,"6C35A705-3987-4645-8DD3-410CB1729BF7.jpg"],
[127090,"小葉桑",121.630287,25.240345,"P_20210507_114453_vHDR_Auto_HP.jpg"],
[127092,"小葉桑",121.630299,25.240335,"P_20210507_114506_vHDR_Auto_HP.jpg"],
[127093,"青楓",121.630104,25.239633,"634E115B-BEF6-4363-967E-A1037F84C7B7.jpg"],
[127103,"紅楠",121.630062,25.239671,"C97D38C5-BB85-4222-B593-946B3580835B.jpg"],
[127108,"山櫻花",121.630046,25.239713,"D5010723-EF4F-41A1-8F6A-AAD0EBEABBCE.jpg"],
[127111,"榕樹",121.630026,25.239701,"E006DE44-78B5-4452-B861-883F63D1F575.jpg"],
[127116,"黑板樹",121.629946,25.239745,"FEF9F6DC-3932-4B82-8E0D-6735C8C17A8B.jpg"],
[127147,"榕樹",121.630972,25.240226,"image.jpg"],
[127152,"榕樹",121.630963,25.240219,"image.jpg"],
[127153,"水黃皮",121.631047,25.240129,"5AB9CE2D-4191-4310-9669-AC2F60D1FF35.jpg"],
[127154,"榕樹",121.630956,25.240213,"image.jpg"],
[127158,"榕樹",121.630946,25.240203,"image.jpg"],
[127160,"榕樹",121.630938,25.240196,"image.jpg"],
[127161,"水黃皮",121.631078,25.240138,"91ECAC8A-4FDB-4C44-87D5-FD49590D7DF9.jpg"],
[127163,"水黃皮",121.631539,25.240237,"P_20210507_120337_vHDR_Auto_HP.jpg"],
[127164,"榕樹",121.630932,25.240189,"image.jpg"],
[127165,"榕樹",121.630921,25.240179,"image.jpg"],
[127166,"水黃皮",121.631099,25.240133,"FAC07B69-C948-4703-8D9A-E68BB24D113D.jpg"],
[127169,"榕樹",121.630912,25.240172,"image.jpg"],
[127170,"水黃皮",121.631141,25.240099,"BE0B2A51-2E58-4EE5-8ABC-FE5CA4899709.jpg"],
[127172,"水黃皮",121.631447,25.240086,"P_20210507_120429_vHDR_Auto_HP.jpg"],
[127173,"水黃皮",121.631158,25.240083,"0889C0B2-692A-4B05-A89A-9177BCF0F56D.jpg"],
[127174,"水黃皮",121.631178,25.240071,"6BB73CAF-9AA4-4004-972E-6483C20C74A3.jpg"],
[127175,"海檬果",121.63146,25.240125,"P_20210507_120407_vHDR_Auto_HP.jpg"],
[127178,"水黃皮",121.631484,25.240161,"P_20210507_120358_vHDR_Auto_HP.jpg"],
[127180,"水黃皮",121.631505,25.240192,"P_20210507_120348_vHDR_Auto_HP.jpg"],
[127181,"水黃皮",121.630887,25.240075,"image.jpg"],
[127184,"小葉桑",121.631524,25.240218,"P_20210507_120343_vHDR_Auto_HP.jpg"],
[127185,"水黃皮",121.630904,25.240086,"image.jpg"],
[127187,"魚木",121.630934,25.240103,"image.jpg"],
[127194,"水黃皮",121.630958,25.240094,"image.jpg"],
[127196,"茄冬",121.63104,25.240075,"D2D93C66-2E1E-448C-B258-3DDBC34790D8.jpg"],
[127198,"穗花棋盤腳",121.630984,25.240089,"image.jpg"],
[127200,"穗花棋盤腳",121.630976,25.24008,"image.jpg"],
[127202,"穗花棋盤腳",121.630966,25.240071,"image.jpg"],
[127203,"穗花棋盤腳",121.630968,25.240059,"image.jpg"],
[127205,"小葉桑",121.631263,25.240027,"P_20210507_121829_vHDR_Auto_HP.jpg"],
[127206,"穗花棋盤腳",121.630964,25.240042,"image.jpg"],
[127209,"山欖",121.631145,25.240007,"D14F1E1B-6336-441A-A765-D790B91DB405.jpg"],
[127210,"厚葉石斑木",121.631254,25.240037,"P_20210507_121838_vHDR_Auto_HP.jpg"],
[127211,"水黃皮",121.631118,25.240001,"74BBB595-8BDC-4D50-B88B-EE3486B3E879.jpg"],
[127213,"山黃梔",121.630949,25.240065,"image.jpg"],
[127214,"水黃皮",121.631279,25.240033,"P_20210507_121756_vHDR_Auto.jpg"],
[127216,"七里香",121.630965,25.240092,"image.jpg"],
[127217,"苦楝",121.631298,25.240046,"P_20210507_121750_vHDR_Auto_HP.jpg"],
[127221,"榕樹",121.631315,25.24004,"P_20210507_121735_vHDR_Auto_HP.jpg"],
[127222,"水黃皮",121.630917,25.240035,"image.jpg"],
[127226,"雀榕",121.631328,25.240056,"P_20210507_121724_vHDR_Auto_HP.jpg"],
[127229,"水黃皮",121.630951,25.239998,"image.jpg"],
[127230,"水黃皮",121.63106,25.239991,"161A12E4-37C7-40B2-85D6-8CE398878C8E.jpg"],
[127231,"雀榕",121.631345,25.240051,"P_20210507_121705_vHDR_Auto_HP.jpg"],
[127233,"水黃皮",121.630967,25.239973,"image.jpg"],
[127236,"海檬果",121.631423,25.24006,"P_20210507_120433_vHDR_Auto_HP.jpg"],
[127237,"小葉桑",121.631049,25.239987,"914B5440-64B4-484E-8130-2C660C7BB13A.jpg"],
[127238,"水黃皮",121.631405,25.240055,"P_20210507_120438_vHDR_Auto_HP.jpg"],
[127240,"山黃麻",121.631032,25.239983,"EED1D9B7-CC2F-4463-AE85-51A076135650.jpg"],
[127241,"海檬果",121.631388,25.240055,"P_20210507_120449_vHDR_Auto_HP.jpg"],
[127242,"水黃皮",121.630997,25.23998,"8318300D-08FA-4B65-90C4-5B42B2E417EE.jpg"],
[127243,"水黃皮",121.631376,25.240054,"P_20210507_121638_vHDR_Auto_HP.jpg"],
[127244,"水黃皮",121.631025,25.240034,"image.jpg"],
[127246,"紅楠",121.631035,25.239995,"E3D24337-AC47-4B9E-960D-6D8832E1CDAA.jpg"],
[127253,"雀榕",121.631361,25.240051,"P_20210507_121643_vHDR_Auto.jpg"],
[127256,"厚葉石斑木",121.631269,25.240044,"P_20210507_121815_vHDR_Auto_HP.jpg"],
[127259,"厚葉石斑木",121.631062,25.240009,"1E5C18DC-4502-4446-896D-37C42FF39CC0.jpg"],
[127264,"小葉桑",121.631045,25.240007,"E9AEB09C-ACFB-4BE6-AE9D-098F730A2BC4.jpg","58AE1A90-F254-4DFA-9183-432A0DDE2086.jpg"],
[127267,"厚葉石斑木",121.631037,25.240013,"F9637E01-617A-4C79-851D-4D87D375E15E.jpg"],
[127269,"青楓",121.631319,25.24012,"P_20210507_123209_vHDR_Auto.jpg"],
[127270,"食茱萸",121.631229,25.240038,"image.jpg"],
[127273,"苦楝",121.631307,25.240111,"P_20210507_123215_vHDR_Auto_HP.jpg"],
[127274,"水黃皮",121.631296,25.240102,"P_20210507_123220_vHDR_Auto.jpg"],
[127282,"水黃皮",121.631235,25.240024,"P_20210507_123653_vHDR_Auto_HP.jpg"],
[127286,"厚葉石斑木",121.631242,25.240036,"P_20210507_123639_vHDR_Auto_HP.jpg"],
[127288,"小葉桑",121.631217,25.240021,"P_20210507_123700_vHDR_Auto_HP.jpg"],
[127290,"山黃麻",121.631199,25.240018,"P_20210507_123753_vHDR_Auto.jpg"],
[127293,"厚葉石斑木",121.631056,25.24001,"48300067-31E1-4204-ABFC-1281ACA7B34F.jpg"],
[127295,"厚葉石斑木",121.631032,25.24001,"29B677C4-814B-4286-8254-FE8478D33042.jpg"],
[127297,"厚葉石斑木",121.631045,25.240018,"E7F29CB4-B8B3-4E70-8D03-0F131A085F51.jpg"],
[127301,"厚葉石斑木",121.631223,25.240036,"P_20210507_124142_vHDR_Auto_HP.jpg"],
[127303,"厚葉石斑木",121.631218,25.240035,"P_20210507_124151_vHDR_Auto_HP.jpg"],
[127305,"厚葉石斑木",121.631213,25.240034,"P_20210507_124212_vHDR_Auto_HP.jpg"],
[127306,"厚葉石斑木",121.631208,25.240034,"P_20210507_124215_vHDR_Auto_HP.jpg"],
[127309,"厚葉石斑木",121.631203,25.240033,"P_20210507_124231_vHDR_Auto_HP.jpg"],
[127311,"厚葉石斑木",121.631198,25.240033,"P_20210507_124236_vHDR_Auto_HP.jpg"],
[127315,"厚葉石斑木",121.631193,25.240032,"P_20210507_124242_vHDR_Auto_HP.jpg"],
[127317,"厚葉石斑木",121.631189,25.240032,"P_20210507_124248_vHDR_Auto_HP.jpg"],
[127319,"厚葉石斑木",121.631185,25.240032,"P_20210507_124252_vHDR_Auto_HP.jpg"],
[127322,"厚葉石斑木",121.63118,25.240032,"P_20210507_124256_vHDR_Auto_HP.jpg"],
[127323,"厚葉石斑木",121.631176,25.240031,"P_20210507_124301_vHDR_Auto_HP.jpg"],
[841484,"火筒樹",121.630532,25.240038,"80fb55b9712248d996ab.jpg"]];
const moe='https://edutreemap.moe.edu.tw/';
const unit=256*2**19;
const mercY=lat=>(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*unit/2;
const refLat=mercY(25.240076), refLon=unit*(121.630541/360+.5);
const all=raw.map(([id,n,lon,lat,...files])=>{
  const [aliases,intro,watch,source]=species[n];
  const pics=files.map(file=>moe+'manager_site/Trees//uploads/'+id+'/'+file);
  return {id,n,lon,lat,pics,aliases,intro,watch,source,tag:'014664-0'+id,src:moe+'trees/#/Map?no='+id,
    x:653+(lon-121.630541)*unit/360, y:436+mercY(lat)-refLat };
});
const lookup=new Map(all.map(t=>[t.id,t]));
const names=Object.keys(species).sort((a,b)=>all.filter(t=>t.n===b).length-all.filter(t=>t.n===a).length);
const shapes={
 leaf:'M4 18C0 4 12 7 20 3Q21 21 7 19M3 22 15 10',
 locate:'M2 12H7M17 12H22M12 2V7M12 17V22M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
 minus:'M5 12H19',plus:'M5 12H19M12 5V19',reset:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
 x:'M6 6L18 18M6 18L18 6',
 list:'M9 6H21M9 12H21M9 18H21M3 6H4M3 12H4M3 18H4',
 layers:'M2 8L12 3L22 8L12 13ZM2 12L12 17L22 12M2 16L12 21L22 16'
};
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[n]+'"/></svg>';
const tool=(cmd,shape,label)=>'<button type="button" data-zt="'+cmd+'" title="'+label+'" aria-label="'+label+'">'+icon(shape)+'</button>';
const clamp=(v,lo,hi)=>Math.min(Math.max(lo,v),hi);
const idOf=v=>Number(String(v).split('-').pop());
let dispose=null;
function destroy(){if(dispose){dispose();dispose=null}}
function mount(container,selectedId){
 destroy();
 const root=document.createElement('section');
 root.className='zt-atlas';root.setAttribute('aria-label','校樹定位');
 root.innerHTML=`
  <div class="zt-pan" tabindex="0" role="group" aria-label="校樹地圖，方向鍵移動，加減鍵縮放">
   <div class="zt-ground">
    <img class="zt-diagram" src="campusBG.svg" alt="" draggable="false">
    <div class="zt-tiles"></div>
   </div>
   <div class="zt-labels"></div>
   <div class="zt-dots"></div>
  </div>
  <div class="zt-search">
   <div class="zt-box">${icon('search')}<input aria-label="搜尋樹名、別名或樹號" placeholder="搜尋樹名、別名或樹號" autocomplete="off" inputmode="search" type="text" maxlength="60">
    ${tool('clear','x','清除搜尋')}${tool('list','list','瀏覽全校樹種')}</div>
   <div class="zt-results" hidden></div>
   <div class="zt-filter" hidden></div>
  </div>
  <div class="zt-tools">
   ${tool('plus','plus','放大地圖')}${tool('minus','minus','縮小地圖')}${tool('fit','reset','顯示全校')}${tool('sat','layers','切換航照與示意圖')}
  </div>
  <div class="zt-info"><strong>校樹定位</strong><small>31 種・140 棵</small><span>點數字放大，點葉子看照片</span></div>
  <div class="zt-credit"><span class="zt-source" role="status">校園示意圖・教育部樹籍</span><span class="zt-scale"></span></div>`;
 container.append(root);
 const q=s=>root.querySelector(s),pad=q('.zt-pan'),world=q('.zt-ground'),dots=q('.zt-dots'),labels=q('.zt-labels'),
  search=q('.zt-search'),input=q('input'),results=q('.zt-results'),filter=q('.zt-filter'),tiles=q('.zt-tiles'),
  source=q('.zt-source'),scale=q('.zt-scale'),clear=q('[data-zt=clear]'),list=q('[data-zt=list]'),sat=q('[data-zt=sat]');
 let focus=lookup.get(idOf(selectedId)), visible=all, mode='',width=0,height=0,
  cam={x:686,y:459,z:1},fitZ=1,minZ=1,raf=0,dirty=0,groups=[],lastKey='',layer=0,requested=false;
 const selected=()=>focus&&visible.includes(focus);
 const toScreen=p=>({x:(p.x-cam.x)*cam.z+width/2,y:(p.y-cam.y)*cam.z+height/2});
 const maxZ=44;
 const center=()=>({x:686,y:458,z:fitZ});
 function fit(){
  const w=pad.clientWidth,h=pad.clientHeight;
  if(!w||!h)return;
  let first=!width,old=fitZ;
  width=w;height=h;
  fitZ=Math.max(.18,Math.min((w-(w<600?38:105))/746,(h-(h<470?84:154))/509));
  minZ=fitZ;
  if(first&&focus) cam={x:focus.x,y:focus.y,z:Math.min(maxZ,Math.max(fitZ*3.6,3.4))};
  else if(first||cam.z<=old*1.02)cam=center();
  else cam.z=clamp(cam.z*fitZ/old,fitZ,maxZ);
  render()
 }
 function clampCamera(){
  cam.z=clamp(cam.z,minZ,maxZ);
  cam.x=clamp(cam.x,320,1050);cam.y=clamp(cam.y,205,716)
 }
 // Pairwise clustering in screen space preserves exact positions when zoomed in.
 function regroup(){
  const radius=cam.z<fitZ*1.45?(width<560?57:74):cam.z<fitZ*3?53:45;
  const key=[visible.length,focus?.id,cam.z.toFixed(3),radius,mode].join(':');if(lastKey===key)return;
  lastKey=key;
  const lim=(radius/cam.z)**2;
  groups=visible.map(t=>({x:t.x,y:t.y,items:[t],active:focus===t}));
  while(true){
   let best=lim, ia=-1,ib=-1;
   for(let i=0;i<groups.length;i++){
    const a=groups[i];
    for(let j=i+1;j<groups.length;j++){
     const b=groups[j],d=(a.x-b.x)**2+(a.y-b.y)**2;
     if(d<best){best=d;ia=i;ib=j}
    }
   }
   if(ia<0)break;
   const a=groups[ia],b=groups[ib],count=a.items.length+b.items.length;
   a.active=a.active||b.active;
   a.x=a.active?focus.x:(a.x*a.items.length+b.x*b.items.length)/count;
   a.y=a.active?focus.y:(a.y*a.items.length+b.y*b.items.length)/count;
   a.items.push(...b.items);groups.splice(ib,1);
  }
 }
 function render(){
  if(!width)return;
  clampCamera();regroup();
  world.style.transform='translate('+(width/2-cam.x*cam.z)+'px,'+(height/2-cam.y*cam.z)+'px) scale('+cam.z+')';
  const m=[100,50,20,10,5,2,1,.5,.25].find(v=>v*3.702*cam.z<=70)||.25;
  scale.style.width=(m*3.702*cam.z)+'px';scale.textContent=m+' m';
  q('[data-zt=minus]').disabled=cam.z<=fitZ+.0001;q('[data-zt=plus]').disabled=cam.z>=maxZ-.01;
  let markers='',captions='';
  const occupied=[];
  const onScreen=groups.map((g,i)=>({...g,i,...toScreen(g)})).filter(g=>g.x>=-22&&g.x<width+22&&g.y>=-22&&g.y<height+22);
  for(const g of onScreen){
   const {x,y}=g,t=g.active?focus:g.items[0],len=g.items.length;
   const title=g.active||len===1?t.n+' '+t.tag:len+' 棵，'+[...new Set(g.items.map(t=>t.n))].join('、');
   const kind=g.active?'focus':len>1?'group':'single';
   markers+=`<button type="button" class="zt-pin zt-${kind}" data-group="${g.i}" style="left:${x}px;top:${y}px" aria-label="${title}" title="${title}">${g.active?icon('locate'):len>1?len:icon('leaf')}</button>`;
   occupied.push([x-22,y-22,x+22,y+22])
  }
  function label(x,y,txt,kind){
   let w=txt.length*15+20,l=clamp(x-w/2,3,width-w-3),t=y-15;
   const collision=occupied.some(r=>r[0]<l+w&&r[2]>l&&r[1]<t+30&&r[3]>t);
   if(kind!=='selected'&&(collision||t<4||l<0||t+32>height||x<0||x>width))return;
   captions+=`<span class="zt-${kind}" style="left:${l+w/2}px;top:${y}px">${txt}</span>`;
   occupied.push([l,t,l+w,t+30])
  }
  if(selected()){
   let p=toScreen(focus);if(p.x>=0&&p.x<width&&p.y>=0&&p.y<height)label(p.x,p.y+(p.y<132?43:-44),focus.n,'selected')
  }
  if(cam.z>fitZ*1.38&&layer!==2){
   [[491,557,'司令台'],[593,381,'木涼亭']].forEach(([x,y,s])=>{const p=toScreen({x,y});label(p.x,p.y,s,'place')})
  }
  if(cam.z>fitZ*1.8||visible.length<8)for(const g of onScreen)if(!g.active&&g.items.length===1)label(g.x,g.y-37,g.items[0].n,'name');
  const oldGroup=document.activeElement?.closest?.('.zt-pin')?.dataset.group;
  dots.innerHTML=markers;labels.innerHTML=captions;
  if(oldGroup!=null)q('[data-group="'+oldGroup+'"]')?.focus({preventScroll:true})
 }
 function later(){if(!dirty)dirty=requestAnimationFrame(()=>{dirty=0;render()})}
 function animate(target){
  cancelAnimationFrame(raf);
  const old={...cam},start=performance.now(),duration=matchMedia('(prefers-reduced-motion:reduce)').matches?0:260;
  target.z=clamp(target.z,fitZ,maxZ);
  function step(now){
   let p=duration?Math.min(1,(now-start)/duration):1;p=1-(1-p)**3;
   cam={x:old.x+(target.x-old.x)*p,y:old.y+(target.y-old.y)*p,z:old.z+(target.z-old.z)*p};render();
   if(p<1)raf=requestAnimationFrame(step)
  }
  raf=requestAnimationFrame(step)
 }
 function zoom(factor,x=width/2,y=height/2,smooth=true){
  cancelAnimationFrame(raf);
  const z=clamp(cam.z*factor,fitZ,maxZ),next=z<=fitZ?center():{
   x:cam.x+(x-width/2)*(1/cam.z-1/z),y:cam.y+(y-height/2)*(1/cam.z-1/z),z};
  if(smooth)animate(next);else{cam=next;later()}
 }
 function choose(t){
  if(!t)return;
  focus=t;hideSearch();render();
  if(typeof window.showTree==='function')window.showTree(t.id);
 }
 function activate(group){
  if(!group)return;
  if(group.active)return choose(focus);
  if(group.items.length===1)return choose(group.items[0]);
  focus=null;
  const radius=Math.max(...group.items.map(t=>Math.hypot(t.x-group.x,t.y-group.y)),.1);
  animate({x:group.x,y:group.y,z:Math.max(cam.z*1.85,Math.min(cam.z*5,Math.min(width,height)*.27/radius))})
 }
 function hideSearch(){results.hidden=true;list.setAttribute('aria-expanded','false');input.blur()}
 function showResults(){
  const str=input.value.toLowerCase().trim().replace(/茄苳/g,'茄冬'), digits=str.replace(/[^0-9]/g,'');
  clear.hidden=!str;list.hidden=!!str;
  const matched=t=>digits?t.tag.replace('-','').includes(digits):t.aliases.toLowerCase().includes(str);
  const matches=all.filter(matched);
  const rows=names.filter(n=>matches.some(t=>t.n===n)).map(n=>{
   let tt=matches.filter(t=>t.n===n);
   return `<button type="button" data-species="${n}"><span>${n}</span><small>${tt.length} 棵</small>${icon('locate')}</button>`
  });
  const ids=matches.map(t=>`<button type="button" data-tree="${t.id}"><span>${t.n}</span><small>${t.tag}</small>${icon('leaf')}</button>`);
  results.innerHTML=!matches.length?'<p>找不到符合的樹，試試「水黃皮」或樹號末幾碼。</p>':
  digits?ids.join(''):rows.join('')+(str&&rows.length<=3?'<p>查看單棵樹木</p>'+ids.join(''):'');
  results.hidden=false;list.setAttribute('aria-expanded','true');results.scrollTop=0
 }
 function setSpecies(name=''){
  hideSearch();input.value='';clear.hidden=true;list.hidden=false;mode=name;focus=null;
  visible=name?all.filter(t=>t.n===name):all;
  filter.hidden=!name;filter.innerHTML=name?`<button data-zt="filter" type="button" aria-label="取消篩選 ${name}">${name}・${visible.length} 棵${icon('x')}</button>`:'';
  if(!name){animate(center());return}
  let xs=visible.map(t=>t.x),ys=visible.map(t=>t.y),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  const z=Math.max(fitZ,Math.min(Math.max(4,fitZ*4),(width-78)/Math.max(1,right-left),(height-220)/Math.max(1,bottom-top)));
  animate({x:(left+right)/2,y:(top+bottom)/2,z})
 }
 function switchLayer(){
  if(layer===2||layer===1){
   requested=false;layer=0;tiles.classList.remove('zt-visible');source.textContent='校園示意圖・教育部樹籍';sat.setAttribute('aria-pressed','false');render();return
  }
  requested=true;sat.setAttribute('aria-pressed','true');
  function reveal(){
   if(!requested||!root.isConnected)return;
   layer=2;tiles.classList.add('zt-visible');source.textContent='國土測繪中心航照・教育部樹籍';render()
  }
  if(tiles.dataset.ok)return reveal();
  source.textContent='載入航照中…';layer=1;
  const batch=document.createElement('div'),loads=[];
  for(let j=Math.floor(refLat/256-2.2);j<=Math.floor(refLat/256+2.2);j++)for(let i=Math.floor(refLon/256-2.8);i<=Math.floor(refLon/256+2.8);i++){
   const tile=new Image();tile.alt='';tile.draggable=false;tile.referrerPolicy='no-referrer';
   tile.style.left=(653+i*256-refLon)+'px';tile.style.top=(436+j*256-refLat)+'px';
   loads.push(new Promise((res,rej)=>{tile.onload=res;tile.onerror=rej}));
   tile.src='https://wmts.nlsc.gov.tw/wmts/PHOTO2/default/GoogleMapsCompatible/19/'+j+'/'+i;batch.append(tile)
  }
  tiles.replaceChildren(batch);
  Promise.all(loads).then(()=>{if(tiles.firstChild!==batch)return;tiles.dataset.ok='1';reveal()}).catch(()=>{
   if(tiles.firstChild!==batch||!requested)return;
   layer=0;requested=false;source.textContent='航照未載入，改用示意圖・教育部樹籍';sat.setAttribute('aria-pressed','false');tiles.replaceChildren();render()
  })
 }
 clear.hidden=true;list.setAttribute('aria-expanded','false');sat.setAttribute('aria-pressed','false');
 input.oninput=showResults;input.onfocus=showResults;input.onclick=showResults;
 search.onkeydown=e=>{
  if(e.key==='Escape'&&!results.hidden){e.preventDefault();e.stopPropagation();hideSearch();pad.focus({preventScroll:true})}
  if(e.key==='Enter'&&e.target===input&&!e.isComposing){e.preventDefault();results.querySelector('button')?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();const buttons=[...results.querySelectorAll('button')];if(!buttons.length)return;
   const idx=buttons.indexOf(e.target);buttons[clamp(idx+(e.key==='ArrowDown'?1:-1),0,buttons.length-1)].focus()
  }
 };
 search.onfocusout=e=>{if(e.relatedTarget&&!search.contains(e.relatedTarget))hideSearch()};
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.group!==undefined){activate(groups[+b.dataset.group]);return}
  if(b.dataset.species){setSpecies(b.dataset.species);return}
  if(b.dataset.tree){
   let t=lookup.get(+b.dataset.tree);if(!visible.includes(t))setSpecies();
   cancelAnimationFrame(raf);
   cam={x:t.x,y:t.y,z:Math.min(maxZ,Math.max(cam.z,3.5*fitZ,3.5))};choose(t);return
  }
  switch(b.dataset.zt){
   case 'list':if(results.hidden)input.focus();else hideSearch();break;
   case 'clear':input.value='';input.focus();showResults();break;
   case 'filter':case 'fit':setSpecies();break;
   case 'plus':zoom(1.8);break;
   case 'minus':zoom(1/1.8);break;
   case 'sat':switchLayer();break
  }
 };
 const pointers=new Map(),pt=e=>({x:e.clientX,y:e.clientY}),pair=()=>{const [a,b]=[...pointers.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}};
 let origin,start,drag=false;
 pad.onpointerdown=e=>{
  if(e.button!==0||pointers.size>1)return;
  cancelAnimationFrame(raf);hideSearch();pointers.set(e.pointerId,pt(e));origin={...cam};
  e.target.closest('button')?.setPointerCapture(e.pointerId);
  if(!e.target.closest('button'))pad.setPointerCapture(e.pointerId);
  if(pointers.size===1){start=pt(e);drag=false}
  else{start=pair();drag=true}
 };
 pad.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  const v=pt(e);pointers.set(e.pointerId,v);
  if(pointers.size===1){
   if(!drag&&Math.hypot(v.x-start.x,v.y-start.y)<5)return;
   if(!drag)pad.setPointerCapture(e.pointerId);
   drag=true;cam.x=origin.x+(start.x-v.x)/origin.z;cam.y=origin.y+(start.y-v.y)/origin.z;
  }else{
   const curr=pair(),r=pad.getBoundingClientRect(),cx=r.left+width/2,cy=r.top+height/2;
   cam.z=clamp(origin.z*curr.d/start.d,fitZ,maxZ);
   cam.x=origin.x+(start.x-cx)/origin.z-(curr.x-cx)/cam.z;
   cam.y=origin.y+(start.y-cy)/origin.z-(curr.y-cy)/cam.z
  }
  pad.classList.add('zt-moving');later()
 };
 pad.onpointerup=pad.onpointercancel=e=>{
  pointers.delete(e.pointerId);
  if(pointers.size===1){start=[...pointers.values()][0];origin={...cam}}
  if(!pointers.size)pad.classList.remove('zt-moving')
 };
 pad.addEventListener('click',e=>{if(e.detail&&drag)e.stopPropagation()},true);
 pad.addEventListener('wheel',e=>{
  e.preventDefault();const r=pad.getBoundingClientRect();zoom(Math.exp(-.0028*e.deltaY),e.clientX-r.left,e.clientY-r.top,false)
 },{passive:false});
 pad.ondblclick=e=>{if(!drag&&!e.target.closest('button')){const r=pad.getBoundingClientRect();zoom(2,e.clientX-r.left,e.clientY-r.top)}};
 pad.onkeydown=e=>{
  if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();zoom(e.key==='-'?1/1.7:1.7);return}
  if(e.key==='Home'){e.preventDefault();setSpecies();return}
  const dx={ArrowRight:1,ArrowLeft:-1}[e.key]||0,dy={ArrowDown:1,ArrowUp:-1}[e.key]||0;
  if(dx||dy){e.preventDefault();animate({...cam,x:cam.x+dx*90/cam.z,y:cam.y+dy*90/cam.z})}
 };
 const observer=new ResizeObserver(fit);observer.observe(pad);fit();
 dispose=()=>{requested=false;observer.disconnect();cancelAnimationFrame(raf);cancelAnimationFrame(dirty);root.remove()};
}
window.ZJtrees={all,mount,destroy};
})();
