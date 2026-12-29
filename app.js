const $ = s => document.querySelector(s);
const icons = {
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 chat:'<path d="M20 15a3 3 0 0 1-3 3h-6l-6 4v-4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3Z"/><path d="M7 8h8M7 13h5"/>',
 waves:'<path d="M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0"/>',
 hut:'<path d="m2 11 10-8 10 8M5 9v12h14V9m-9 12v-7h4v7"/>',
 star:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 leaf:'<path d="M5 19C-1 5 14 7 21 2c0 10-2 21-16 17Zm-3 3 13-12m-5 5v-4m0 4h5"/>',
 bookmark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 moon:'<path d="M20.8 14.2A9 9 0 0 1 9.8 3a9.3 9.3 0 1 0 11 11.2Z"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-3v-.2"/>',
 paw:'<g fill="currentColor" stroke="none"><ellipse cx="8.5" cy="5" rx="2.6" ry="3.6"/><ellipse cx="15.5" cy="5" rx="2.6" ry="3.6"/><ellipse cx="3" cy="11" rx="2.5" ry="3.3" transform="rotate(-22 3 11)"/><ellipse cx="21" cy="11" rx="2.5" ry="3.3" transform="rotate(22 21 11)"/><path d="M12 10C8 10 2 18 6 21c2 2 4-.5 6-.5s4 2.5 6 .5c4-3-2-11-6-11Z"/></g>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 link:'<path d="m9 15 6-6M8 10l-4 4a4.3 4.3 0 0 0 6 6l4-4m-4-8 4-4a4.3 4.3 0 0 1 6 6l-4 4"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>'
};
const icon = name => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(n=>n.insertAdjacentHTML('afterbegin', icon(n.dataset.icon)));
const q=$('#q'), page=$('#page'), home=$('#home');
let saved=new Set(), timer;
try { saved=new Set(JSON.parse(localStorage.getItem('moon-saved')||'[]')); } catch {}
function toast(msg){
 clearTimeout(timer);
 $('#notice').textContent=msg;
 timer=setTimeout(()=>$('#notice').textContent='',2600);
}
function theme(){
 const light=document.documentElement.dataset.theme==='light';
 $('#theme').innerHTML=icon(light?'moon':'sun');
 $('#theme').title=light?'Тёмная тема':'Светлая тема';
 $('#theme').setAttribute('aria-label',$('#theme').title);
}
theme();
$('#theme').onclick=()=>{
 const root=document.documentElement;
 root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
 try{localStorage.setItem('moon-theme',root.dataset.theme)}catch{}
 theme();
};
function menu(open){
 $('nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',String(open));
 $('#menu').innerHTML=icon(open?'close':'menu');
}
$('#menu').onclick=ev=>{
 ev.stopPropagation();
 menu(!$('nav').classList.contains('open'));
};
const junior='Любой Лунный жрец';
const senior='Верховный жрец (ВЖ) или его советник (СВЖ)';
const art=e=>`<img class="art" src="assets/status/${e.id}.svg" alt="" width="96" height="96">`;
const bookmark=e=>`<button class="save icon" data-save="${e.id}" aria-pressed="${saved.has(e.id)}" title="${saved.has(e.id)?'Убрать из избранного':'В избранное'}" aria-label="Избранное · ${e.title}">${icon('bookmark')}</button>`;
function card(e,match=false){
 const gradient=(location.hash==='#favorites'?'saved-':'guide-')+e.id;
 return `<article class="card" style="--tone:${e.tone}">
 <a href="#${e.id}">${typeof cardIcons==='undefined'?art(e):cardIcons[e.id](gradient)}<div><h2>${e.title}</h2><p>${match?situations[e.id].hint:e.desc}</p></div>${match?icon('arrow'):''}</a>
 ${bookmark(e)}</article>`;
}
function filter(){
 const input=norm(q.value);
 const matches=input?recommend(input):entries;
 $('#clear').hidden=!q.value;
 $('kbd').hidden=!!q.value;
 const grid=$('#matches');
 grid.classList.toggle('results',!!input);
 grid.innerHTML=input
  ? matches.length
   ? '<div class="results-heading">Что посмотреть</div>'+matches.map(e=>card(e,true)).join('')
   : '<div class="empty"><h2>Не удалось подобрать карточку</h2><p>Попробуйте назвать событие или симптом. Например, «чешусь» или «идёт кровь».</p><button class="btn" data-reset>Все недуги</button></div>'
  : entries.map(e=>card(e)).join('');
}
q.oninput=filter;
function clearSearch(){q.value=''; filter(); q.focus()}
$('#clear').onclick=clearSearch;
function gallery(e){
 if(!e.stage)return '';
 const cough=e.id==='kashel';
 const row=(start,name)=>`<div class="stages ${cough?'pair':''}">${Array.from({length:cough?2:4},(_,i)=>{
  const label=cough?['Взрослый','Котёнок'][i]:(i+1)+' стадия';
  return `<figure><img src="assets/stages/${start+i}.png" alt="${e.title} · ${name} · ${label}"><figcaption>${label}</figcaption></figure>`;
 }).join('')}</div>`;
 return `<h2>Как выглядит в игре</h2>${cough?row(e.stage,'Кашель'):`<h3>Взрослый</h3>${row(e.stage,'Взрослый')}<h3>Котёнок</h3>${row(e.stage+4,'Котёнок')}`}`;
}
const trialRules={
 kashel:'Лечение кашля доступно без требований. Напишите любому Лунному жрецу.',
 perelomi:'Костоправ выдают без требований. Напишите любому Лунному жрецу.',
 otravlenie:'Наберите минимум 5 баллов ИС. Напишите любому Лунному жрецу и приложите скриншот полученных баллов.',
 krovotechenie:'Наберите минимум 5 баллов ИС. Напишите Верховному жрецу или его советнику и приложите скриншоты полученных баллов.',
 utoplenie:'Наберите минимум 5 баллов ИС. Напишите Верховному жрецу или его советнику и приложите скриншоты полученных баллов.'
};
const guestHerbs='Обратитесь к любому Лунному жрецу (ЛЖ) или ученику Луны (УЛ). Лечение доступно при наличии трав. При нехватке трав в первую очередь лечат котов племени Луны.';
const guestInjuries='Лечение доступно от 80% здоровья. Обратитесь к Верховному жрецу (ВЖ) или его советнику (СВЖ).';
const guestRules={
 kashel:guestHerbs, otravlenie:guestHerbs,
 krovotechenie:guestInjuries, utoplenie:guestInjuries,
 perelomi:'Костоправы выдают без ограничений. Напишите любому Лунному жрецу (ЛЖ).'
};
const villageInjuries='Посетите 2 паутинника или сдайте паутину либо необходимую траву.';
const villageOutside='Посетите 3 паутинника или сдайте паутину либо необходимую траву.';
const villageRules={
 kashel:'При кашле решение о лечении принимают индивидуально. Уточните у жреца, смогут ли вам помочь.',
 perelomi:'Костоправы выдают без требований.',
 otravlenie:'Отравление при нырянии или осмотре расщелин на территории Луны лечат без требований.',
 krovotechenie:villageInjuries, utoplenie:villageInjuries
};
function villageHint(id,place){
 if(id==='perelomi')return villageRules[id];
 if(place==='outside'||place==='item')return villageOutside;
 if(place==='local')return villageRules[id];
 const local=['krovotechenie','utoplenie'].includes(id)?'Если травма получена на территории Луны, посетите 2 паутинника или сдайте паутину либо необходимую траву.':villageRules[id];
 const outside=id==='otravlenie'?'При отравлении от предметов или вне территории Луны':'Если недуг получен вне территории Луны,';
 return local+' '+outside+' посетите 3 паутинника или сдайте паутину либо необходимую траву.';
}
function request(e){
 const age=e.id==='perelomi', poison=e.id==='otravlenie', parasites=e.id==='blohi', kitten=poison||e.id==='kashel';
 const conditions=[
  kitten&&['Котятам',kittenRules+'<p>Приложите скриншоты активности и БУ.</p>'],
  trialRules[e.id]&&['Котам на ИС',trialRules[e.id]],
  guestRules[e.id]&&['Гостям из ОВ',guestRules[e.id]],
  villageRules[e.id]&&['Гостям из Деревни',villageHint(e.id)]
 ].filter(Boolean);
 return `<aside class="request">
 <h2>К кому обратиться</h2><strong>${e.senior?senior:junior}</strong>
 <p>Напишите в ЛС или ВК. Представьтесь и укажите текущий процент здоровья. ${e.tell||''}</p>
 <details class="compose"><summary>${icon('chat')}Составить запрос на лечение</summary>
 <form autocomplete="off">
 <div class="fields">
 <label>Имя персонажа<input name="character" required pattern=".*\\S.*" maxlength="70" placeholder="Ваше игровое имя"></label>
 ${parasites?'<label>Паразиты<select name="pest"><option>Блохи</option><option>Клещи</option><option>Блохи и клещи</option></select></label>':''}
 ${age?'<label>Возраст в лунах<input name="age" type="number" min="0" step="any" placeholder="Например, 12" required></label>':''}
 ${poison?'<label>Причина, если известна<input name="cause" maxlength="110" placeholder="Например, укус змеи"></label>':''}
 </div>
 <div class="fields"><label>Здоровье, %<input name="hp" type="number" step="any" min="0" max="100" placeholder="Например, 85" required></label>
 ${trialRules[e.id]||guestRules[e.id]||villageRules[e.id]?`<label>Условия лечения<select name="status"><option value="default">Общие условия</option>
 ${kitten?'<option value="kitten">Котёнок</option>':''}
 ${trialRules[e.id]?'<option value="trial">Персонаж на ИС</option>':''}
 ${guestRules[e.id]?'<option value="guest">Гость из ОВ</option>':''}
 ${villageRules[e.id]?'<option value="village">Гость из Деревни</option>':''}</select></label>`:''}</div>
 ${villageRules[e.id]&&!age?`<div class="fields village-place" hidden><label>${poison?'Как возникло отравление?':'Где возник недуг?'}
 <select name="place"><option value="">Не знаю / другой случай</option>
 <option value="local">${poison?'Ныряние или расщелины на территории Луны':'На территории Луны'}</option>
 ${poison?'<option value="item">От предметов</option>':''}
 <option value="outside">Вне территории Луны</option>
 </select></label></div>`:''}
 <p class="reminder" hidden></p>
 <output></output><button class="btn">${icon('copy')}Скопировать запрос</button>
 <p class="hint">Отправьте скопированный текст жрецу в ЛС или ВК.</p></form>
 </details>
 ${priestLink}
 ${conditions.length?`<div class="special"><h3>Условия лечения</h3>${conditions.map(([label,body])=>fold(label,body.startsWith('<')?body:'<p>'+body+'</p>')).join('')}</div>`:''}
 <a class="read-more" href="#lecenie">${icon('leaf')}Как проходит лечение${icon('arrow')}</a></aside>`;
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);toast('Скопировано')}
 catch{window.prompt('Скопируйте текст вручную',value)}
}
function setupForm(e){
 const f=$('.request form');
 function preview(){
  const data=new FormData(f), hp=data.get('hp'), age=data.get('age'), cause=data.get('cause')?.trim();
  const status=data.get('status'), kitten=status==='kitten', trial=status==='trial', guest=status==='guest';
  const village=status==='village', place=village?data.get('place'):'';
  const locationField=f.querySelector('.village-place');
  if(locationField)locationField.hidden=!village;
  const locationText=place==='local'?' на территории Луны':place==='outside'?' вне территории Луны':place==='item'?' от предметов':'';
  const name=data.get('character').trim();
  const issue=data.get('pest')||(e.id==='utoplenie'?'Травмы от утопления':e.title);
  const reminder=f.querySelector('.reminder');
  reminder.textContent=village?villageHint(e.id,place):guest?guestRules[e.id]:trial?trialRules[e.id]:kitten?'Приложите к сообщению скриншоты активности и боевых умений.':'';
  reminder.hidden=!reminder.textContent;
  $('output').textContent='Здравствуйте! Я '+(name||'[имя персонажа]')+(village?' из Деревни':guest?' из Озёрной Вселенной':kitten?', котёнок':trial?', прохожу ИС':'')+'. У меня '+issue.toLowerCase()+locationText+'.'+
   (hp?' Здоровье — '+hp+'%.':'')+(cause?' Причина — '+cause+'.':'')+(age?' Возраст в лунах — '+age+'.':'')+
   (kitten?' Прикладываю скриншоты активности и БУ.':'')+' Подскажите, пожалуйста, когда можно получить '+((trial||guest||village)&&e.id==='perelomi'?'костоправ':'лечение')+'?';
 }
 f.oninput=preview; preview();
 f.onsubmit=ev=>{ev.preventDefault();copy($('output').textContent)};
}
function fold(label,body,symbol='',note=''){
 return `<details class="fold"><summary>${symbol?icon(symbol):''}<span>${label}${note?`<small>${note}</small>`:''}</span></summary><div>${body}</div></details>`;
}
function articleSection(e,[heading,...parts],index){
 const steps=e.id==='perelomi'&&index===1;
 const list=steps?'ol':'ul';
 const content=parts.map(part=>{
  if(!Array.isArray(part))return `<p>${part}</p>`;
  return `<${list} class="facts${e.id==='otravlenie'?' losses':''}">${part.map(item=>{
   const row=item.replace(/^(\d+(?:–\d+)?%|«[^»]+») — (.+)$/,'<b>$1</b><span>$2</span>');
   return '<li>'+row+'</li>';
  }).join('')}</${list}>`;
 }).join('');
 if(index>0&&e.id==='kashel')return fold(heading,content);
 return `<section class="chapter"><h2>${heading}</h2>${content}</section>`;
}
function detail(e){
 return `<div class="intro vignette" style="--tone:${e.tone}">${art(e)}<div><h1>${e.title}</h1><p>${e.first}</p></div>${bookmark(e)}</div>
 <div class="columns">
 <div class="chapters">${e.sections.map((section,index)=>articleSection(e,section,index)).join('')}
 ${e.stage?`<section class="chapter gallery">${gallery(e)}</section>`:''}</div>
 ${request(e)}</div>`;
}
const kittenRules=`<ol>
 <li>Возраст от <b>1,5 лун</b>. Исключение по возрасту действует, если персонаж был перерождён, у него 4 или больше БУ либо активность от «Замечательнейшей». <a href="https://catwar.net/blog31146#" target="_blank" rel="noopener">Исключения в блоге</a></li>
 <li>Активность «Улучшающаяся».</li>
 <li>Боевые умения (БУ) «Задира».</li>
</ol>`;
const rules=`<details id="tribe" class="fold"><summary><img src="assets/herbs.png" width="265" height="183" alt=""><span>Правила племени<small>Помощь соплеменникам, сбор и хранение трав</small></span></summary>
 <ol class="rules">
 <li><b>Помощь соплеменнику.</b> Не относите раненых, отравленных или грязных котов в Спящие Ели и дальше самостоятельно. Попросите больного написать Лунным жрецам в ЛС.</li>
 <li><b>Сбор трав и мха.</b> По траве или мху во рту у кота вне отряда нельзя судить о нарушении. Целебные ресурсы можно найти при нырянии и в расщелинах, а на нейтральных локациях для лазания встречается даже обычная трава.</li>
 <li><b>Обычные мыши.</b> Если были пойманы обычные мыши, сообщите о проступке ВЖ или СВЖ и напишите в блог «Завет Матери-Луны».</li>
 <li><b>Право на помощь.</b> Каждый покалеченный или грязный лунный кот имеет право на лечение или чистку при выполнении условий.</li>
 <li><b>Самостоятельное лечение.</b> Если вы не состоите в отряде Лунных жрецов, вам запрещено лечить себя и других игроков.</li>
 <li><b>Доставка ресурсов.</b> Доставьте целебные ресурсы в Спящие Ели (СЕ) <b>в течение суток</b> с момента добычи. Это правило действует независимо от того, где вы их нашли. За хранение дольше суток или случайную порчу по вашей вине последует наказание.</li>
 <li><b>Сохранность запасов.</b> Умышленная порча или уничтожение травяных запасов — одно из самых серьёзных нарушений законов племени. За него предусмотрено максимально суровое наказание.</li>
 </ol></details>`;
const priestLink=`<a class="priest-link" href="#priests">${icon('paw')}Список Лунных жрецов</a>`;
const priestRoster=[
 ['Звездочёт',1605294,'https://vk.com/combat_lunch_boxing'],
 ['Улиточка',1560108,'https://vk.com/ghnh924'],
 ['Иолит',1360951,'https://vk.com/id624287762'],
 ['Чадящий Мох',1675165,'https://vk.com/roy1601'],
 ['Подражающеосьминог',1680761,'https://vk.com/sterletsss'],
 ['Слёзы Иволги',1683668,'https://vk.ru/luminophorrrr'],
 ['Кариама',1501279,'https://vk.ru/sl130666'],
 ['Банановый Обжора',1471668,'https://vk.ru/id635394789'],
 ['Вороняжка',1615756,'https://vk.ru/id86607372']
];
// Личные знаки привязаны к ID, чтобы порядок в списке можно было менять.
const priestSigns={
 269837:['lucky','#ffbc83'],1605294:['astro','#ffcc88'],1560108:['snail','#ff9e96'],
 1360951:['iolite','#c49aff'],1675165:['moss','#aad781'],1680761:['octopus','#db9ee4'],
 1683668:['tear','#80d7f2'],1501279:['bird','#ffad7c'],1471668:['banana','#f4d26c'],
 1615756:['feather','#a9b8ff']
};
function profile(name,id,vk){
 const [sign,tint]=priestSigns[id]||['astro','#ffcc88'];
 return `<div class="priest-contact" style="--tint:${tint}">
 <a class="cat-profile" href="https://catwar.net/cat${id}" target="_blank" rel="noopener" title="Профиль в CatWar">
 <svg class="personal-sign" viewBox="0 0 56 56" aria-hidden="true"><use href="#${sign}"/></svg>
 <b>${name}</b></a>
 <button type="button" class="copy-id" data-copy-id="${id}" aria-label="Скопировать ID · ${name}" title="Скопировать ID">ID ${id} ${icon('copy')}</button>
 <a class="vk-profile" href="${vk}" target="_blank" rel="noopener noreferrer" aria-label="${name} в ВК" title="${name} в ВК">ВК</a>
 </div>`;
}
const priestAdvisor=null;
const moonStudents=[];
const emptyRole=label=>`<div class="priest-contact role-empty">${icon('moon')}${label}</div>`;
const priestPage=`<div class="priest-lead">
 <img class="priest-emblem" src="assets/priests.png" width="498" height="293" alt="Эмблема Лунных жрецов">
 <div class="priest-heading"><h1>Лунные жрецы</h1>
 <p>При ранах, кровотечении, травмах от утопления, блохах или клещах напишите Верховному жрецу или его советнику.</p></div>
 <div class="priest-officers">
 <section><h2>Верховный жрец</h2>${profile('Счастливчик',269837,'https://vk.ru/humannmaggot')}</section>
 <section><h2>Советник Верховного жреца</h2>${priestAdvisor?profile(...priestAdvisor):emptyRole('Должность пока свободна')}</section>
 </div>
 </div>
 <h2 class="roster-title">Жрецы отряда</h2>
 <p class="roster-note">При кашле, отравлении или переломе можно обратиться к любому Лунному жрецу.</p>
 <div class="priest-list">${priestRoster.map(person=>profile(...person)).join('')}</div>
 <h2 class="roster-title">Ученики Луны</h2>
 <div class="priest-list">${moonStudents.map(person=>profile(...person)).join('')||emptyRole('Учеников пока нет')}</div>
 <div class="roster-links">
 <a href="https://catwar.net/blog31146" target="_blank" rel="noopener">${icon('book')}Блог Лунных жрецов ↗</a>
 <a href="#lecenie">${icon('leaf')}Как проходит лечение${icon('arrow')}</a></div>`;
const treatment=`
 <div class="vignette treatment-header">
  <div><h1>Как проходит лечение</h1>
  <p>Выберите свою группу, чтобы узнать условия лечения.</p></div>
  <img src="assets/treatment.png" width="236" height="171" alt="">
 </div>
 <div class="columns">
 <div>
 <section class="eligibility">
  <h2>Кому доступно лечение</h2>
  ${fold('Коты племени Луны',`
   <p>Начиная с должности ученика, коты племени Луны получают лечение <strong>без дополнительных требований</strong>.</p>
   <p>При <a href="#perelomi">переломах</a> костоправы выдают всем пострадавшим, в том числе котятам.</p>`,'moon','С должности ученика — без дополнительных требований')}
  ${fold('Котята племени Луны',`
   <p>При <a href="#otravlenie">отравлении</a> и <a href="#kashel">кашле</a> проверьте три условия.</p>
   ${kittenRules}
   <p>При <a href="#perelomi">переломах</a> костоправы выдают всем. Лечение от <a href="#blohi">блох и клещей</a> доступно только с должности ученика.</p>`,'paw','При кашле и отравлении важны возраст, активность и БУ')}
  ${fold('Племя Солнца и Морское племя','<p>Гости из племени Солнца и Морского племени <strong>лечатся у себя дома</strong>.</p>','sun','Лечатся у себя дома')}
  ${fold('Гости из Озёрной Вселенной (ОВ)',`<ul>
 <li><a href="#otravlenie">Отравление</a> и <a href="#kashel">кашель</a> лечат все Лунные жрецы (ЛЖ) и ученики Луны (УЛ) <strong>при наличии трав</strong>. Если трав мало, в первую очередь лечат котов племени Луны.</li>
 <li>При <a href="#utoplenie">травмах от утопления</a> и <a href="#krovotechenie">ранах</a> лечение доступно <strong>от 80% здоровья</strong>. Обратитесь к Верховному жрецу (ВЖ) или его советнику (СВЖ).</li>
 <li>При <a href="#perelomi">переломе</a> любой Лунный жрец выдаёт костоправ <strong>без ограничений</strong>.</li>
 </ul>`,'waves','Условия зависят от недуга и наличия трав')}
  ${fold('Гости из Деревни',`<ul>
 <li><strong>Без требований</strong> выдают <a href="#perelomi">костоправы</a> и лечат <a href="#otravlenie">отравление</a>, если оно возникло при нырянии или осмотре расщелин на территории Луны.</li>
 <li>При <a href="#kashel">кашле</a> решение о лечении принимают индивидуально.</li>
 <li>При <a href="#krovotechenie">ранах</a> или <a href="#utoplenie">травмах от утопления</a> на территории Луны посетите <strong>2 паутинника</strong> или сдайте паутину либо необходимую траву.</li>
 <li>Если недуг получен <strong>вне территории Луны</strong>, посетите <strong>3 паутинника</strong> или сдайте паутину либо необходимую траву. Сюда относятся недуги из 7дл, раны после боя с ястребом или куницей, отравления от предметов, травмы от утопления в водах туннелей или дальних водах.</li>
 </ul>`,'hut','Важны причина недуга и место, где он возник')}
  ${fold('Переходящие на ИС',`<ul>
 <li><strong>Без требований</strong> можно получить лечение от <a href="#kashel">кашля</a> и костоправ при <a href="#perelomi">переломе</a>. Напишите любому Лунному жрецу.</li>
 <li>При <a href="#otravlenie">отравлении</a> наберите <strong>минимум 5 баллов ИС</strong>. Напишите любому Лунному жрецу и приложите скриншот полученных баллов.</li>
 <li>При <a href="#krovotechenie">ранах</a> или <a href="#utoplenie">травмах от утопления</a> наберите <strong>минимум 5 баллов ИС</strong>. Напишите Верховному жрецу или его советнику и приложите скриншоты полученных баллов.</li>
 </ul>`,'star','При отравлении, ранах и травмах от утопления — от 5 баллов ИС')}
 </section>
 ${rules}
 </div>
 <aside class="request help">
  <img src="assets/help.png" width="276" height="166" alt="">
  <h2>Кому написать</h2>
  <div class="contact"><strong>${junior}</strong><p><a href="#otravlenie">Отравление</a>, <a href="#kashel">кашель</a> или <a href="#perelomi">перелом</a>.</p></div>
  <div class="contact"><strong>${senior}</strong><p><a href="#krovotechenie">Раны и кровотечение</a>, <a href="#utoplenie">травмы от утопления</a>, <a href="#blohi">блохи и клещи</a>.</p></div>
  ${priestLink}
  ${fold('Что указать в сообщении',`
   <p>Представьтесь в ЛС или ВК, назовите недуг и укажите процент здоровья из игры.</p>
   <ul><li>При переломе укажите возраст в лунах. При отравлении сообщите причину, если она известна.</li>
   <li>Для котят при кашле и отравлении приложите скриншоты активности и БУ.</li>
   <li>Для котов на ИС при отравлении, ранах и травмах от утопления приложите скриншоты баллов.</li></ul>
   <p>В <a href="#home">карточке недуга</a> можно составить и скопировать запрос.</p>`,'chat')}
 </aside></div>`;
const extra={
 priests:['Лунные жрецы',priestPage],
 lecenie:['Как проходит лечение',treatment],
 about:['О справочнике',`<p>Здесь собраны игровые правила лечения персонажей Племени Луны. В основу справочника легла <a href="https://refresher.carrd.co/" target="_blank" rel="noopener">памятка болезней и недугов</a>. Из неё же взяты изображения стадий. Условия лечения и правила племени приведены по <a href="https://catwar.net/blog31146#" target="_blank" rel="noopener">материалам племени</a>.</p>
 <h2>Кто работал над памяткой</h2>
 <p>Автор первой памятки — <strong>Лужесветик</strong> [1559816].</p>
 <p>Над переработкой памятки работала <strong><a href="https://catwar.net/cat1712469" target="_blank" rel="noopener">Хрипуша</a></strong> [1712469].</p>
 <h2>Верховный совет</h2>
 <p>Верховный жрец — <strong><a href="https://catwar.net/cat269837" target="_blank" rel="noopener">Счастливчик</a></strong> [269837]. К нему можно обратиться за уточнениями.</p>
 <h2>Как пользоваться</h2><p>Нажмите / и опишите, что произошло с котом. Например, «упал со скалы» или «укусила змея». Enter откроет первую подсказку. Закладка на карточке добавляет её в избранное на этом устройстве. Ссылку на статью можно скопировать и отправить соплеменникам.</p><p>Текст запроса создаётся в браузере. Отправьте его жрецу самостоятельно в игре.</p>`]
};
function route(){
 const id=location.hash.slice(1), e=entries.find(item=>item.id===id);
 const fav=id==='favorites', more=id==='rules'?extra.lecenie:Object.hasOwn(extra,id)?extra[id]:null;
 const main=!e&&!more&&!fav;
 home.hidden=!main; page.hidden=main;
 menu(false);
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash===(fav?'#favorites':id==='priests'?'#priests':more===extra.lecenie?'#lecenie':'#home'))a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
 const title=e?.title||more?.[0]||(fav?'Избранное':'Болезни и недуги');
 document.title=title+' · Племя Луны';
 if(main){page.innerHTML='';filter()}
 else{
  const items=entries.filter(item=>saved.has(item.id));
  const favorites=items.length?'<div class="grid">'+items.map(card).join('')+'</div>':'<div class="empty"><p>Здесь появятся карточки, которые вы отметите закладкой.</p><a class="btn" href="#home">Открыть справочник</a></div>';
  page.className=fav?'wrap favorites':id==='priests'?'reader roster':e||more===extra.lecenie?'reader guide':'reader';
  page.innerHTML=`<div class="actions"><a href="#home">${icon('back')}К справочнику</a>${fav?'':`<button id="share">${icon('link')}Скопировать ссылку</button>`}</div>`+
   (e?detail(e):id==='priests'?priestPage:more===extra.lecenie?treatment:`<h1>${title}</h1>${fav?favorites:more[1]}`);
  if(e)setupForm(e);
 }
 if(id==='rules'){const rules=$('#tribe');rules.open=true;rules.scrollIntoView()}else window.scrollTo(0,0);
}
document.addEventListener('click',ev=>{
 const target=ev.target;
 if($('nav').classList.contains('open'))menu(false);
 if(target.closest('[data-reset]'))clearSearch();
 const sample=target.closest('[data-example]');
 if(sample){q.value=sample.textContent;filter();q.focus({preventScroll:true})}
 if(target.closest('#share'))copy(location.href);
 const idButton=target.closest('[data-copy-id]');
 if(idButton)copy(idButton.dataset.copyId);
 if(target.closest('header a[href="#home"]')){q.value='';filter();window.scrollTo(0,0)}
 const b=target.closest('[data-save]');
 if(!b)return;
 const id=b.dataset.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 const active=saved.has(id);
 b.setAttribute('aria-pressed',String(active));
 b.title=active?'Убрать из избранного':'В избранное';
 toast(active?'Добавлено в избранное':'Убрано из избранного');
 try{localStorage.setItem('moon-saved',JSON.stringify([...saved]))}catch{toast('Избранное доступно только до закрытия страницы')}
 if(location.hash==='#favorites')route();
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){
  menu(false); if(document.activeElement===q){ev.preventDefault();if(q.value)clearSearch();else q.blur()}
 }
 if(home.hidden)return;
 if(ev.key==='/'&&document.activeElement!==q&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();q.focus()}
 if(ev.key==='Enter'&&document.activeElement===q&&norm(q.value)&&!ev.isComposing)$('#matches .card a')?.click();
});
window.addEventListener('hashchange',route);
route();
