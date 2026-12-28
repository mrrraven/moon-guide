// Сначала ищем характерные слова и события, затем обычные совпадения в статьях.
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
const situations={
 perelomi:{
  signs:/^(перелом|слом|костоправ|ушиб|паден|упал|пада[еют]|свалил|сорвал|разбил|срыв|соскольз|свалив|сбросил|вывих|хром|повредил|треснул)/,
  events:/^(скал|высот|лазал|лазан|уступ|обрыв|лап[ауы])/,
  hint:'Как отличить ушиб от перелома после падения и понять, нужен ли костоправ.'
 },
 krovotechenie:{
  signs:/^(кров|ран[аыиеуок]|ран$|поран|царап|расцарап|дерусь|дерут|подрал|драл|драк|бо[йяюе]|схватк|краб|напал|удар|покус|зализ|вылиз)/,
  events:/^(сражен|т[23]$|атак|куниц|ястреб|битв)/,
  hint:'При кровотечении каждый переход отнимает здоровье. Узнайте, как его остановить.'
 },
 otravlenie:{
  signs:/^(отрав|яд|укус|ужал|зме|медуз|паук|пчел|гнил|падал[ьи]|испорчен|тухл|протух|несъедоб|съе|сожра|проглот|скуша|поел|наел|тошн)/,
  events:/^(расщел|кам[ен]|мох|мха|пер[аоь]|кост[ьи]|дич|трав[ауы]|ныр|скат)/,
  hint:'Сверьте причину отравления с потерей здоровья и отметками на персонаже.'
 },
 kashel:{
  signs:/^(каш|закаш|покаш|просту[дж]|луж|напил|попил|выпил|пил[аи]?$|пить|пь[ею]|напит)/,
  events:/^(холод|замерз|мороз|вод[аыуеой]$|забол)/,
  hint:'Кот пил из лужи в холодную погоду? Посмотрите, как выглядит кашель в игре.'
 },
 utoplenie:{
  signs:/^(утоп|утон|тону|тоне|захлеб|плав|плы|всплы|засну|усну|сон$|спал|выныр)/,
  events:/^(вод[аыуеой]|вод$|ныр|скат|туннел|глубин|озер)/,
  hint:'Сон в воде и ловля ската могут привести к травме от утопления.'
 },
 blohi:{
  signs:/^(бло[хш]|клещ|раздражен|чес|чеш|зачес|зуд|паразит|почес|гряз|вычес|лохмат)/,
  events:/^(шерст|шкур|чистк|почист)/,
  hint:'Узнайте, с какой должности доступно лечение и кому написать о паразитах.'
 }
};
const searchIndex=entries.map(e=>({
 entry:e, title:norm(e.title), keywords:norm(e.title+' '+e.tags+' '+e.desc),
 text:norm([e.first,e.sections.flat(2).join(' '),e.senior?"верховный жрец вж советник свж":"любой лунный жрец лж"].join(' ').replace(/<[^>]*>/g,''))
}));
function recommend(input){
 const words=[...new Set(input.split(' '))];
 const terms=words.filter(w=>w.length>2||words.length===1);
 const bleeding=words.some(w=>w.startsWith('кров'))&&!/(нет|без) кров|кров[а-я]* (нет|не идет)/.test(input);
 const tick=words.some(w=>w.startsWith('клещ'));
 const inWater=/в (воду|воде|водах|озере|море|реке)|под вод/.test(input);
 const scores=searchIndex.map(({entry,title,keywords,text})=>{
  const rule=situations[entry.id];
  let score=0;
  for(const w of words){
   if(w.length<3&&w!=='яд'&&w!=='т2'&&w!=='т3')continue;
   if(w.startsWith('кров')&&!bleeding)continue;
   if(w.startsWith('укус')&&tick)continue;
   if(rule.signs.test(w))score+=12;
   else if(rule.events.test(w))score+=5;
   else if(title.startsWith(w))score+=8;
  }
  if(title===input)score+=40;
  if(entry.id==='krovotechenie'&&/(^| )т [23]( |$)/.test(input))score+=12;
  if(entry.id==='krovotechenie'&&bleeding)score+=25;
  if(entry.id==='otravlenie'&&input.includes('скат')&&/умертв|убил/.test(input))score+=12;
  if(entry.id==='utoplenie'&&input.includes('скат')&&/лов|пойма/.test(input))score+=12;
  if(entry.id==='utoplenie'&&inWater)score+=12;
  if(entry.id==='blohi'&&tick)score+=16;
  const literal=terms.length&&terms.every(w=>keywords.includes(w)||text.includes(w));
  return {entry,score,literal};
 });
 const strong=scores.some(r=>r.score>=12);
 const min=strong?10:1;
 const ranked=scores.filter(r=>r.score>=min).sort((a,b)=>b.score-a.score);
 return (ranked.length?ranked:scores.filter(r=>r.literal)).map(r=>r.entry);
}
