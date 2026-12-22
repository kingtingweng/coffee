const photoDir=location.hostname==='kingtingweng.github.io' && /^\/coffee\/[^/]*$/.test(location.pathname)?'':'assets/'
document.addEventListener('error',event=>{
  const el=event.target
  if(el instanceof HTMLImageElement && !el.dataset.retried){
    el.dataset.retried='1'
    el.src=(photoDir?'':'assets/')+el.src.split('/').pop()
  }
},true)
const page=+document.body.dataset.page,files='index story menu space news booking contact'.split(' '),langs=['zh-Hant','en','ja'],q=s=>document.querySelector(s)
function saved(k,v){try{if(v!=null)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
let lang=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')||saved('language'))),views=Number(saved('views')||0)+1
saved('views',views)
const t=s=>s.split('|')[lang]||s.split('|')[0],names=['首頁|Home|ホーム','品牌故事|Our story|物語','菜單|Menu|メニュー','空間|Space|店内','消息|News|お知らせ','訂位|Reserve|ご予約','聯絡|Contact|アクセス'].map(t),url=i=>files[i]+'.html?lang='+langs[lang],link=(i,label=names[i])=>'<a href="'+url(i)+'" '+(page===i?'aria-current="page"':'')+'>'+label+'</a>',cta=(i,s)=>link(i,t(s)+' <span>⟶</span>'),img=i=>'<img alt="" src="'+photoDir+i+'.jpg">',logo='<svg width="49" height="48" viewBox="0 0 50 48" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M12 25a13 13 0 0 1 26 0M3 27Q14 22 25 27T47 27M5 32Q14 27 25 32T45 32M10 37Q17 34 25 37T40 37M25 3v6M13 6l3 5M37 6l-3 5M4 15l5 3M46 15l-5 3"/></svg><div>LUMI CAFÉ<small>光 嶼 咖 啡</small></div>',demo=t('虛構品牌・課程展示｜無實體店面|Fictional café · Student project · No physical location|架空のカフェ・授業作品・実店舗はありません'),notice=t('每日營業 10:00 – 18:00，週三公休|Open 10:00 – 18:00 except Wednesdays|営業時間 10:00 – 18:00（水曜定休）'),ticker=[notice,t('冬季限定・黑糖燕麥拿鐵|Winter special · Brown sugar oat latte|冬限定・黒糖オーツラテ'),demo].join('　　 ✳ 　　 ')+'　　 ✳ 　　 '
document.documentElement.lang=langs[lang];document.title=names[page]+' ｜ LUMI CAFÉ 光嶼咖啡'
const items=[
[4,1,160,'光嶼拿鐵|Lumi latte|光嶼ラテ','堅果、焦糖、鮮乳|Hazelnut notes, caramel, fresh milk|ナッツ、キャラメル、ミルク'],
[5,2,170,'宇治抹茶歐蕾|Uji matcha latte|宇治抹茶ラテ','石磨抹茶、鮮乳|Stone-ground matcha, milk|石臼挽き抹茶、ミルク'],
[9,3,180,'焦糖布朗尼|Caramel brownie|キャラメルブラウニー','黑巧克力、香草冰淇淋|Dark chocolate, vanilla ice cream|チョコレート、バニラアイス'],
[8,1,185,'黑糖燕麥拿鐵|Brown sugar oat latte|黒糖オーツラテ','冬季限定・燕麥奶、濃縮|Winter only · Oat milk, espresso|冬限定・オーツミルク、エスプレッソ'],
[0,1,200,'本日手沖|Daily pour-over|本日のハンドドリップ','淺焙、柑橘、花香|Light roast, citrus, florals|浅煎り、柑橘、花の香り'],
[6,3,120,'蜂蜜鄉村麵包|Honey country loaf|はちみつカンパーニュ','全麥、龍眼蜜、奶油|Whole wheat, honey, butter|全粒粉、はちみつ、バター']]
const cards=(list)=>'<div class="grid">'+list.map(([i,c,v,n,d])=>'<article data-cat="'+c+'">'+img(i)+'<h3><b>NT$ '+v+'</b>'+t(n)+'</h3>'+t(d)+'</article>').join('')+'</div>'
const title=(en,h)=>'<section><label>'+en+'</label><h1>'+h+'</h1>',more=cta(2,'探索菜單|Explore menu|メニューを見る'),slides=[0,3,1],heads=['光嶼咖啡|Lumi Café|光嶼珈琲','窗邊時光|Window light|窓辺の時間','一起喝杯咖啡|Coffee for two|一緒に一杯'],lines=['在城市的一角，留一座島給自己。|A quiet island in the heart of the city.|街の片隅に、自分だけの小さな島を。','讓午後的光，慢慢爬上桌面。|Watch the afternoon light cross the table.|午後の光がテーブルをゆっくりと渡る。','把想說的話，留給下一杯。|There’s time for one more story.|もう一杯、話の続きを。']
function hero(i){return '<div class="scene">'+img(slides[i])+'<div class="copy"><label>LUMI CAFÉ　 /　 TAIPEI</label><h1>'+t(heads[i])+'</h1><p>'+t(lines[i])+'</p>'+more+'</div></div>'}
const form=booking=>'<form><p>'+demo+'<br>'+t('僅供操作練習，資料不會傳送或儲存。請使用範例資料。|Demo only. Use sample data. Nothing is sent or saved.|デモ用です。架空の情報をご使用ください。送信・保存されません。')+'</p>'+['姓名|Name|お名前','電子信箱|Email|メール'].map((s,i)=>'<label>'+t(s)+'<input required autocomplete="off" type="'+(i?'email':'text')+'"></label>').join('')+(booking?'<label>'+t('日期|Date|日付')+'<input type="date" required></label><label>'+t('時間|Time|時間')+'<select>'+Array.from({length:7},(_,i)=>'<option>'+(10+i)+':00</option>').join('')+'</select></label><label>'+t('人數|Guests|人数')+'<input required type="number" min="1" max="6" value="2"></label>':'<label>'+t('留言|Message|メッセージ')+'<textarea required></textarea></label>')+'<button>'+t('預覽填寫內容|Preview details|入力内容を確認')+' ⟶</button><output aria-live="polite"></output></form>'
const watchURL='https://www.youtube.com/watch?v=AI4ynXzkSQo'
const watchLink='<a target="_blank" rel="noopener noreferrer" href="'+watchURL+'"'
const videoBlock=location.protocol==='file:'
  ? watchLink+' class="video-cover">'+img(0)+'<span>▶　'+t('在 YouTube 觀看手沖教學|Watch on YouTube|YouTube で見る')+' ↗</span></a>'
  : '<iframe title="The Ultimate V60 Technique" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" src="https://www.youtube-nocookie.com/embed/AI4ynXzkSQo?playsinline=1" allowfullscreen></iframe>'+watchLink+'>'+t('無法播放？在 YouTube 觀看|Watch directly on YouTube|YouTube で見る')+' ↗</a>'
let body=[
'<div class="hero">'+hero(0)+'<div class="bar"><div id="count">01　 ───　03</div><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div><div class="ticker"><div>'+('<span>'+ticker+'</span>').repeat(4)+'</div></div>'+title('SIGNATURE',t('光嶼選品|House favourites|おすすめ'))+cards(items.slice(0,3))+'<p>'+cta(1,'閱讀品牌故事|Read our story|私たちの物語')+'</p>',
title('01　/　OUR STORY',names[1])+'<div class="split">'+img(1)+'<div><h2>'+t('一杯咖啡的時間|Time for one cup|一杯分の時間')+'</h2><p>'+t('光嶼的名字，來自午後落在木桌上的那一小塊光。兩位喜歡手沖的朋友想在台北，留一張讓人可以獨自坐著、不急著離開的椅子。|Lumi began with a patch of afternoon light on a wooden table. Two friends who loved pour-over wanted a seat in Taipei where anyone could linger alone.|木のテーブルに落ちる午後の光。それが光嶼という名前の由来です。ハンドドリップが好きな二人は、台北に一人でゆっくり座れる場所を思い描きました。')+'</p><p>'+t('早晨先試沖一壺，隨著豆子的狀態調整研磨。想喝清爽一點，或想讓牛奶的甜味多留一會兒，都可以告訴吧台。|Each morning we brew a test cup and adjust the grind. Tell us if you prefer bright fruit or the lingering sweetness of milk.|朝は試し淹れから始め、豆に合わせて挽き目を調整します。爽やかな酸味もミルクの甘さも、お好みをお聞かせください。')+'</p>'+more+'</div></div><h2>V60 · James Hoffmann</h2>'+videoBlock+'',
title('02　/　MENU',names[2])+'<div class="filters">'+['全部|All|すべて','咖啡|Coffee|珈琲','茶飲|Tea|お茶','甜點與麵包|Bakery|おやつ'].map((s,i)=>'<button aria-pressed="'+!i+'">'+t(s)+'</button>').join('')+'</div>'+cards(items),
title('03　/　SPACE',names[3])+[[3,'窗邊單人席|Window seats|窓辺の席','一個人的午後，適合翻幾頁書。|A little daylight and a few pages of a book.|本を片手に、ひとりの午後を。'],[7,'共享長桌|Communal tables|大きなテーブル','兩到六人的聚會，留給一桌好朋友。|Room for two to six friends to catch up.|二人から六人まで、友人と語らう場所。']].map(([i,h,d])=>'<div class="split">'+img(i)+'<div><h2>'+t(h)+'</h2>'+t(d)+'</div></div>').join('')+cta(5,'預約座位|Reserve a seat|席を予約'),
title('04　/　NEWS',names[4])+[['12.01','冬季限定・黑糖燕麥拿鐵|Winter oat latte|冬の黒糖ラテ','至 2 月底，以黑糖、燕麥奶與雙份濃縮調製，冰熱皆宜。|Through February, try brown sugar, oat milk and a double espresso, hot or iced.|2月末まで、黒糖とオーツミルクのダブルショットラテをホットでもアイスでも。',2],['11.15','週末手沖小聚|Weekend pour-over club|週末の珈琲会','每月首個週六 10:00，長桌旁一起品嚐兩款淺焙豆。|Taste two light roasts at the communal table at 10 am on the first Saturday each month.|毎月第1土曜日の10時、大きなテーブルで浅煎りを2種類飲み比べます。',3],['10.01','營業時間調整|New hours|営業時間の変更',notice,6]].map(([d,h,s,i])=>'<details><summary>2026.'+d+'　 '+t(h)+'</summary><p>'+t(s)+'</p>'+link(i)+' ↗</details>').join(''),
title('05　/　RESERVATION',names[5])+'<div class="split">'+img(3)+'<div>'+notice+' · 1–6 '+t('人|guests|名')+form(true)+'</div></div>',
title('06　/　CONTACT',names[6])+'<div class="split"><div>'+notice+'<p>hello@lumi.example</p>'+t('位置示意・台北大安森林公園|Reference only · Daan Forest Park, Taipei|参考地図・台北 大安森林公園')+'<iframe loading="lazy" title="Google Maps" src="https://maps.google.com/maps?q=Daan+Forest+Park+Taipei&output=embed"></iframe><a href="https://www.google.com/maps/search/?api=1&query=Daan+Forest+Park+Taipei">Google Maps ↗</a></div>'+form(false)+'</div>'
][page]
document.body.innerHTML='<header>'+link(0,logo)+'<nav>'+[0,1,2,3,4,6,5].map(i=>link(i)).join('')+'</nav><button id="music" aria-label="'+t('音樂|Music|音楽')+'" aria-pressed="false">♪</button><select aria-label="Language" id="language">'+['繁中','EN','日本語'].map((v,i)=>'<option '+(lang===i?'selected':'')+'>'+v+'</option>').join('')+'</select><button id="hamb" aria-label="Menu" aria-expanded="false">☰</button></header><main>'+body+'</section></main><footer>LUMI CAFÉ　 ·　 '+demo+'<p>'+notice+'　 /　 '+t('本機頁面瀏覽|Local page views|ローカル閲覧数')+' '+views+'</p></footer>'
q('#language').onchange=e=>{lang=e.target.selectedIndex;saved('language',langs[lang]);location.href=url(page)}
q('#hamb').onclick=e=>{const open=q('nav').classList.toggle('open');e.target.setAttribute('aria-expanded',open);e.target.textContent=open?'×':'☰'}
let slide=0
document.querySelectorAll('.bar button').forEach((b,i)=>b.onclick=()=>{slide=(slide+(i?1:2))%3;q('.scene').outerHTML=hero(slide);q('#count').textContent='0'+(slide+1)+'　 ───　03'})
document.querySelectorAll('.filters button').forEach((b,i)=>b.onclick=()=>{q('.filters [aria-pressed=true]').setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true);document.querySelectorAll('article').forEach(a=>a.hidden=!!i&&+a.dataset.cat!==i)})
if(q('form')){
const date=q('[type=date]'),local=new Date();local.setMinutes(local.getMinutes()-local.getTimezoneOffset());if(date)date.min=local.toISOString().slice(0,10)
q('form').oninput=()=>q('output').textContent=''
q('form').onsubmit=e=>{e.preventDefault();q('output').textContent=date&&new Date(date.value+'T12:00').getDay()===3?notice:t('展示預覽，未送出或成立訂位|Preview only. Nothing sent or booked.|プレビューのみ。送信・予約はされません。')+'\n'+Array.from(document.querySelectorAll('form label'),l=>l.firstChild.textContent+'　'+l.lastChild.value).join('\n')}}
let ctx,timer
q('#music').onclick=async e=>{const b=e.currentTarget;if(ctx){clearInterval(timer);ctx.close();ctx=null}else{ctx=new AudioContext();await ctx.resume();let k=0;function play(){let o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;o.frequency.value=220*2**([0,7,14,16,19,16,14,7,-5,2,9,12,16,12,9,2,-3,4,11,14,16,14,11,4,-7,0,7,11,14,11,7,0][k++%32]/12);g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.045,now+.06);g.gain.exponentialRampToValueAtTime(.0001,now+2.6);o.connect(g).connect(ctx.destination);o.start();o.stop(now+2.7)}play();timer=setInterval(play,470)}b.setAttribute('aria-pressed',!!ctx);b.textContent=ctx?'Ⅱ':'♪'}
