/* Cairo at Work: routing, gallery views, play tab, credits and lightbox. Plain JS, hash routes, works in an iframe. */
(()=>{
const {JOBS,CREDITS}=window.CW;
const $=id=>document.getElementById(id);
const GAME=document.getElementById('game');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byK=k=>JOBS.find(j=>j.k===k);
const ROOM={S:'Surviving',D:'Disappearing'};
const roomJobs=r=>JOBS.filter(j=>j.room===r);
const statusParts=j=>{const [a,...b]=j.status.split(' · ');return {tag:a,rest:b.join(' · ')}};
const tagClass=j=>j.k==='sakka'?'tag gone':'tag '+j.room;

/* ---------- captions + credits ---------- */
function creditLine(src){
  const c=CREDITS[src];if(!c)return '';
  if(c.plain)return '<span class="cr">'+esc(c.plain)+'</span>';
  if(c.team)return '<span class="cr">'+esc(c.lic||'Team media')+'.</span>';
  const by=c.src?'<a href="'+c.src+'" target="_blank" rel="noopener">'+esc(c.by)+'</a>':esc(c.by);
  const lic=c.licUrl?'<a href="'+c.licUrl+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>':esc(c.lic);
  return '<span class="cr">Photo: '+by+' · '+lic+'</span>';
}
function capHTML(src,override){
  const c=CREDITS[src]||{};
  return esc(override||c.cap||'')+' '+creditLine(src);
}
/* Fill empty figures that carry data-c with their caption + credit, and make photos zoomable. */
function enhance(root){
  root.querySelectorAll('figure img[data-c]').forEach(img=>{
    const f=img.closest('figure');
    if(!f.querySelector('figcaption'))f.insertAdjacentHTML('beforeend','<figcaption>'+capHTML(img.dataset.c)+'</figcaption>');
  });
  root.querySelectorAll('figure img').forEach(img=>{
    if(img.dataset.z)return;img.dataset.z=1;
    img.classList.add('zoom');img.tabIndex=0;img.setAttribute('role','button');
    img.setAttribute('aria-label','Enlarge photo: '+(img.alt||'image'));
  });
}

/* ---------- lightbox ---------- */
const lb=$('lb'),lbimg=$('lbimg'),lbcap=$('lbcap');let lbFrom=null;
function openLB(img){
  lbFrom=img;lbimg.src=img.currentSrc||img.src;lbimg.alt=img.alt;
  const fc=img.closest('figure')&&img.closest('figure').querySelector('figcaption');
  lbcap.innerHTML=fc?fc.innerHTML:esc(img.alt);
  if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
  $('lbx').focus();
}
function closeLB(){if(lb.close)lb.close();else lb.removeAttribute('open')}
$('lbx').onclick=closeLB;
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
lb.addEventListener('close',()=>{lbimg.removeAttribute('src');if(lbFrom)lbFrom.focus({preventScroll:true})});
document.addEventListener('click',e=>{const img=e.target.closest('figure img.zoom');if(img&&!lb.open)openLB(img)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('figure img.zoom')){e.preventDefault();openLB(e.target)}});

/* ---------- media for a profession ---------- */
function mediaHTML(j){
  const imgFig=(m,cls)=>'<figure class="'+(cls||'')+'"><img src="'+m.img+'" alt="'+esc(m.alt)+'" loading="lazy" decoding="async" data-c="'+m.img+'"></figure>';
  const out=[];const rest=[];
  j.media.forEach((m,i)=>{
    if(m.video){
      out.push('<figure class="'+(m.wide?'':'portrait')+'"><video controls muted playsinline preload="none" poster="'+m.poster+'" src="'+m.video+'" aria-label="'+esc(CREDITS[m.video].cap)+'"></video><figcaption>'+capHTML(m.video)+' The video plays without sound until you unmute it.</figcaption></figure>');
    }else if(m.yt){
      out.push('<figure><div class="yt"><button type="button" data-yt="'+m.yt+'" data-title="'+esc(m.title)+'"><span>▶ Play the film</span></button></div><figcaption>'+esc(m.title)+'. Embedded from YouTube; it loads only when you press play. <span class="cr"><a href="https://www.youtube.com/watch?v='+m.yt+'" target="_blank" rel="noopener">Open on YouTube</a></span></figcaption></figure>');
    }else if(i===0||out.length===0){out.push(imgFig(m,j.media.length===1&&j.k==='shoe'?'portrait':''))}
    else rest.push(m);
  });
  /* keep secondary photos together, in a two-up row, right after the first item */
  if(rest.length){
    const row=rest.length===1?imgFig(rest[0]):'<div class="row2">'+rest.map(m=>imgFig(m)).join('')+'</div>';
    out.splice(1,0,row);
  }
  return out.join('');
}

/* ---------- gallery index ---------- */
function cardHTML(j){
  const i=JOBS.indexOf(j)+1;const m=j.media.find(x=>x.img||x.poster)||{};const pic=m.img||m.poster;
  const s=statusParts(j);
  return '<a class="card" href="#gallery/'+j.k+'"><div class="ph">'+(pic?'<img src="'+pic+'" alt="" loading="lazy" decoding="async">':'<span class="ph-ar" lang="ar" aria-hidden="true">'+j.ar+'</span>')+'<span class="n">'+String(i).padStart(2,'0')+'</span></div><div class="tx"><b>'+esc(j.en)+'</b><span class="ar" lang="ar">'+j.ar+'</span><span class="st">'+esc(s.tag+(s.rest?' · '+s.rest:''))+'</span><p>'+esc(j.line)+'</p><em>'+((m.video||j.media.some(v=>v.yt))?'Watch, read':'Look, read')+(j.nogame?' and learn':' and play')+' <span aria-hidden="true">→</span></em></div></a>';
}
$('cS').innerHTML=roomJobs('S').map(cardHTML).join('');
$('cD').innerHTML=roomJobs('D').map(cardHTML).join('');

/* ---------- profession view ---------- */
function renderJob(j){
  const i=JOBS.indexOf(j),prev=JOBS[(i+JOBS.length-1)%JOBS.length],next=JOBS[(i+1)%JOBS.length];
  const rj=roomJobs(j.room),pos=rj.indexOf(j)+1,s=statusParts(j);
  $('job').innerHTML=
   '<p class="crumbs"><a href="#gallery">Gallery</a> / <a href="#gallery" data-room="'+j.room+'">'+ROOM[j.room]+' room</a> / '+pos+' of '+rj.length+'</p>'+
   '<div class="prof-h"><h1 class="h1" id="job-h" tabindex="-1">'+esc(j.en)+'</h1><span class="ar" lang="ar">'+j.ar+'</span></div>'+
   '<div class="prof-meta"><span class="'+tagClass(j)+'">'+esc(s.tag)+'</span>'+(s.rest?'<span>'+esc(s.rest)+'</span>':'')+'<span class="tr">'+esc(j.tr)+'</span></div>'+
   '<div class="prof"><div class="media">'+mediaHTML(j)+'</div>'+
   '<div class="text"><p class="caption-lead">'+esc(j.line)+'</p>'+
   (j.sound?'<div class="listen"><button type="button" class="btn listen-b" aria-pressed="false" data-label="'+esc(j.sound.label)+'"><span aria-hidden="true">▶</span> '+esc(j.sound.label)+'</button><p>'+esc(j.sound.note)+(j.sound.url?' <a href="'+j.sound.url+'" target="_blank" rel="noopener">Source</a>':'')+'</p><audio preload="none" src="'+j.sound.src+'"></audio></div>':'')+
   '<div class="blk"><h2>Short history</h2><p>'+j.history+'</p></div>'+
   '<div class="blk"><h2>What changed?</h2><p>'+j.changed+'</p>'+
   (j.quote?'<blockquote class="pull"><p>“'+esc(j.quote.text)+'”</p><cite>'+esc(j.quote.who)+'. Source: <a href="'+j.quote.src+'" target="_blank" rel="noopener">Euronews / Reuters, 19 October 2021</a></cite></blockquote>':'')+
   '</div></div></div>'+
   '<div class="play-block"><div class="play-h"><h2>'+(j.nogame?'Play':'Play: a minute as '+(/^[aeiou]/i.test(j.en)?'an ':'a ')+esc(j.en.toLowerCase()))+'</h2><p>A playful interpretation, not evidence. Rules and prices are invented for play.</p></div>'+(j.nogame?'<p class="soon">A one-minute game for this trade is in the works.</p>':'<div id="jobGame"></div>')+'</div>'+
   '<nav class="pn" aria-label="Previous and next profession"><a href="#gallery/'+prev.k+'"><small>← Previous</small><b>'+esc(prev.en)+'</b></a><a class="nx" href="#gallery/'+next.k+'"><small>Next →</small><b>'+esc(next.en)+'</b></a></nav>';
  enhance($('job'));
  if(!j.nogame){$('jobGame').appendChild(GAME);Game.load(j)}
  document.title=j.en+' · Cairo at Work';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-yt]');if(!b)return;
  const id=b.dataset.yt;const wrap=b.parentNode;
  wrap.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+esc(b.dataset.title||'YouTube video')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-dm]');if(!b)return;
  b.parentNode.innerHTML='<iframe src="https://geo.dailymotion.com/player.html?video='+encodeURIComponent(b.dataset.dm)+'" title="'+esc(b.dataset.title||'Dailymotion video')+'" allow="autoplay; fullscreen; picture-in-picture; web-share" allowfullscreen></iframe>';
});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-room]');if(!a)return;e.preventDefault();pendingRoom=a.dataset.room;location.hash='gallery'});
let pendingRoom=null;
/* listen button: no autoplay, play/stop toggle */
function setListen(b,on){b.setAttribute('aria-pressed',on);b.innerHTML='<span aria-hidden="true">'+(on?'■':'▶')+'</span> '+(on?'Stop the sound':esc(b.dataset.label))}
document.addEventListener('click',e=>{const b=e.target.closest('.listen-b');if(!b)return;const au=b.parentNode.querySelector('audio');
  if(au.paused){au.currentTime=0;au.play().then(()=>setListen(b,true)).catch(()=>setListen(b,false));au.onended=au.onpause=()=>setListen(b,false)}else{au.pause()}});

/* ---------- play tab ---------- */
const pill=j=>'<button class="pill" type="button" data-k="'+j.k+'" aria-pressed="false">'+esc(j.sh)+'</button>';
{const W=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen'],g=JOBS.filter(j=>!j.nogame).length,n=JOBS.length;
 $('gcount').textContent=g===n?W[n][0].toUpperCase()+W[n].slice(1)+' one-minute games, one for each trade.':'One-minute games for '+W[g]+' of the '+W[n]+' trades; games for the other '+W[n-g]+' are on the way.'}
$('picker').innerHTML='<div class="grp gS"><span>Surviving</span>'+roomJobs('S').filter(j=>!j.nogame).map(pill).join('')+'</div><div class="grp gD"><span>Disappearing</span>'+roomJobs('D').filter(j=>!j.nogame).map(pill).join('')+'</div>';
$('picker').addEventListener('click',e=>{const b=e.target.closest('.pill');if(b)history.replaceState(null,'','#play/'+b.dataset.k),route()});
function renderPlay(j){
  document.querySelectorAll('.pill').forEach(p=>p.setAttribute('aria-pressed',p.dataset.k===j.k));
  const s=statusParts(j);
  $('playSide').innerHTML='<span class="'+tagClass(j)+'">'+esc(s.tag)+'</span><h2>'+esc(j.en)+'</h2><div class="ar" lang="ar">'+j.ar+'</div><p>'+esc(j.line)+'</p><p><a href="#gallery/'+j.k+'">See this trade in the gallery: footage, history and what changed →</a></p><p class="note">Games are interpretations, not evidence. Prices and rules are invented for play.</p>';
  $('playHost').appendChild(GAME);Game.load(j);
  document.title='Play: '+j.en+' · Cairo at Work';
}

/* ---------- credits ---------- */
(function credits(){
  const rows=(team)=>Object.entries(CREDITS).filter(([,c])=>!!c.team===team&&!c.plain).map(([f,c])=>{
    const isV=/\.mp4$/.test(f);const thumb=isV?f.replace('.mp4','.jpg'):f;
    return '<tr><td><img src="'+thumb+'" alt="" loading="lazy"></td><td>'+esc(c.cap)+(isV?' (video)':'')+(c.use?' '+esc(c.use):'')+'</td><td>'+esc(c.by)+'</td><td>'+(team?esc(c.lic):(c.licUrl?'<a href="'+c.licUrl+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>':esc(c.lic))+'<br><a href="'+c.src+'" target="_blank" rel="noopener">Source</a>')+'</td></tr>';
  }).join('');
  $('credOut').tBodies[0].innerHTML=rows(false);
  $('credTeam').tBodies[0].innerHTML=rows(true);
  $('ezz-credits').innerHTML=Object.entries(CREDITS).filter(([f])=>f.startsWith('photos/ezz/')).map(([f,c])=>'<li>'+esc(c.cap)+' Photo: '+esc(c.by)+', <a href="'+c.licUrl+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>, <a href="'+c.src+'" target="_blank" rel="noopener">source</a>.</li>').join('');
  $('jana-credits').innerHTML=['photos/jana/01-mashrabiya.jpg','photos/fez-workshop.jpg','photos/jana/02-sugar-dolls.jpg','photos/jana/03-aragoz.jpg'].map(f=>[f,CREDITS[f]]).map(([f,c])=>'<li>'+esc(c.cap)+' Photo: '+esc(c.by)+', <a href="'+c.licUrl+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>, <a href="'+c.src+'" target="_blank" rel="noopener">source</a>.</li>').join('');
  $('youssef-credits').innerHTML=['photos/youssef/01-al-fishawi.jpg','photos/youssef/02-coffee-house-1878.jpg','photos/ahwa-tea-tray.jpg','photos/youssef/04-dominoes.jpg'].map(f=>[f,CREDITS[f]]).map(([f,c])=>'<li>'+esc(c.cap)+' Photo: '+esc(c.by)+', <a href="'+c.licUrl+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>, <a href="'+c.src+'" target="_blank" rel="noopener">source</a>.</li>').join('');
})();
enhance(document);

/* ---------- router ---------- */
const TITLES={bawab:'The Eyes of Cairo\'s Buildings, by Youssef',home:'Cairo at Work: The People Who Keep the City Alive',statement:'Curatorial Statement',gallery:'Gallery',research:'Research & Context',entries:'Entries',ezz:'The Invisible Workforce, by Ezz',rula:'Technology vs. Tradition, by Rula',jana:'Vanishing Professions, by Jana',youssef:'Why the Ahwa Survives, by Youssef',credits:'Credits'};
const NAV={job:'gallery',ezz:'entries',rula:'entries',jana:'entries',youssef:'entries',bawab:'entries'};
let lastKey='';
function parse(){
  const h=decodeURIComponent(location.hash.slice(1)).replace(/^\/+/,'');
  const [a,b]=h.split('/');
  if(a==='gallery'&&b&&byK(b))return {t:'job',j:byK(b)};
  if(a==='play'){const g=byK(b);return {t:'play',j:(g&&!g.nogame)?g:(Game.current||JOBS[0])}}
  if(a==='entries'&&(b==='ezz'||b==='rula'||b==='jana'||b==='youssef'||b==='bawab'))return {t:b};
  if(a==='rula'||a==='ezz')return {t:a};
  if(['home','statement','gallery','research','entries','credits'].includes(a))return {t:a};
  return {t:'home'};
}
function route(){
  const r=parse();const key=r.t+'/'+(r.j?r.j.k:'');
  if(key===lastKey)return;
  const leaving=lastKey;lastKey=key;
  document.querySelectorAll('video,audio').forEach(v=>v.pause());
  Game.stop();
  $('gameHome').appendChild(GAME);
  document.querySelectorAll('.tab').forEach(s=>s.hidden=s.dataset.t!==r.t);
  const nav=NAV[r.t]||r.t;
  document.querySelectorAll('.links a').forEach(a=>{a.hash==='#'+nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  if(r.t==='job')renderJob(r.j);
  else if(r.t==='play')renderPlay(r.j);
  else{document.title=r.t==='home'?TITLES.home:TITLES[r.t]+' · Cairo at Work'}
  if(r.t==='gallery'&&pendingRoom){const el=$('room-'+pendingRoom);pendingRoom=null;if(el){el.scrollIntoView();return}}
  window.scrollTo(0,0);
  if(leaving){const h=document.querySelector('.tab:not([hidden]) h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
}
$('skiplink').addEventListener('click',e=>{e.preventDefault();const m=$('main');m.focus()});
addEventListener('hashchange',route);
route();
})();
