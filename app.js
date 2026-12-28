const $ = s => document.querySelector(s);
const icons = {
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
const junior='Лунные жрецы или ученики Луны';
const senior='Верховный жрец или его советник';
const art=e=>`<span aria-hidden="true" class="art art${entries.indexOf(e)}"></span>`;
const bookmark=e=>`<button class="save icon" data-save="${e.id}" aria-pressed="${saved.has(e.id)}" title="${saved.has(e.id)?'Убрать из избранного':'В избранное'}" aria-label="Избранное · ${e.title}">${icon('bookmark')}</button>`;
function card(e){
 return `<article class="card" style="--tone:${e.tone}">
 <a href="#${e.id}">${art(e)}<div><h2>${e.title}</h2><p>${e.desc}</p></div></a>
 ${bookmark(e)}</article>`;
}
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
function filter(){
 const input=norm(q.value);
 const matches=entries.filter(e=>{
  const hay=norm([e.title,e.desc,e.tags,e.first,e.sections.flat(2).join(' '),e.stage?(e.senior?senior:junior):''].join(' ').replace(/<[^>]*>/g,''));
  return input.split(' ').every(t=>hay.includes(t));
 });
 $('#clear').hidden=!q.value;
 $('kbd').hidden=!!q.value;
 $('.grid').innerHTML=matches.map(card).join('')||'<div class="empty"><h2>Ничего не найдено</h2><p>Попробуйте «укус», «лужа» или «падение».</p><button class="btn" data-reset>Сбросить поиск</button></div>';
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
function request(e){
 const age=e.id==='perelomi', poison=e.id==='otravlenie';
 return `<section class="request">
 <h2>К кому обратиться</h2><strong>${e.senior?senior:junior}</strong>
 <p>${e.tell||'Сообщите, сколько процентов здоровья потерял персонаж.'}</p>
 <details><summary>Составить запрос на лечение</summary>
 <form><div class="fields">
 <label>Потеря здоровья, %<input name="hp" type="number" step="any" min="0" max="100" placeholder="Например, 15" ${poison?'':'required'}></label>
 ${age?'<label>Возраст, луны<input name="age" type="number" min="0" step="any" placeholder="Например, 12" required></label>':''}
 ${poison?'<label>Причина отравления<input name="cause" maxlength="110" placeholder="Например, укус змеи"></label>':''}
 </div><output></output><button class="btn">${icon('copy')}Скопировать запрос</button></form>
 </details></section>`;
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);toast('Скопировано')}
 catch{window.prompt('Скопируйте текст вручную',value)}
}
function setupForm(e){
 const f=$('.request form');
 if(!f)return;
 function preview(){
  const data=new FormData(f), hp=data.get('hp'), age=data.get('age'), cause=data.get('cause')?.trim();
  f.elements.hp.setCustomValidity(e.id==='otravlenie'&&!hp&&!cause?'Укажите причину или потерю здоровья.':'');
  $('output').textContent='Здравствуйте! Нужна помощь. У персонажа '+(e.id==='utoplenie'?'травмы от утопления':e.title.toLowerCase())+'.'+(hp?' Потеря здоровья — '+hp+'%.':'')+(cause?' Причина — '+cause+'.':'')+(age?' Возраст в лунах — '+age+'.':'')+' Подскажите, пожалуйста, когда можно получить лечение?';
 }
 f.oninput=preview; preview();
 f.onsubmit=ev=>{ev.preventDefault();copy($('output').textContent)};
}
function detail(e){
 return `<div class="intro" style="--tone:${e.tone}">${art(e)}<h1>${e.title}</h1>${bookmark(e)}</div>
 <p class="first">${e.first}</p>${e.stage?request(e):''}
 ${e.sections.map(([heading,...parts])=>'<h2>'+heading+'</h2>'+parts.map(p=>Array.isArray(p)?'<ul>'+p.map(t=>'<li>'+t+'</li>').join('')+'</ul>':'<p>'+p+'</p>').join('')).join('')}
 ${gallery(e)}<a class="btn" href="#lecenie">${icon('leaf')}Как проходит лечение</a>`;
}
const extra={
 lecenie:['Как проходит лечение',`<p class="first">В Племени Луны лечением занимаются разные персонажи. Проверьте, кому написать, прежде чем отправляться за помощью.</p>
 <h2>1. Проверьте состояние</h2><p>После боя или падения сначала исключите <a href="#krovotechenie">кровотечение</a>. Пока оно продолжается, переходы и любые действия, кроме вылизывания, отнимают здоровье.</p>
 <h2>2. Выберите, к кому обратиться</h2>
 <h3>${junior}</h3><p><a href="#otravlenie">Отравление</a>, <a href="#kashel">кашель</a> и <a href="#perelomi">переломы</a>.</p>
 <h3>${senior}</h3><p><a href="#krovotechenie">Раны и кровотечение</a>, <a href="#utoplenie">травмы от утопления</a>.</p>
 <h2>3. Напишите жрецу</h2><p>Назовите недуг и процент потерянного здоровья. При переломе добавьте возраст персонажа, а при отравлении вместо процента можно назвать причину. В карточке недуга можно составить и скопировать сообщение для игры.</p>
 <h2>4. Следуйте указаниям жреца</h2><p>Если вы получили костоправ, уточните время снятия. <a href="#perelomi">Как пользоваться костоправом</a></p>`],
 about:['О справочнике',`<p>Здесь собраны игровые правила лечения персонажей Племени Луны. В основу справочника легла <a href="https://refresher.carrd.co/" target="_blank" rel="noopener">памятка болезней и недугов</a>. Из неё же взяты изображения стадий.</p>
 <h2>К кому обратиться за уточнениями</h2><p>Авторка памятки — Лужесветик (1559816).</p><p>Верховный совет — Крошечный Камешек (1457725).</p>
 <h2>Как пользоваться</h2><p>Нажмите / для быстрого поиска. Закладка на карточке добавляет её в избранное на этом устройстве. Ссылку на статью можно скопировать и отправить соплеменникам.</p><p>Текст запроса создаётся в браузере. Отправьте его жрецу самостоятельно в игре.</p>`]
};
function route(){
 const id=location.hash.slice(1), e=entries.find(item=>item.id===id);
 const fav=id==='favorites', more=Object.hasOwn(extra,id)?extra[id]:null;
 const main=!e&&!more&&!fav;
 home.hidden=!main; page.hidden=main;
 menu(false);
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash===(fav?'#favorites':id==='lecenie'?'#lecenie':'#home'))a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
 const title=e?.title||more?.[0]||(fav?'Избранное':'Болезни и недуги');
 document.title=title+' · Племя Луны';
 if(main){page.innerHTML='';filter()}
 else{
  const items=entries.filter(item=>saved.has(item.id));
  const favorites=items.length?'<div class="grid">'+items.map(card).join('')+'</div>':'<div class="empty"><p>Здесь появятся карточки, которые вы отметите закладкой.</p><a class="btn" href="#home">Открыть справочник</a></div>';
  page.className=fav?'wrap favorites':'reader';
  page.innerHTML=`<div class="actions"><a href="#home">${icon('back')}К справочнику</a>${fav?'':`<button id="share">${icon('link')}Скопировать ссылку</button>`}</div>`+
   (e?detail(e):`<h1>${title}</h1>${fav?favorites:more[1]}`);
  if(e)setupForm(e);
 }
 window.scrollTo(0,0);
}
document.addEventListener('click',ev=>{
 const target=ev.target;
 if($('nav').classList.contains('open'))menu(false);
 if(target.closest('[data-reset]'))clearSearch();
 if(target.closest('#share'))copy(location.href);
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
 if(ev.key==='Enter'&&document.activeElement===q)$('.card a')?.click();
});
window.addEventListener('hashchange',route);
route();
