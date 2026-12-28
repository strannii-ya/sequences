import {drawScore as engrave,markScore} from './score.js?v=20261221.3';
import {stop,perform,playKeys,preparePiano,setPianoKey,eventParts,pausePiano,wakePiano,prepareMidiPiano,midiPianoReady,midiNoteOn,midiNoteOff,midiSustain,releaseMidi} from './audio.js?v=20261221.8';
import {createMidi} from './midi.js?v=20261221.2';
import {mountBuilder} from './builder.js?v=20261221.2';
import {mountModes,mountChords} from './modes.js?v=20261221.8';
import {labels} from './labels.js';
import {icon} from './icons.js?v=20261221.1';

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const root=$('#main'),rail=$('#rail'),languages=['ru','en','es','de'];
const params=new URLSearchParams(location.search),init=new URLSearchParams(window.launchHash.slice(1));
const dataFile=async name=>window.SQdata?.[name]??fetch('./data/'+name+'.json?v=20261228.5').then(r=>{if(!r.ok)throw Error(name);return r.json()});
let tg,midi,uid='',lang='ru',li=0,L={},seq,byID,reader,book,texts,allTranslations,mainList,groups,favorites,complete,played,homework,route='contents',backTo='contents',dispose=[],timer,theme,zoom=1,selectedKey=null,partBass=true,profile,repeat=false,seqFilters={type:'all',tag:'',query:''},topicSearch='',favSearch='',glossSearch='';
let menuOpen=false,previousScroll=0;
const t=(...strings)=>strings[li]??strings[0];
function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2750)}
const prefix=key=>'sequences.1.'+uid+key;
function load(key,fallback){try{return JSON.parse(localStorage.getItem(prefix(key)))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(prefix(key),JSON.stringify(value));return true}catch{toast(t('Не удалось сохранить на устройстве','Could not save on device','No se pudo guardar','Speichern fehlgeschlagen'));return false}}
function drawScore(node,events,opt={}){engrave(node,events,{zoom,...opt})}
function soundError(){toast(t('Не удалось загрузить рояль. Повторите попытку.','Unable to load piano. Please retry.','No se pudo cargar el piano. Vuelva a intentarlo.','Klavier konnte nicht geladen werden. Bitte erneut versuchen.'))}
function keyboardSound(notes){playKeys(notes).catch(soundError)}
function pianoKey(n,selected){setPianoKey(n,selected).catch(soundError)}
function context(){return {lang,t,icon,watchMidi:midi.watchKeys,drawScore,markScore,keyboardSound,preparePiano,pianoKey,mountPlayer,stop,toast,load,save}}
function button(name,label,attr='',cls=''){return `<button type="button" class="icon-btn ${cls}" title="${esc(label)}" aria-label="${esc(label)}" ${attr}>${icon(name)}</button>`}
function keyLabel(k){
  const m=k.endsWith('m'),letter=k[0],sign=k.slice(1,m?-1:undefined),alt=sign.replace(/b/g,'♭').replace(/#/g,'♯');
  if(['ru','de'].includes(lang)){
    let n=({Bb:'B',B:'H',Ab:'As',Eb:'Es',Gb:'Ges',Db:'Des',Cb:'Ces'})[letter+sign]||((letter==='B'?'H':letter)+sign.replace(/#/g,'is').replace(/b/g,'es'));
    return (m?n.toLowerCase():n)+'-'+(m?t('moll','','','Moll'):t('dur','','','Dur'))
  }
  return (lang==='es'?['do','re','mi','fa','sol','la','si']['CDEFGAB'.indexOf(letter)]:letter)+alt+' '+(m?L.minor:L.major).toLowerCase()
}
const shiftIndex=s=>(s%12+12)%12;
// The same column has the same key signature. The score library may use the
// other enharmonic spelling for a tonic (e.g. E-flat minor vs D-sharp minor).
const keyPairs = [
 ['Cb','Abm'],['Gb','Ebm'],['Db','Bbm'],['Ab','Fm'],['Eb','Cm'],
 ['Bb','Gm'],['F','Dm'],['C','Am'],['G','Em'],['D','Bm'],['A','F#m'],
 ['E','C#m'],['B','G#m'],['F#','D#m'],['C#','A#m']
];
const relativeOf = new Map(keyPairs.flatMap(([major,minor])=>[[major,minor],[minor,major]]));
let variantKey=null;
function relativeSelection(from,to,index,spelling){
 const current=index??shiftIndex(from.initialShift);
 const tonic=spelling??from.scores[current][0].key;
 return [shiftIndex(current+(to.minor?-3:3)),relativeOf.get(tonic)??null]
}
function spellVariant(line,target){
 if(!target||target===line[0].key)return line;
 const letters='CDEFGAB', steps=[0,2,4,5,7,9,11];
 const delta=(letters.indexOf(target[0])-letters.indexOf(line[0].key[0])+10)%7-3;
 // Shift the letter and, at C/B, the written octave. The sounding pitch stays fixed.
 function respell(note){
  const [,letter,signs,octave]=/^([A-G])([b#]*)(\d*)$/.exec(note);
  const a=letters.indexOf(letter),b=(a+delta+7)%7,wrap=Math.floor((a+delta)/7);
  const alter=steps[a]+(signs[0]==='b'?-1:1)*signs.length-steps[b]-12*wrap;
  return letters[b]+(alter<0?'b':'#').repeat(Math.abs(alter))+(octave?String(+octave+wrap):'')
 }
 return line.map(event=>{
  const key=event.key.replace(/^[A-G][b#]*/,respell);
  // A modulation may already have the only practical spelling for its key.
  if(!relativeOf.has(key))return event;
  const name=event.name.replace(/[A-G][♭♯]*/g,n=>
   respell(n.replaceAll('♯','#').replaceAll('♭','b')).replaceAll('#','♯').replaceAll('b','♭'));
  return {...event,key,name,notes:event.notes.map(respell)}
 })
}
function degree(s){return s==='ув. ⁶₅'?t(s,'Ger⁺⁶','6ª aum. al.','überm. ⁶₅'):s==='ув. ⁴₃'?t(s,'Fr⁺⁶','6ª aum. fr.','überm. ⁴₃'):s}
const setLanguage=()=>{
  const automatic=[tg?.initDataUnsafe?.user?.language_code,...(navigator.languages||[]),navigator.language].map(s=>s?.slice(0,2).toLowerCase()).find(v=>languages.includes(v))||'en';
  lang=languages.includes(profile)?profile:automatic;
  li=languages.indexOf(lang);document.documentElement.lang=lang;
  L=Object.fromEntries(Object.entries(labels).map(([k,v])=>[k,t(...v)]));
  book=allTranslations[li];texts=[book,...(li?book.reading:reader.reading)];
};
function setTheme(){
  // Older installs may still have the automatic theme saved.
  const color=theme==='graphite'||theme==='sage'?theme:'paper';
  document.documentElement.dataset.theme=color;
  for(const choice of $$('#theme button'))choice.setAttribute('aria-pressed',choice.value===color);
  const bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  $('meta[name=theme-color]').content=bg;
  if(tg?.isVersionAtLeast?.('6.1')){try{tg.setBackgroundColor(bg);if(tg.isVersionAtLeast('6.9'))tg.setHeaderColor(bg)}catch{}}
}
function toggleSet(set,key,item){if(set.has(item))set.delete(item);else set.add(item);save(key,[...set])}
function noteNames(event,bass=true){return eventParts(event).slice(0,bass?2:1).flat()}
function mountPlayer(node,events,opt={}){
  const {score,center,twice=false,active=-1}=opt;
  let loop=!!opt.loop,playing=false,local=0;
  node.innerHTML=`<div class="player"><div class="playrow">${button('play',L.play,'data-play','round-play')}<div class="play-center">${center??`<button class="listen" data-listen>${L.listen}</button>`}</div>${button('repeat',L.repeatLoop,'data-loop')}</div><label class="speed"><span>${L.tempo}</span><input aria-label="${L.tempo}" type="range" min="36" max="112" step="1" value="${speed}"></label></div>`;
  const play=$('[data-play]',node),loopBtn=$('[data-loop]',node),slider=$('input',node);
  function paintLoop(){
    loopBtn.setAttribute('aria-pressed',loop);
    play.classList.toggle('twice',twice&&!loop);
  }
  function showPlay(){
    play.innerHTML=icon(playing?'stop':'play');play.title=playing?L.stop:L.play;
    play.setAttribute('aria-label',play.title);
    if($('[data-listen]',node))$('[data-listen]',node).textContent=playing?L.stop:L.listen
  }
  function frame(i){
    if(score)markScore(score,i);
  }
  const toggle=()=>{
    if(playing){stop();return}
    if(!events.length)return;
    const run=++local;
    playing=true;showPlay();
    perform(events,{loop:()=>loop,speed:()=>speed,twice,bass:()=>typeof opt.bass==='function'?opt.bass():opt.bass!==false,frame,finish(){if(local===run){playing=false;showPlay();frame(active)}}}).catch(soundError)
  };
  play.onclick=toggle;
  const listen=$('[data-listen]',node);if(listen)listen.onclick=toggle;
  loopBtn.onclick=()=>{loop=!loop;paintLoop();opt.onLoop?.(loop)};
  function syncSlider(s){s.value=speed;s.style.setProperty('--pos',((speed-36)/76*100)+'%')}
  slider.oninput=()=>{speed=+slider.value;save('speed',speed);$$('.player input[type=range]').forEach(syncSlider)};
  syncSlider(slider);paintLoop();
  return ()=>{if(playing)stop();local++}
}
let speed=60;
const menuItems=()=>[
  ['contents','list',L.contents],['progressions','music',L.progressionLibrary],['chords','piano',L.chordLibrary],['modes','note',L.modeLibrary],['glossary','glossary',L.glossary],['favorites','bookmark',L.favorites],['builder','build',L.builder],['settings','settings',L.settings]
];
const sectionName=id=>menuItems().find(e=>e[0]===id)?.[2]||L.contents;
function menu(open){
  if(open)midi?.resetKeys();
  menuOpen=open;document.body.classList.toggle('menu-open',open);
  if(innerWidth<930){rail.inert=!open;root.inert=open}
  if(!window.telegramLaunch&&(navigator.standalone||matchMedia('(display-mode: standalone)').matches)){
    $('#menuStatus').hidden=!open;
    $('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue(open?'--rail':'--bg').trim()
  }
  if(open)$('#closeMenu')?.focus();else $('#menu')?.focus({preventScroll:true});
  syncBack()
}
function renderRail(){
  const activeTopic=detail()?byID.get(route.split('/')[1])?.topic:null;
  const current=activeTopic?null:detail()?backTo:route;
  const nav=([to,img,label])=>`<button class="nav-link ${current===to?'selected':''}" data-to="${to}" ${current===to?'aria-current="page"':''}>${icon(img)}<span>${label}</span></button>`;
  const items=menuItems();
  const roman=['I','II','III','IV','V','VI','VII'];
  const topics=book.chapters.map((chapter,c)=>{
   const rows=reader.chapterIDs.map((chapterID,i)=>{
    if(chapterID!==c)return '';
    const n=i+1;
    return `<button class="rail-topic" data-rail-topic="${n}" ${n===activeTopic?'aria-current="page"':''}>
     <span class="num">${String(n).padStart(2,'0')}</span><span>${esc(book.titles[i])}</span>
     ${complete.has(n)?`<span role="img" aria-label="${esc(L.completed)}">${icon('target')}</span>`:''}</button>`
   }).join('');
   return `<section class="rail-chapter"><h2>${roman[c]}. ${esc(chapter)}</h2>${rows}</section>`
  }).join('');
  const scroll=$('.rail-scroll',rail)?.scrollTop||0;
  rail.innerHTML=`<div class="brand-row"><button data-to="contents" class="brand"><img src="./Sequences.png" alt="">Sequences</button>${button('close',L.closeMenu,'id="closeMenu"')}</div>
  <nav class="rail-scroll">${items.slice(0,1).map(nav).join('')}<hr>${items.slice(1,5).map(nav).join('')}<hr>${items.slice(5,7).map(nav).join('')}<hr>${topics}</nav>
  <div class="rail-foot">${nav(items[7])}</div>`;
  if(scroll)$('.rail-scroll',rail).scrollTop=scroll;
  rail.inert=innerWidth<930&&!menuOpen;
  $('#closeMenu').onclick=()=>menu(false);
  $('#shade').onclick=()=>menu(false);$('#shade').ariaLabel=L.closeMenu;
}
function header(title,extra='',kind=''){
 return `<header class="page-head ${kind}"><div class="head-title">${button('menu',L.menuLabel,'id="menu"','mobile-menu')}<h1>${esc(title)}</h1></div>${extra}</header>`
}
const detail=()=>route.startsWith('e/');
function syncBack(){
 if(tg?.isVersionAtLeast?.('6.1'))(menuOpen||route!=='contents')?tg.BackButton.show():tg.BackButton.hide()
}
function back(){
 const dialog=$('dialog[open]');if(dialog){dialog.close();return}
 if(menuOpen)return menu(false);
 if(detail()&&route.split('/')[2])return go(route.split('/').slice(0,2).join('/'),true);
 go(detail()?backTo:'contents',true)
}
// The two floating controls and the numbers stay above both moving pages.
// Both pages are rendered at their own natural height during the horizontal turn.
let turn=null;
function pageMotion(from,to){
 if(from===to||!root.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const [,a,section]=from.split('/'),[,b,nextSection]=to.split('/');
 const prev=byID.get(a),next=byID.get(b),article=$('#article');
 const same=prev&&next&&prev.topic&&prev.topic===next.topic;
 const exercise=same&&!section&&!nextSection;
 const direction=exercise?Math.sign(Number(basename(next))-Number(basename(prev))):0;
 if(direction&&article){
  const exampleCount=article.parentElement.style.getPropertyValue('--example-count');
  const bounds=article.getBoundingClientRect();
  return ()=>{
   const incoming=$('#article'),width=innerWidth;
   if(!incoming)return;
   const layer=document.createElement('div');
   layer.inert=true;layer.setAttribute('aria-hidden','true');
   layer.className='turn-out';
   if(exampleCount)layer.style.setProperty('--example-count',exampleCount);
   for(const node of [article,...$$('[id]',article)])node.removeAttribute('id');
   Object.assign(article.style,{position:'absolute',left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px'});
   layer.append(article);document.body.append(layer);
   const timeline={duration:220,easing:'ease-in-out',fill:'both'};
   const x=sign=>({transform:'translate3d('+sign*width+'px,0,0)'});
   const leaving=article.animate([x(0),x(-direction)],timeline);
   const entering=incoming.animate([x(direction),x(0)],timeline);
   // A paused web view may stop its animation clock when Telegram is minimized.
   const state=turn={cancel(){
    clearTimeout(state.timer);entering.onfinish=null;entering.cancel();leaving.cancel();layer.remove();turn=null
   }};
   entering.onfinish=()=>{
    if(turn!==state)return;
    const pending=state.pending;state.cancel();
    if(pending&&pending!==route)go(pending)
   };
   state.timer=setTimeout(entering.onfinish,275)
  }
 }
 if(exercise&&article){
  const before=$('#sheet')?.getBoundingClientRect().height;
  return ()=>{
   const sheet=$('#sheet'),active=$('.mode-row .active');
   if(!sheet||!before)return;
   const end=sheet.getBoundingClientRect().height;
   const opts={duration:180,easing:'ease-in-out'};
   sheet.animate([{height:before+'px',overflow:'hidden'},{height:end+'px',overflow:'hidden'}],opts);
   $('#score')?.animate([{opacity:.25},{opacity:1}],opts);
   active?.classList.add('glide')
  }
 }
 const shift=same?(nextSection?18:-18):next?32:prev?-24:0;
 return ()=>{
  const targets=same?[$('#article')]:next?$$('.detail-page > h1,#article,.detail-page > .return'):[root];
  for(const el of targets)el?.animate([{opacity:.35,transform:'translate3d('+shift+'px,0,0)'},{opacity:1,transform:'none'}],{duration:210,easing:'cubic-bezier(.22,.68,.28,1)'})
 }
}
function go(next,replace=false,keep=false,fromTopicMenu=false){
 if(turn){
  if(!menuOpen&&!replace&&$('.numbers')&&$$('.numbers button').some(b=>b.dataset.to===next)){turn.pending=next;return}
  turn.cancel()
 }
 if(menuOpen)menu(false);
 const animate=pageMotion(route,next);
 if(fromTopicMenu){backTo='contents';previousScroll=0;topicSearch=''}
 else if(!detail()&&next.startsWith('e/')){backTo=route;previousScroll=window.scrollY}
 const restore=detail()&&next===backTo;
 const fromId=route.split('/')[1],toId=next.split('/')[1];
 if(toId!==fromId){
  const before=byID.get(fromId),after=byID.get(toId);
  if(before&&after&&basename(before)===basename(after)){
   [selectedKey,variantKey]=relativeSelection(before,after,selectedKey,variantKey)
  }else{
   selectedKey=null;variantKey=null;partBass=true;repeat=false
  }
 }
 const old=window.scrollY;
 route=next;
 const link='#/'+route;
 if(!window.telegramLaunch){try{history[replace?'replaceState':'pushState']({route,backTo,previousScroll},'',link)}catch{}}
 render();
 window.scrollTo(0,keep?old:restore?previousScroll:0);
 animate?.()
}
window.onpopstate=e=>{
 if(window.telegramLaunch)return;
 const from=route;route=e.state?.route||location.hash.replace(/^#\//,'')||'contents';
 if(e.state?.backTo)backTo=e.state.backTo;
 selectedKey=null;variantKey=null;repeat=false;render();
 if(from.startsWith('e/')&&!detail())window.scrollTo(0,previousScroll)
};
function basename(item){return item.id.replace(/m$/,'')}
const examples=n=>groups[n]||[];
const bookmark=n=>button('bookmark',favorites.has(n)?L.inFavorites:L.addFavorite,`data-fav="${n}" aria-pressed="${favorites.has(n)}"`,'bm');
function fold(s){return s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('♭','b').replaceAll('♯','#').replace(/[\s–\-—→|·]+/g,' ').trim()}
function searchUI(label,val){return `<label class="search">${icon('search')}<input id="find" type="search" autocomplete="off" aria-label="${esc(label)}" placeholder="${esc(label)}" value="${esc(val)}"></label>`}
function empty(text){return `<div class="empty">${icon('search')}<p>${esc(text)}</p></div>`}
function topicPage(){
 const only=route==='favorites';
 let q=only?favSearch:topicSearch;
 root.innerHTML=header(sectionName(route),searchUI(L.search,q),'catalog-head')+`<div id="results"></div>`;
 function list(){
  const term=fold(q);
  const html=book.chapters.map((chapter,c)=>{
   let ids=reader.chapterIDs.map((v,i)=>v===c?i+1:0).filter(n=>n&&(!only||favorites.has(n))&&(!term||fold([String(n).padStart(2,'0'),chapter,book.titles[n-1],texts[n-1].goal].join(' ')).includes(term)||seq.some(e=>e.topic===n&&(fold(e.titles[li]).includes(term)||e.scores[shiftIndex(e.initialShift)].some(a=>fold(a.name.split('/')[0])===term)))));
   if(!ids.length)return '';
   return `<section class="chapter"><h2>${esc(chapter)}</h2><div class="rows">${ids.map(n=>`<div class="topic-row">
     <button class="topic-link" data-to="e/${examples(n)[0].id}"><span class="num">${String(n).padStart(2,'0')}</span><span>${esc(book.titles[n-1])}</span>${complete.has(n)?icon('target'):''}</button>${bookmark(n)}</div>`).join('')}</div></section>`
  }).join('');
  $('#results').innerHTML=html||empty(only&&!favorites.size?L.noFavorites:L.nothingFound);
 }
 const input=$('#find');input.oninput=()=>{q=input.value;if(only)favSearch=q;else topicSearch=q;list()};
 list()
}
function genres(){return {blues:t('Блюз','Blues','Blues','Blues'),jazz:t('Джаз','Jazz','Jazz','Jazz'),rock:t('Рок','Rock','Rock','Rock'),pop:t('Поп','Pop','Pop','Pop'),waltz:t('Вальс','Waltz','Vals','Walzer'),country:t('Кантри','Country','Country','Country'),soul:t('Соул / R&B','Soul / R&B','Soul / R&B','Soul / R&B'),funk:t('Фанк','Funk','Funk','Funk'),folk:t('Фолк','Folk','Folk','Folk'),postrock:t('Пост-рок','Post-rock','Post-rock','Post-Rock')}}
function options(items,selected){return items.map(([id,label])=>`<option value="${esc(id)}" ${String(id)===String(selected)?'selected':''}>${esc(label)}</option>`).join('')}
function picker(id,label,items,selected){return `<label class="picker"><select aria-label="${esc(label)}" id="${id}">${options(items,selected)}</select>${icon('chevron')}</label>`}
function segments(items,selected,action){return `<div class="segmented">${items.map(([id,label])=>`<button data-${action}="${id}" aria-pressed="${selected===id}" class="${selected===id?'active':''}">${esc(label)}</button>`).join('')}</div>`}
function degreePreview(item){
 const line=item.scores[shiftIndex(item.initialShift)];
 const steps=line.filter(e=>e.upperLength!==0).map(e=>degree(e.degree));
 return (item.genre?steps.filter((step,i)=>step!==steps[i-1]):steps).join(' – ')
}
function progressions(){
 const f=seqFilters,gen=genres();
 const all=t('Все','All','Todo','Alle'),source=t('По темам','By topic','Por tema','Themen'),kind=t('По жанрам','By genre','Por género','Genres');
 root.innerHTML=header(L.progressionLibrary,searchUI(t('Название, аккорды или ступени','Name, chords or degrees','Título, acordes o grados','Name, Akkorde oder Stufen'),f.query),'catalog-head')+
 `<div class="seq-filters">${segments([['all',all],['topic',source],['genre',kind]],f.type,'source')}${f.type==='all'?'':picker('tag',f.type==='topic'?source:kind,[['',all],...(f.type==='topic'?book.titles.map((title,i)=>[''+(i+1),title]):Object.entries(gen))],f.tag)}</div><div id="results"></div>`;
 function list(){
 const q=fold(f.query);
 const titles=new Map();
 for(const a of mainList){
   if(f.type==='topic'&&(!a.topic||f.tag&&+f.tag!==a.topic))continue;
   if(f.type==='genre'&&(!a.genre||f.tag&&f.tag!==a.genre))continue;
   const title=a.genre?gen[a.genre]:book.titles[a.topic-1];
   const item=[a,byID.get(a.id+'m')].find(x=>{
     if(!x)return false;
     const ev=x.scores[shiftIndex(x.initialShift)];
     return !q||fold([x.titles[li],title,li?x.goals[li-1]:x.goal,ev.map(v=>degree(v.degree)).join(' '),ev.map(v=>v.name).join(' ')].join(' ')).includes(q)
       ||(x.genre&&fold(degreePreview(x)).includes(q))
   });
   if(!item)continue;
   if(!titles.has(title))titles.set(title,[]);
   titles.get(title).push(item)
 }
 $('#results').innerHTML=[...titles].map(([title,items])=>`<section class="chapter"><h2>${esc(title)}</h2><div class="rows">${items.map(a=>{
   return `<button class="seq-item" data-to="e/${a.id}"><span>${esc(a.titles[li])}${played.has(a.id)?icon('target'):''}</span><small>${esc(degreePreview(a))}</small></button>`
 }).join('')}</div></section>`).join('')||empty(t('Ничего не найдено','No results','Sin resultados','Keine Treffer'))
 }
 $('#find').oninput=e=>{f.query=e.target.value;list()};
 if($('#tag'))$('#tag').onchange=e=>{f.tag=e.target.value;list()};
 $$('[data-source]').forEach(b=>b.onclick=()=>{f.type=b.dataset.source;f.tag='';progressions()});
 list()
}
function glossary(){
 root.innerHTML=header(L.glossary,searchUI(L.termSearch,glossSearch),'catalog-head')+'<section class="rows terms" id="results"></section>';
 const list=()=>{$('#results').innerHTML=book.terms.filter(o=>fold(o.name+' '+o.meaning).includes(fold(glossSearch))).sort((a,b)=>a.name.localeCompare(b.name,lang)).map(o=>`<details><summary>${esc(o.name)}${icon('chevron')}</summary><p>${music(o.meaning)}</p></details>`).join('')||empty(L.noTerms)};
 $('#find').oninput=e=>{glossSearch=e.target.value;list()};list()
}
// Accents follow the whole progression, including inversions and local dominants.
// Require a sequence so that isolated numbers and words like "I" stay in plain text.
const romanDegree = /[♭♯]?(?:[IViv]+|DD|K)(?:maj|dim)?[°ø]?[0-9⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]*(?:\([♭♯0-9,]+\))?(?:\/[♭♯]?[IViv]+)?/.source;
const degreeChainPattern = new RegExp('(^|[\\s(«“„])('+
 romanDegree+'(?:–'+romanDegree+')+'+
 '|[♭♯]?[1-7](?:–[♭♯]?[1-7])+)(?=$|[\\s,.!?:;)…»”])','gu');
function music(value){
 return esc(value).replace(degreeChainPattern,'$1<em>$2</em>')
  .replace(/(^|[\s(«“„–—])([A-H](?:[♯♭b#])?(?:m|maj|min|dim|sus|°)?(?:\d+)?(?:\/[A-G][♭♯]?)?(?:-dur|-moll|-Dur|-Moll)?)(?=$|[\s,.!?:…)–»])/gu,
   (match,before,chord,index,source)=>{
    if(chord==='A'&&(lang==='en'||lang==='es')&&/^ (?!minor\b|major\b)[a-z]/.test(source.slice(index+match.length)))return match;
    return before+'<em>'+chord+'</em>'
   })
}
function sections(arr){return arr.map(s=>`<section class="copy">${s.title?'<h3>'+music(s.title)+'</h3>':''}${s.paragraphs.map(p=>`<p>${music(p)}</p>`).join('')}</section>`).join('')}
function toggleAllowed(item){
 return ![10,11,12].includes(item.topic)&&item.scores.every(events=>events.every(e=>e.notes.length>=4&&!e.name.includes('/')&&e.upperLength==null&&e.bassLength==null&&e.notes.slice(1).some(n=>n.slice(0,-1)===e.notes[0].slice(0,-1))))
}
function lessonScore(item){
 const original=shiftIndex(item.initialShift),k=selectedKey??original,ev=[];
 const lines=item.scores.map((line,i)=>i===k?spellVariant(line,variantKey):line);
 const panel=$('#sheet'),canBass=toggleAllowed(item);
 let bass=canBass?partBass:true,cancelMotion;
 panel.innerHTML='<div style="position:relative;overflow:hidden"><div class="key-path" hidden></div><div id="score"></div></div><div id="transport" class="lesson-transport"></div>';
 const staff=$('#score'),box=staff.parentElement,keys=$('.key-path',box);
 function notes(key){
  const animate=box.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const old=animate&&staff.firstElementChild;
  // Resume a quick second tap from the currently visible height.
  const from=old&&box.getBoundingClientRect().height,top=old&&staff.offsetTop;
  cancelMotion?.();
  const active=key==null?Number($('.is-active',staff)?.dataset.scoreIndex??-1):-1;
  if(key!=null){
   // Keep the transport, speed slider and event array mounted across key changes.
   ev.splice(0,ev.length,...lines[key].map(o=>({...o,degree:degree(o.degree)})));
   const reference=$('#taskKey');
   reference.hidden=key===original;
   reference.textContent=t('Задание в','Task in','Ejercicio en','Aufgabe in')+' '+keyLabel(item.scores[original][0].key);
   const path=ev.filter((e,i)=>e.key!==ev[i-1]?.key).map(e=>keyLabel(e.key));
   keys.hidden=path.length<2;keys.textContent=path.join(' → ')
  }
  drawScore(staff,ev,{bass,active,onTap:i=>{keyboardSound(noteNames(ev[i],bass));markScore(staff,i)}});
  if(!old)return;
  // Resize only the clipping box. Both engraved SVGs retain their natural proportions.
  const to=box.getBoundingClientRect().height,timing={duration:180,easing:'ease-in-out'};
  old.setAttribute('aria-hidden','true');old.setAttribute('inert','');
  Object.assign(old.style,{position:'absolute',top:top+'px',left:'0',pointerEvents:'none'});
  box.append(old);
  const slide=box.animate([{height:from+'px'},{height:to+'px'}],timing);
  const outgoing=old.animate([{opacity:1},{opacity:0}],{...timing,fill:'forwards'});
  const incoming=staff.animate([{opacity:0},{opacity:1}],timing);
  cancelMotion=slide.onfinish=()=>{
   slide.onfinish=null;slide.cancel();incoming.cancel();outgoing.cancel();old.remove();cancelMotion=null
  }
 }
 notes(k);
 const center=picker('key',L.keyPicker,lines.map((line,i)=>[i,keyLabel(line[0].key)]),k)+(canBass?`<button id="bass" class="chip bass-option" aria-pressed="${bass}">${t('Бас','Bass','Bajo','Bass')}</button>`:'');
 const release=mountPlayer($('#transport'),ev,{score:staff,twice:item.loop,bass:()=>bass,center,loop:repeat,onLoop:v=>repeat=v});
 $('#key').onchange=e=>{
  selectedKey=+e.target.value;
  variantKey=lines[selectedKey][0].key;
  stop();notes(selectedKey)
 };
 if(canBass)$('#bass').onclick=e=>{partBass=bass=!bass;e.currentTarget.setAttribute('aria-pressed',bass);notes()};
 dispose.push(()=>{cancelMotion?.();release()})
}
function practice(item,n){
 const parent=basename(item),minor=byID.get(parent+'m'),base=byID.get(parent);
 const idx=n?examples(n).indexOf(base):-1,more=n&&idx+1<examples(n).length;
 const original=item.scores[shiftIndex(item.initialShift)][0].key;
 const a=li?book.analyses[item.id]:item;
 $('#article').innerHTML=`<div class="mode-row">${minor?segments([['major',L.major],['minor',L.minor]],item===base?'major':'minor','variant'):''}${n?`<h2 class="example-name">${esc(item.titles[li])}</h2>`:''}</div>
 <div class="card sheet" id="sheet"></div>
 <div class="task copy"><h3>${t('Задача','Task','Objetivo','Aufgabe')}</h3><small id="taskKey" hidden></small><p>${music(li?item.goals[li-1]:item.goal)}</p></div>
 <details class="card analysis"><summary>${L.analysis}${icon('chevron')}</summary><p class="muted">${t('Исходная тональность','Original key','Tonalidad original','Ausgangstonart')} · ${keyLabel(original)}</p>${sections(a.sections)}<section class="copy"><h3>${L.discuss}</h3><p>${music(a.discuss)}</p></section></details>
 <div class="spread exercise-footer"><button id="played" class="mark"></button>
 ${n?`<button class="chip" data-to="e/${more?examples(n)[idx+1].id:item.id+'/tasks'}">${more?L.nextExercise:L.homework}</button>`:''}</div>
 ${n?`<div class="numbers" role="group" aria-label="${L.exercise}">${examples(n).map((ex,i)=>`<button data-to="e/${ex.id+(item.id.endsWith('m')&&byID.has(ex.id+'m')?'m':'')}" class="${idx===i?'current':''}" aria-label="${L.exercise} ${i+1}" ${idx===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div>`:''}`;
 function check(){
  const p=played.has(item.id);$('#played').innerHTML=icon('target')+(p?L.played:L.markExercise);$('#played').setAttribute('aria-pressed',p)
 }
 check();$('#played').onclick=()=>{toggleSet(played,'played',item.id);check()};
 $$('[data-variant]').forEach(b=>b.onclick=()=>{const v=b.dataset.variant==='minor'?minor:base;if(item!==v)go('e/'+v.id,true,true)});
 lessonScore(item)
}
function theory(item,n){
 const unit=texts[n-1],raw=reader.figures[n],translation=li?book.figures[n]:null;
 const fig=n===1?{afterSection:3,title:book.caption,caption:'',systems:[{heading:'',key:'C',chords:examples(1)[0].scores[0]}]}:raw;
 const illustration=()=>{
  const layers=translation?.layers||fig.layers;
  return `<div class="card diagram"><h3>${esc(translation?.title||fig.title)}</h3>
   ${layers?`<table>${layers.map(l=>`<tr><th>${esc(l.label)}</th>${l.cells.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`:''}
   ${fig.systems.map((s,i)=>`<div class="system"><div class="spread">${esc(translation?.headings[i]??s.heading)}${button('play',L.play,'data-figure="'+i+'"','round-play')}</div><div class="staff"></div></div>`).join('')}
   <p>${music(translation?.caption||fig.caption)}</p></div>`
 };
 $('#article').innerHTML=`<article class="reading">
   <div class="copy">
     <p class="lead">${music(unit.goal)}</p>
     <p class="purpose">${music(unit.purpose)}</p>
   </div>
   <details class="card"><summary>${L.prep}${icon('chevron')}</summary>
   <ol>${unit.preparation.map(s=>`<li>${music(s)}</li>`).join('')}</ol>
   <h3>${L.topics}</h3><ul>${unit.topics.map(s=>`<li>${music(s)}</li>`).join('')}</ul></details>
   ${unit.sections.map((s,i)=>sections([s])+(fig&&fig.afterSection===i+1?illustration():'')).join('')}
   <button class="primary" data-to="e/${item.id}">${L.backToExercise}</button></article>`;
 $$('.system').forEach((el,i)=>{
   const sys=fig.systems[i],events=sys.chords.map(c=>({length:4,end:true,...c,key:sys.key,degree:degree(c.degree)}));
   const score=$('.staff',el),play=$('[data-figure]',el);
   drawScore(score,events,{onTap:j=>{keyboardSound(events[j].notes);markScore(score,j)}});
   let playing=false;
   play.onclick=()=>{
    if(playing)return stop();
    stop();playing=true;play.innerHTML=icon('stop');play.ariaLabel=L.stop;
    perform(events,{speed:()=>speed,loop:()=>false,bass:()=>true,frame:j=>markScore(score,j),finish:()=>{playing=false;play.innerHTML=icon('play');play.ariaLabel=L.play;markScore(score,-1)}}).catch(soundError)
   }
 })
}
function assignments(item,n){
 const unit=texts[n-1];
 $('#article').innerHTML=`<div class="reading"><h2>${L.homework}</h2>
  ${unit.homework.map((h,i)=>`<label class="card assignment"><input data-task="${n+'-'+i}" type="checkbox" ${homework.has(n+'-'+i)?'checked':''}><span><b>${esc(h.title)}</b><span>${music(h.task)}</span></span></label>`).join('')}
  <label class="notes"><b>${L.notes}</b><textarea id="notes" rows="5" placeholder="${esc(L.addNote)}">${esc(load('notes.'+n,''))}</textarea></label>
  <div class="spread exercise-footer"><button class="mark" id="done"></button>${n<26?`<button class="primary" data-to="e/${examples(n+1)[0].id}">${L.nextLesson}</button>`:''}</div></div>`;
 $('#notes').oninput=e=>save('notes.'+n,e.target.value);
 $$('[data-task]').forEach(el=>el.onchange=()=>toggleSet(homework,'homework',el.dataset.task));
 const check=()=>{const on=complete.has(n);$('#done').innerHTML=icon('target')+(on?L.completed:L.complete);$('#done').setAttribute('aria-pressed',on)};
 check();$('#done').onclick=()=>{toggleSet(complete,'complete',n);check();renderRail()}
}
const compactLesson=matchMedia('(orientation:landscape) and (max-height:520px)');
function placeExerciseBar(numbers){
 // Keep the bar outside the animated article in both orientations.
 const page=$('.detail-page');
 page.append(numbers);
 page.style.setProperty('--example-count',numbers.children.length);
 const reveal=()=>{
  const active=$('.current',numbers);
  if(active&&numbers.scrollWidth>numbers.clientWidth)
   numbers.scrollLeft=active.offsetLeft+(active.offsetWidth-numbers.clientWidth)/2
 };
 reveal();
 const resize=window.ResizeObserver&&new ResizeObserver(reveal);
 resize?.observe(numbers);
 const rotate=()=>{
  const playing=compactLesson.matches&&$('#sheet')?.getBoundingClientRect().bottom>0;
  if(playing)requestAnimationFrame(()=>{
    if(!numbers.isConnected||!compactLesson.matches)return;
    const sheet=$('#sheet'),safe=parseFloat(getComputedStyle(root).paddingTop)||0;
    const y=sheet.getBoundingClientRect().top;
    if(y<safe)window.scrollBy(0,y-safe-3)
  })
 };
 compactLesson.addEventListener?.('change',rotate);
 dispose.push(()=>{resize?.disconnect();compactLesson.removeEventListener?.('change',rotate)})
}
function details(){
 const [,id,sub]=route.split('/'),item=byID.get(id),n=item.topic;
 const title=n?book.titles[n-1]:item.titles[li];
 const tool=(name,label,target)=>button(name,label,'data-to="e/'+id+(sub===target?'':'/'+target)+'" aria-pressed="'+(target===sub)+'"');
 const actions=n?`<div class="tools">${tool('book',L.theory,'theory')+tool('tasks',L.homework,'tasks')+bookmark(n)}</div>`:'';
 root.innerHTML=`<div class="detail-page">
  ${button('menu',L.menuLabel,'id="menu"','mobile-menu')}
  <button class="return row" data-back>${icon('left')}<span>${sub?L.backToExercise:sectionName(backTo)}</span></button>
  ${actions}<h1>${esc(title)}</h1><div id="article"></div></div>`;
 $('[data-back]').onclick=back;
 if(n&&sub==='theory')theory(item,n);
 else if(n&&sub==='tasks')assignments(item,n);
 else{
  practice(item,n);
  const numbers=$('.numbers',root);
  if(numbers)placeExerciseBar(numbers)
 }
}
function webShortcut(){
 if(navigator.standalone || ['standalone','minimal-ui','window-controls-overlay'].some(mode=>matchMedia('(display-mode: '+mode+')').matches))return;
 const android=/Android/i.test(navigator.userAgent);
 const slot=document.createElement('section');
 slot.className='card shortcut';
 slot.innerHTML=`
  <button type="button" class="full" id="web-shortcut" aria-expanded="false" aria-controls="shortcut-guide">
   <img src="./Sequences.png" alt="" width="34" height="34">
   ${t('На домашний экран','Add to Home Screen','Añadir a la pantalla de inicio','Zum Home-Bildschirm hinzufügen')}${icon('chevron')}
  </button>
  <div id="shortcut-guide" hidden>
   ${segments([['ios','iPhone / iPad'],['android','Android']],android?'android':'ios','device')}
   <div id="shortcut-steps" aria-live="polite"></div>
  </div>`;
 $('.info',root).before(slot);
 const button=$('#web-shortcut',slot),guide=$('#shortcut-guide',slot),steps=$('#shortcut-steps',slot);
 const choices=$$('[data-device]',guide);
 const iosSteps=[
  t('В Safari откройте Sequences и нажмите {share} <b>«Поделиться»</b>. На iPhone эта кнопка может быть в меню «…».',
    'Open Sequences in Safari and tap {share} <b>Share</b>. On iPhone, look in the … menu if needed.',
    'Abra Sequences en Safari y toque {share} <b>Compartir</b>. En el iPhone, busque el botón en el menú «…».',
    'Öffnen Sie Sequences in Safari und tippen Sie auf {share} <b>Teilen</b>. Auf dem iPhone finden Sie die Taste ggf. im Menü „…“.').replace('{share}',icon('share')),
  t('Выберите {add} <b>«На экран „Домой“»</b>. На iPad сначала нажмите «Показать больше», если нужно.',
    'Choose {add} <b>Add to Home Screen</b>. On iPad, tap Show More first if needed.',
    'Elija {add} <b>Añadir a pantalla de inicio</b>. En el iPad, toque «Mostrar más» si es necesario.',
    'Wählen Sie {add} <b>Zum Home-Bildschirm</b>. Tippen Sie auf dem iPad ggf. zuerst auf „Mehr anzeigen“.').replace('{add}',icon('addSquare')),
  t('Включите «Открыть как веб-приложение», если есть такой переключатель. Нажмите <b>«Добавить»</b>.',
    'Turn on Open as Web App if available, then tap <b>Add</b>.',
    'Active «Abrir como app web» si aparece la opción y toque <b>Añadir</b>.',
    'Aktivieren Sie „Als Web-App öffnen“, falls verfügbar, und tippen Sie auf <b>Hinzufügen</b>.')
 ];
 const androidSteps=[
  t('Откройте Sequences в Chrome и нажмите {more} рядом с адресной строкой.',
    'Open Sequences in Chrome and tap {more} next to the address bar.',
    'Abra Sequences en Chrome y toque {more} junto a la barra de direcciones.',
    'Öffnen Sie Sequences in Chrome und tippen Sie neben der Adressleiste auf {more}.').replace('{more}',icon('more')),
  t('Выберите <b>«Установить и создать ярлык»</b> или «Добавить на главный экран».',
    'Choose <b>Install and create shortcut</b> or Add to Home screen.',
    'Elija <b>Instalar y crear acceso directo</b> o «Añadir a pantalla de inicio».',
    'Wählen Sie <b>Installieren und Verknüpfung erstellen</b> oder „Zum Startbildschirm hinzufügen“.'),
  t('Нажмите <b>«Установить»</b> и подтвердите. Если доступен только ярлык, выберите «Создать ярлык».',
    'Tap <b>Install</b> and confirm. If only a shortcut is available, choose Create shortcut.',
    'Toque <b>Instalar</b> y confirme. Si solo se ofrece un acceso directo, elija «Crear acceso directo».',
    'Tippen Sie auf <b>Installieren</b> und bestätigen Sie. Falls nur eine Verknüpfung möglich ist, wählen Sie „Verknüpfung erstellen“.')
 ];
 function show(device){
  for(const el of choices){
   const active=el.dataset.device===device;
   el.classList.toggle('active',active);
   el.setAttribute('aria-pressed',active)
  }
  const ios=device==='ios';
  steps.innerHTML='<ol>'+(ios?iosSteps:androidSteps).map(step=>'<li>'+step+'</li>').join('')+'</ol>';
 }
 function reveal(){
  const rect=slot.getBoundingClientRect();
  if(rect.bottom>innerHeight-12)slot.scrollIntoView({block:rect.height>innerHeight-86?'start':'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }
 for(const el of choices)el.onclick=()=>{show(el.dataset.device);reveal()};
 button.onclick=()=>{
  guide.hidden=!guide.hidden;
  button.setAttribute('aria-expanded',!guide.hidden);
  if(!guide.hidden){
   if(!steps.childElementCount)show(android?'android':'ios');
   reveal()
  }
 };
}
function homeShortcut(){
 if(!window.telegramLaunch)return webShortcut();
 if(!tg?.isVersionAtLeast?.('8.0')||typeof tg.addToHomeScreen!=='function')return;
 const slot=document.createElement('div'),add=document.createElement('button'),hint=document.createElement('p');
 add.className='chip full';
 add.textContent=t('Добавить значок на экран «Домой»','Add a Home Screen shortcut','Añadir un acceso directo a la pantalla de inicio','Verknüpfung zum Startbildschirm hinzufügen');
 hint.setAttribute('role','status');
 slot.append(add,hint);
 $('.preferences').insertBefore(slot,$('.info'));
 const added=()=>{
   slot.remove();
   toast(t('Значок Sequences добавлен','Sequences shortcut added','Se añadió el acceso directo a Sequences','Sequences-Verknüpfung hinzugefügt'))
 };
 const failed=()=>{
   hint.textContent=t('Telegram не смог добавить значок. Попробуйте ещё раз.','Telegram couldn’t add the shortcut. Please try again.','Telegram no pudo añadir el acceso directo. Vuelva a intentarlo.','Telegram konnte die Verknüpfung nicht hinzufügen. Bitte versuchen Sie es erneut.')
 };
 add.onclick=()=>{
   hint.textContent=t('Подтвердите добавление в Telegram. Если окно не открылось, проверьте, есть ли уже значок Sequences на экране «Домой».','Confirm in Telegram. If no prompt appears, check your Home Screen for the Sequences icon.','Confirme en Telegram. Si no aparece el aviso, busque el icono de Sequences en la pantalla de inicio.','Bestätigen Sie in Telegram. Falls keine Anfrage erscheint, suchen Sie auf dem Startbildschirm nach dem Sequences-Symbol.');
   try{tg.addToHomeScreen()}catch{failed()}
 };
 if(tg.onEvent&&tg.offEvent){
   for(const [event,handler] of [['homeScreenAdded',added],['homeScreenFailed',failed]]){
     tg.onEvent(event,handler);
     dispose.push(()=>tg.offEvent(event,handler))
   }
 }
 try{tg.checkHomeScreenStatus?.(status=>{if(status==='unsupported'||status==='added')slot.remove()})}catch{slot.remove()}
}
function settings(){
 const themes=[['paper',t('Бумага','Paper','Papel','Papier')],['graphite',t('Графит','Graphite','Grafito','Graphit')],['sage',t('Шалфей','Sage','Salvia','Salbei')]];
 root.innerHTML=header(L.settings)+`<div class="preferences">
 <section class="rows">
 <div class="setting spread">${L.language}${picker('language',L.language,[['auto',L.automatic],['ru','Русский'],['en','English'],['es','Español'],['de','Deutsch']],profile)}</div>
 <div class="setting"><div class="spread">${L.scoreSize}<button id="resetZoom" class="chip">${L.resetSize}</button></div><div class="row"><input type="range" min="65" max="125" id="zoom" aria-label="${L.scoreSize}" value="${Math.round(zoom*100)}"><output id="percentage"></output></div><div id="sample"></div></div></section>
 <section id="midi" aria-labelledby="midi-title"></section>
 <section><h2 class="theme-label" id="theme-label">${L.appearance}</h2>
 <div class="rows" id="theme" role="group" aria-labelledby="theme-label">
 ${themes.map(([id,name])=>`<button type="button" class="theme-choice" value="${id}" aria-pressed="${id===document.documentElement.dataset.theme}"><span class="swatch" data-theme="${id}" aria-hidden="true"></span>${name}${icon('check')}</button>`).join('')}
 </div></section>
 <div class="card info"><h2>Sequences</h2>
 <p>${t('В приложении использованы звуки рояля Yamaha C5 из библиотеки','This app uses Yamaha C5 grand piano sounds from','La aplicación utiliza sonidos del piano de cola Yamaha C5 de la biblioteca','Die App verwendet Klänge des Yamaha C5-Flügels aus der Bibliothek')} <a href="https://github.com/sfzinstruments/SalamanderGrandPiano" target="_blank" rel="noopener">Salamander Grand Piano V3</a>.</p>
 <p class="credits">${t('Автор записей —','Recordings by','Grabaciones de','Aufnahmen von')} Alexander Holm · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>${t('В отдельных фрагментах изменены высота и длительность звука.','Pitch and duration have been adjusted in the excerpts.','Se han ajustado el tono y la duración de los fragmentos.','Tonhöhe und Dauer der Ausschnitte wurden angepasst.')}</p>
 <p>${t('Особая благодарность С.А.','Special thanks to S.A.','Un agradecimiento especial a S.A.','Besonderer Dank gilt S.A.')}</p></div></div>`;
 dispose.push(midi.mount($('#midi')));
 homeShortcut();
 $('#language').onchange=e=>{profile=e.target.value;save('lang',profile);setLanguage();render()};
 for(const choice of $$('#theme button'))choice.onclick=()=>{theme=choice.value;save('theme',theme);setTheme()};
 function set(){zoom=+$('#zoom').value/100;$('#percentage').textContent=$('#zoom').value+'%';drawScore($('#sample'),seq[0].scores[0],{onTap:i=>{markScore($('#sample'),i);keyboardSound(seq[0].scores[0][i].notes)}})}
 set();$('#zoom').oninput=()=>{set();save('zoom',zoom)};$('#resetZoom').onclick=()=>{$('#zoom').value=100;set();save('zoom',zoom)}
}
function render(){
 stop();dispose.splice(0).forEach(f=>f?.());
 if(!menuItems().some(([v])=>v===route)&&!(detail()&&byID.has(route.split('/')[1])))route='contents';
 root.className=detail()?'in-lesson':route;
 renderRail();syncBack();root.inert=false;
 if(detail())details();
 else if(route==='contents'||route==='favorites')topicPage();
 else if(route==='progressions')progressions();
 else if(route==='glossary')glossary();
 else if(route==='settings')settings();
 else{
  root.innerHTML=header(sectionName(route))+'<div id="module"></div>';
  dispose.push(({modes:mountModes,chords:mountChords,builder:mountBuilder})[route]($('#module'),context()))
 }
 document.title=(detail()?byID.get(route.split('/')[1])?.titles[li]:sectionName(route))+' · Sequences';
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button');
 if(!target||target.disabled)return;
 if(target.id==='menu'){menu(true);return}
 if(target.dataset.railTopic){
  const n=Number(target.dataset.railTopic),current=detail()&&byID.get(route.split('/')[1]);
  go('e/'+(current?.topic===n?current:examples(n)[0]).id,false,false,true);
  return
 }
 if(target.dataset.to){go(target.dataset.to);return}
 if(target.dataset.fav){
  const n=+target.dataset.fav;
  toggleSet(favorites,'favorites',n);
  if(route==='favorites')render();else target.outerHTML=bookmark(n)
 }
});
// A native focus outline inside the scaled score can cover the entire measure.
const pointerInput=()=>document.body.classList.remove('keyboard-input');
document.addEventListener('pointerdown',pointerInput,true);
document.addEventListener('mousedown',pointerInput,true);
document.addEventListener('keydown',e=>{
 document.body.classList.add('keyboard-input');
 document.body.classList.remove('touch-input');
 if(e.key==='Escape'&&!$('dialog[open]')){if(menuOpen||detail())back();else stop()}
});
function swipeExample(step){
 // Follow the numbered buttons, including the minor variant and any queued turn.
 const buttons=$$('.numbers button',root);
 const index=buttons.findIndex(b=>turn?.pending?b.dataset.to===turn.pending:b.classList.contains('current'));
 if(index<0)return false;
 const next=buttons[index+step];
 if(next)go(next.dataset.to);
 return true
}
let start;
document.addEventListener('touchstart',e=>{
 pointerInput();document.body.classList.add('touch-input');
 start=null;
 if(e.touches.length!==1||e.target.closest('input,textarea,select,.picker,.bld,dialog,.numbers,summary'))return;
 if(!menuOpen&&e.target.closest('#rail'))return;
 const p=e.touches[0];
 start={x:p.clientX,y:p.clientY,scroll:window.scrollY,route,menuOpen}
},{passive:true});
document.addEventListener('touchcancel',()=>{start=null},{passive:true});
document.addEventListener('touchend',e=>{
 const origin=start;
 start=null;
 if(!origin||e.touches.length||route!==origin.route||menuOpen!==origin.menuOpen)return;
 const x=e.changedTouches[0].clientX-origin.x,y=e.changedTouches[0].clientY-origin.y;
 if(Math.abs(x)<=Math.max(56,Math.abs(y)*1.8))return;
 if(menuOpen){if(x<0)menu(false);return}
 if(Math.abs(window.scrollY-origin.scroll)>12||window.visualViewport?.scale>1.01)return;
 if(detail()&&swipeExample(x<0?1:-1))return;
 if(detail()&&(x<0||origin.x<26))back();
 else if(!detail()&&origin.x<26&&x>0&&innerWidth<930)menu(true)
},{passive:true});
function telegramInsets(){
 if(!window.telegramLaunch)return;
 const style=document.documentElement.style;
 const ios=tg?.platform==='ios'||init.get('tgWebAppPlatform')==='ios'||/iPhone|iPad|iPod/.test(navigator.userAgent);
 const update=()=>{
  const system=tg?.safeAreaInset?.top||0,bar=tg?.contentSafeAreaInset?.top||0;
  style.setProperty('--native-top',system+'px');
  for(const edge of ['left','right','bottom'])style.setProperty('--native-'+edge,(tg?.safeAreaInset?.[edge]||0)+'px');
  style.setProperty('--app-bar',bar+'px');
  // iOS can send only one of the two inset events during a fullscreen launch.
  const portrait=innerHeight>=innerWidth;
  const full=tg?.isFullscreen||innerHeight>=screen.height-4||system>0||bar>0;
  const min=ios&&full?(portrait&&innerWidth<600?96:44):0;
  style.setProperty('--min-top',min+'px')
 };
 for(const event of ['safeAreaChanged','contentSafeAreaChanged','fullscreenChanged','viewportChanged','activated'])tg?.onEvent?.(event,update);
 window.addEventListener('resize',update);
 update()
}
async function launch(){
 await window.telegramLoad;
 tg=window.telegramLaunch?window.Telegram?.WebApp:null;
 telegramInsets();
 if(tg){
  uid='tg.'+(String(tg.initDataUnsafe?.user?.id||'local').replace(/\D/g,'')||'local')+'.';
  try{tg.ready();tg.expand();tg.BackButton?.onClick?.(back);tg.onEvent('themeChanged',setTheme);tg.onEvent('deactivated',pausePiano);tg.onEvent('activated',wakePiano);tg.onEvent('settingsButtonClicked',()=>go('settings'));if(tg.isVersionAtLeast?.('7.0'))tg.SettingsButton?.show()}catch{}
  // Request once at launch. Respect a later exit from fullscreen.
  if(!tg.isFullscreen&&['ios','android','android_x'].includes(tg.platform)&&tg.isVersionAtLeast?.('8.0')){
   try{tg.requestFullscreen?.()}catch{/* The expanded view remains usable. */}
  }
 }
 profile=load('lang','auto');theme=load('theme','paper');speed=Math.min(112,Math.max(36,Number(load('speed',60))||60));zoom=Number(load('zoom',1))||1;
 setTheme();
 matchMedia('(min-width:930px)').addEventListener?.('change',()=>{menu(false);rail.inert=innerWidth<930;root.inert=false});
 [seq,reader,...allTranslations]=await Promise.all(['Sequences','Reader',...languages.map(l=>'Study-'+l)].map(dataFile));
 byID=new Map(seq.map(x=>[x.id,x]));
 mainList=seq.filter(e=>!e.id.endsWith('m'));
 groups=Object.fromEntries(bookNumbers().map(n=>[n,mainList.filter(e=>e.topic===n)]));
 favorites=new Set(load('favorites',[]));complete=new Set(load('complete',[]));played=new Set(load('played',[]));homework=new Set(load('homework',[]));
 setLanguage();
 midi=createMidi({t,icon,load,save,toast,prepareMidiPiano,midiPianoReady,midiNoteOn,midiNoteOff,midiSustain,releaseMidi});
 tg?.onEvent?.('deactivated',midi.pause);
 tg?.onEvent?.('activated',midi.resume);
 const startParam=tg?.initDataUnsafe?.start_param||init.get('tgWebAppStartParam')||params.get('tgWebAppStartParam')||'';
 const ex=/^ex_(\d+m?)(?:_(\d{1,2}))?$/.exec(startParam),lesson=/^lesson_(\d+)$/.exec(startParam);
 const item=byID.get(ex?.[1]||params.get('ex'))||(lesson&&examples(+lesson[1])[0]);
 const rawKey=ex?.[2]??params.get('key');
 if(item){
  route='e/'+item.id;if(item.genre)backTo='progressions';
  if(rawKey!=null&&/^(?:\d|1[01])$/.test(rawKey))selectedKey=+rawKey
 }else if(!window.telegramLaunch&&location.hash.startsWith('#/'))route=location.hash.slice(2);
 if(!window.telegramLaunch){
  try{history.replaceState({route,backTo},'',location.pathname+'#/'+route)}catch{}
 }
 $('#layout').hidden=false;render()
}
function bookNumbers(){return Array.from({length:26},(_,i)=>i+1)}
launch().catch(err=>{
 console.error(err);$('#layout').hidden=true;$('#loading').hidden=false;
 $('#retry').textContent=t('Загрузить ещё раз','Retry','Reintentar','Erneut versuchen');
}).finally(()=>window.finishSequencesOpening?.());

