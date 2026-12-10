(()=>{
const $=id=>document.getElementById(id);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const ico={
ahwa:'<svg viewBox="0 0 56 56"><path d="M18 22h18l-2 18a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" fill="#fff"/><path d="M36 26h3a3 3 0 0 1 0 8h-4" stroke="#fff" stroke-width="3" fill="none"/><path d="M24 11c-2 3 2 4 0 7M30 11c-2 3 2 4 0 7" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
fez:'<svg viewBox="0 0 56 56"><path d="M18 42l4-24h12l4 24z" fill="#fff"/><ellipse cx="28" cy="18" rx="6" ry="2" fill="#fff"/><path d="M28 17c5 0 7 7 8 14" stroke="#2a1d12" stroke-width="2.5" fill="none"/></svg>',
mesah:'<svg viewBox="0 0 56 56"><ellipse cx="26" cy="26" rx="15" ry="6" fill="#fff"/><path d="M11 26c0 11 7 17 15 17s15-6 15-17" fill="#fff" opacity=".75"/><path d="M44 9l-10 13" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>',
bread:'<svg viewBox="0 0 56 56"><rect x="10" y="14" width="36" height="5" rx="2" fill="#fff"/><ellipse cx="17" cy="11" rx="5" ry="3.5" fill="#fff"/><ellipse cx="28" cy="11" rx="5" ry="3.5" fill="#fff"/><ellipse cx="39" cy="11" rx="5" ry="3.5" fill="#fff"/><circle cx="18" cy="40" r="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="38" cy="40" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M18 40l8-12h8l4 12M26 28l-2-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
foul:'<svg viewBox="0 0 56 56"><path d="M12 26h32l-4 16H16z" fill="#fff"/><ellipse cx="28" cy="26" rx="16" ry="4" fill="#fff" opacity=".7"/><circle cx="22" cy="18" r="2.5" fill="#fff"/><circle cx="30" cy="15" r="2.5" fill="#fff"/><circle cx="36" cy="19" r="2.5" fill="#fff"/></svg>',
roba:'<svg viewBox="0 0 56 56"><rect x="12" y="26" width="34" height="10" rx="2" fill="#fff"/><rect x="16" y="16" width="12" height="10" fill="#fff" opacity=".75"/><rect x="30" y="19" width="10" height="7" fill="#fff" opacity=".75"/><circle cx="18" cy="42" r="5" fill="#fff"/><circle cx="40" cy="42" r="5" fill="#fff"/><path d="M12 30H4" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
aragoz:'<svg viewBox="0 0 56 56"><path d="M22 18l6-14 6 14z" fill="#fff"/><circle cx="28" cy="24" r="7" fill="#fff"/><path d="M18 44q10-22 20 0z" fill="#fff"/><path d="M38 34l10-10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
erk:'<svg viewBox="0 0 56 56"><ellipse cx="30" cy="32" rx="12" ry="15" fill="#fff"/><path d="M30 17v-7" stroke="#fff" stroke-width="3"/><path d="M40 40q8 0 10 6" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="10" cy="20" rx="6" ry="2.5" fill="#fff"/><ellipse cx="10" cy="27" rx="6" ry="2.5" fill="#fff"/></svg>',
sakka:'<svg viewBox="0 0 56 56"><path d="M15 27c0-7 7-11 13-11s15 3 15 11c0 9-8 15-15 15S15 35 15 27z" fill="#fff"/><path d="M39 20l7-6" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>'
};
const gb=$('gb');let T=[],raf=0,cur=null,score=0,KEY=null;
const fire=el=>el&&el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
const stop=()=>{KEY=null;T.forEach(t=>{clearInterval(t);clearTimeout(t)});T=[];cancelAnimationFrame(raf);raf=0};
const setScore=v=>{score=v;$('gScore').textContent=v};
const toast=m=>{let el=gb.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';gb.appendChild(el)}el.textContent=m;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),900)};
const timer=(s,done)=>{let t=s;$('gTime').textContent=t;const id=setInterval(()=>{t--;$('gTime').textContent=Math.max(t,0);if(t<=0){clearInterval(id);done()}},1000);T.push(id)};
const loop=fn=>{let last=0;const f=t=>{const dt=last?Math.min(t-last,50)/1000:0;last=t;fn(dt,t);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
const scene=(svg,ctl)=>{gb.innerHTML='<svg class="sc" id="sc" viewBox="0 0 400 300">'+svg+'</svg>'+(ctl?'<div class="row">'+ctl+'</div>':'');return $('sc')};
const pt=(s,e)=>{const p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())};
const hold=(el,on,off)=>{el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);on()};el.onpointerup=el.onpointercancel=off};
const finish=m=>{stop();gb.insertAdjacentHTML('beforeend','<div class="modal" role="status"><div class="big k">'+m+'</div><div class="muted">'+cur.lab+': '+score+'</div>'+(cur.end?'<p class="endline">'+cur.end+'</p>':'')+'<button class="btn c1" id="again">Play again</button></div>');$('again').onclick=()=>run(cur);$('again').focus({preventScroll:true})};
const person=(x,y,c,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><circle cy="-30" r="9" fill="#c98b5e"/><path d="M-9 -34a9 9 0 0 1 18 0" fill="#2a1d12"/><path d="M-12 0v-14a12 12 0 0 1 24 0V0z" fill="'+c+'"/></g>';

const D={shai:['Shai','شاي'],ahwa:['Ahwa','قهوة'],shisha:['Shisha','شيشة'],coal:['Coal','فحم']};
const dr=(k,x,y,s=1)=>{const g={
shai:'<path d="M-7 -10h14l-2 18h-10z" fill="#fff" opacity=".9"/><path d="M-6 -4h12l-1.6 12h-8.8z" fill="#b8541a"/>',
ahwa:'<ellipse cy="9" rx="12" ry="3" fill="#fff"/><path d="M-8 -6h16l-2 14h-12z" fill="#fff"/><ellipse cy="-6" rx="8" ry="2.2" fill="#4a2a14"/>',
shisha:'<path d="M-7 12a7 9 0 0 1 14 0z" fill="#14a3a1"/><rect x="-1.5" y="-12" width="3" height="18" fill="#c9a24a"/><path d="M-5 -12h10l-2 -5h-6z" fill="#8a5a2b"/><path d="M2 6c10 0 12 -8 16 -14" stroke="#9c2a5a" stroke-width="2.5" fill="none"/>',
coal:'<circle cx="-5" cy="2" r="5" fill="#e8481a"/><circle cx="5" cy="3" r="4.5" fill="#f2a516"/><circle cx="0" cy="-5" r="4.5" fill="#cf1f3a"/>'}[k];return '<g transform="translate('+x+' '+y+') scale('+s+')">'+g+'</g>'};

const G={
ahwa(){const TB=[[85,62],[315,62],[85,160],[315,160]];const P={shai:5,ahwa:10,shisha:25,coal:5};const st=TB.map(()=>({w:null,p:0,sh:0,c:'#0b5c99'}));let tray=null;
const sc=scene('<defs><pattern id="tl" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f1dfbf"/><path d="M20 4l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#e6c995"/></pattern></defs><rect width="400" height="300" fill="url(#tl)"/><path d="M150 0h100v28a50 50 0 0 1-100 0z" fill="#14a3a1" opacity=".25"/><g id="tb"></g><rect y="226" width="400" height="74" fill="#7a3e1c"/><rect y="226" width="400" height="8" fill="#a8582a"/><g id="ct"></g><text id="hd" x="200" y="296" text-anchor="middle" font-size="11" fill="#fbe7c6">Tray: empty</text>');
$('ct').innerHTML=['shai','ahwa','shisha','coal'].map((k,i)=>'<g data-a="p:'+k+'" transform="translate('+(70+i*87)+' 260)"><rect x="-34" y="-24" width="68" height="44" rx="10" fill="#fbf3e4"/>'+dr(k,0,-6,1)+'<text y="15" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">'+D[k][0]+' · '+P[k]+'</text></g>').join('');
const draw=()=>{$('tb').innerHTML=st.map((s,i)=>{const[x,y]=TB[i];let o='<g data-a="t:'+i+'">';if(s.w){o+='<circle cx="'+x+'" cy="'+y+'" r="38" fill="none" stroke="'+(s.p>.35?'#2f9e56':'#cf1f3a')+'" stroke-width="5" stroke-dasharray="'+(s.p*239)+' 239" transform="rotate(-90 '+x+' '+y+')"/>'}
if(s.w||s.sh>0)o+=person(x-40,y+14,s.c,.9);o+='<ellipse cx="'+x+'" cy="'+(y+4)+'" rx="30" ry="22" fill="#9a5a2e"/><ellipse cx="'+x+'" cy="'+y+'" rx="30" ry="22" fill="#c47a3e"/>';if(s.sh>0)o+=dr('shisha',x+8,y-6,1.2);
if(s.w)o+='<g transform="translate('+(x+28)+' '+(y-34)+')"><rect x="-26" y="-18" width="52" height="34" rx="10" fill="#fff" stroke="#2a1d12" stroke-width="1.5"/>'+dr(s.w,-10,-2,.9)+'<text x="11" y="3" font-size="9" font-weight="700" text-anchor="middle" fill="#2a1d12">'+D[s.w][1]+'</text></g>';return o+'<rect x="'+(x-42)+'" y="'+(y-44)+'" width="84" height="80" fill="transparent"/></g>'}).join('')};
T.push(setInterval(()=>{st.forEach(s=>{if(s.w){s.p-=.1/(s.w==='coal'?9:13);if(s.p<=0){s.w=null;s.sh=0;toast('A customer left angry')}}else if(s.sh>0){s.sh-=.1;if(s.sh<=0){s.sh=.01;s.w='coal';s.p=1}}});
if(Math.random()<.06){const e=st.filter(s=>!s.w&&s.sh<=0);if(e.length){const s=rnd(e);s.w=rnd(['shai','shai','ahwa','ahwa','shisha']);s.p=1;s.c=rnd(['#0b5c99','#14a3a1','#cf1f3a','#f2a516','#2f9e56'])}}draw()},100));
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(!a)return;const[t,v]=a.dataset.a.split(':');if(t==='p'){tray=v;$('hd').textContent='Tray: '+D[v][0];return}
const s=st[+v];if(!s.w){toast(s.sh>0?'Still smoking, all good':'Nobody ordered here');return}if(!tray){toast('Pick from the counter first');return}
if(tray===s.w){setScore(score+P[tray]);toast('+'+P[tray]+' EGP, ya basha');if(tray==='shisha'||tray==='coal'){s.sh=7;s.w=null}else{s.w=null;s.sh=0}tray=null;$('hd').textContent='Tray: empty';draw()}else toast('Mesh da! They wanted '+D[s.w][0])};
KEY=(k,d)=>{if(!d)return;const m={'1':'p:shai','2':'p:ahwa','3':'p:shisha','4':'p:coal',q:'t:0',w:'t:1',a:'t:2',s:'t:3'}[k];if(m)fire(sc.querySelector('[data-a="'+m+'"]'))};
draw();timer(60,()=>finish('Shift over at the ahwa'))},

micro(){let wx=0,v=0,gas=false,brk=false,P=[],next=260,modal=false,seats=0;
const sc=scene('<rect width="400" height="300" fill="#ffd9a0"/><g id="bg"></g><rect y="200" width="400" height="100" fill="#4a4a52"/><rect y="196" width="400" height="6" fill="#c9b79a"/><g id="ln"></g><g id="ps"></g><g transform="translate(70 150)"><rect x="0" y="6" width="120" height="44" rx="10" fill="#f4f1ea"/><rect x="0" y="34" width="120" height="8" fill="#0b5c99"/><path d="M120 14l18 14v22h-18z" fill="#f4f1ea"/><rect x="10" y="12" width="22" height="16" rx="3" fill="#8cc7e8"/><rect x="38" y="12" width="22" height="16" rx="3" fill="#8cc7e8"/><rect x="66" y="12" width="22" height="16" rx="3" fill="#8cc7e8"/><rect x="94" y="12" width="20" height="16" rx="3" fill="#8cc7e8"/><path d="M122 18l12 10h-12z" fill="#8cc7e8"/><circle cx="26" cy="52" r="10" fill="#222"/><circle cx="104" cy="52" r="10" fill="#222"/><text x="60" y="-2" text-anchor="middle" font-size="12" font-weight="700" fill="#2a1d12">رمسيس · Ramses</text></g><text id="seat" x="390" y="20" text-anchor="end" font-size="12" font-weight="700" fill="#2a1d12">Seats 0/14</text>','<button class="btn c2" id="gas">Gas</button><button class="btn c1" id="brk">Brake</button>');
hold($('gas'),()=>gas=true,()=>gas=false);hold($('brk'),()=>brk=true,()=>brk=false);
KEY=(k,d)=>{if(k==='arrowright'||k===' ')gas=d;else if(k==='arrowleft')brk=d;else if(d&&modal&&'123'.includes(k)){const b=gb.querySelectorAll('[data-o]')[+k-1];b&&b.click()}};
const bld=Array.from({length:12},(_,i)=>({x:i*70,h:50+((i*37)%60),c:['#e8a25c','#d98a4a','#f0c27b','#c9714a'][i%4]}));
const fare=p=>{modal=true;v=0;const paid=rnd([20,50,100]);const ch=paid-10;const opts=[ch,ch+5,Math.max(5,ch-5)].sort(()=>Math.random()-.5);gb.insertAdjacentHTML('beforeend','<div class="modal" id="md"><div class="big">"Ramses? Khod ya osta."</div><div class="muted">Fare is 10 EGP. He hands you '+paid+' EGP. How much change?</div><div class="row">'+opts.map(o=>'<button class="btn c3" data-o="'+o+'">'+o+' EGP</button>').join('')+'</div></div>');
$('md').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;if(+b.dataset.o===ch){setScore(score+10);seats++;toast('+10 EGP');if(seats>=14){setScore(score+30);seats=0;toast('Full! Ramses, everyone out +30')}}else toast('He argued. Fare lost');$('seat').textContent='Seats '+seats+'/14';$('md').remove();modal=false}};
loop(dt=>{if(modal)return;v+=(gas?140:-45)*dt;if(brk)v-=320*dt;v=Math.max(0,Math.min(190,v));wx+=v*dt;
if(wx+460>next){P.push({x:next,d:Math.random()<.62?'Ramses':rnd(['Giza','Maadi','Shubra']),done:false,c:rnd(['#cf1f3a','#14a3a1','#9c2a5a','#2f9e56','#0b5c99'])});next+=200+Math.random()*240}
P.forEach(p=>{const sx=p.x-wx;if(!p.done&&v<14&&Math.abs(sx-205)<30){p.done=true;if(p.d==='Ramses'){p.gone=true;fare(p)}else toast('"'+p.d+'?" Not your route')}});P=P.filter(p=>p.x-wx>-40&&!p.gone);
$('bg').innerHTML=bld.map(b=>{const x=((b.x-wx*.35)%840+840)%840-70;return '<rect x="'+x+'" y="'+(196-b.h)+'" width="62" height="'+b.h+'" fill="'+b.c+'"/><rect x="'+(x+10)+'" y="'+(206-b.h)+'" width="12" height="14" fill="#7a3e1c" opacity=".5"/><rect x="'+(x+38)+'" y="'+(206-b.h)+'" width="12" height="14" fill="#7a3e1c" opacity=".5"/>'}).join('');
$('ln').innerHTML=Array.from({length:9},(_,i)=>'<rect x="'+(i*60-(wx%60))+'" y="248" width="30" height="5" fill="#f2e6c8"/>').join('');
$('ps').innerHTML=P.map(p=>{const sx=p.x-wx;return person(sx,196,p.c,1.1)+'<path d="M'+(sx+10)+' 168l10-14" stroke="'+p.c+'" stroke-width="4" stroke-linecap="round"/><g transform="translate('+sx+' 132)"><rect x="-26" y="-12" width="52" height="20" rx="9" fill="#fff"/><text y="3" text-anchor="middle" font-size="10" font-weight="700" fill="'+(p.d==='Ramses'?'#2f9e56':'#2a1d12')+'">'+p.d+'</text></g>'}).join('')});
timer(60,()=>finish('Last trip of the day'))},

zabbal(){const K=[['Plastic bottle','pl','#3aa0e8'],['Yogurt cup','pl','#3aa0e8'],['Cardboard','pa','#b98a4e'],['Newspaper','pa','#b98a4e'],['Soda can','me','#9aa3ad'],['Tin can','me','#9aa3ad'],['Bread','or','#e0a85a'],['Orange peel','or','#f08a24']];
const B=[['pl','Plastic','#3aa0e8'],['pa','Paper','#b98a4e'],['me','Metal','#7d8791'],['or','Organic','#2f9e56']];let I=[],id=0,drag=null,lost=0,sp=38,acc=0;
const sc=scene('<rect width="400" height="300" fill="#f1dfbf"/><rect y="70" width="400" height="60" fill="#cdb48a"/><rect y="96" width="400" height="26" fill="#3a3a40"/><g id="rl"></g><text x="392" y="88" text-anchor="end" font-size="10" fill="#7a3e1c">Landfill →</text>'+B.map((b,i)=>'<g transform="translate('+(52+i*99)+' 230)"><path d="M-36 -36h72l-6 64h-60z" fill="'+b[2]+'"/><path d="M-36 -36l10-8h52l10 8z" fill="'+b[2]+'" opacity=".7"/><text y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+b[1]+'</text></g>').join('')+'<g id="it"></g><text id="lo" x="10" y="20" font-size="12" font-weight="700" fill="#2a1d12">Landfill: 0</text>');
const ic=(it)=>'<g data-i="'+it.id+'" transform="translate('+it.x+' '+it.y+')"><rect x="-22" y="-20" width="44" height="40" fill="transparent"/>'+({pl:'<rect x="-6" y="-16" width="12" height="26" rx="5" fill="'+it.c+'"/><rect x="-3" y="-20" width="6" height="5" fill="#fff"/>',pa:'<rect x="-14" y="-10" width="28" height="20" fill="'+it.c+'"/><path d="M-14 -10l14 8 14-8" stroke="#7a5a2e" fill="none"/>',me:'<rect x="-8" y="-12" width="16" height="22" rx="3" fill="'+it.c+'"/><rect x="-8" y="-6" width="16" height="6" fill="#cf1f3a"/>',or:'<ellipse rx="13" ry="8" fill="'+it.c+'"/>'})[it.k]+'<text y="22" text-anchor="middle" font-size="8.5" fill="#2a1d12">'+it.n+'</text></g>';
const binAt=(x,y)=>y>185?B[Math.max(0,Math.min(3,Math.floor((x-3)/99)))][0]:null;
KEY=(k,d)=>{if(!d||!'1234'.includes(k))return;const it=I.filter(i=>i!==drag).sort((a,b)=>b.x-a.x)[0];if(!it)return;if(B[+k-1][0]===it.k){setScore(score+1);toast('+1 recycled');I=I.filter(i=>i!==it)}else toast('Wrong sack')};
sc.onpointerdown=e=>{const g=e.target.closest('[data-i]');if(!g)return;drag=I.find(i=>i.id==g.dataset.i);sc.setPointerCapture(e.pointerId)};
sc.onpointermove=e=>{if(!drag)return;const p=pt(sc,e);drag.x=p.x;drag.y=p.y};
sc.onpointerup=e=>{if(!drag)return;const b=binAt(drag.x,drag.y);if(b){if(b===drag.k){setScore(score+1);toast('+1 recycled');I=I.filter(i=>i!==drag)}else{toast('Wrong sack');drag.y=109}}else drag.y=109;drag=null};
loop((dt)=>{acc+=dt;if(acc>1.25){acc=0;const k=rnd(K);I.push({id:id++,x:-20,y:109,n:k[0],k:k[1],c:k[2]})}sp+=dt*.6;
I.forEach(i=>{if(i!==drag)i.x+=sp*dt});I=I.filter(i=>{if(i.x>420){lost++;$('lo').textContent='Landfill: '+lost;return false}return true});
$('rl').innerHTML=Array.from({length:14},(_,j)=>'<circle cx="'+(((j*30+performance.now()*sp/1000)%420)-10)+'" cy="109" r="3" fill="#6a6a72"/>').join('');$('it').innerHTML=I.map(ic).join('')});
timer(60,()=>finish('The yard is sorted'))},

potter(){let step='clay',v=0,h=0,shp=false,ang=0,pots=0;
const sc=scene('<rect width="400" height="300" fill="#e3b98a"/><rect y="0" width="400" height="40" fill="#c99566"/><path d="M180 0h40v30a20 20 0 0 1-40 0z" fill="#fff6dd" opacity=".6"/><rect x="290" y="70" width="100" height="6" fill="#7a3e1c"/><g id="sh"></g><g data-a="clay"><rect x="14" y="170" width="80" height="50" fill="#9a5a2e"/><g id="lump"><ellipse cx="54" cy="160" rx="24" ry="14" fill="#a8603a"/></g><text x="54" y="232" text-anchor="middle" font-size="10" fill="#2a1d12">Clay</text></g><rect x="150" y="66" width="140" height="10" rx="5" fill="#fff"/><rect x="206" y="66" width="44" height="10" rx="5" fill="#2f9e56" opacity=".55"/><rect id="sp" x="150" y="66" width="0" height="10" rx="5" fill="#0b5c99"/><text x="220" y="60" text-anchor="middle" font-size="10" fill="#2a1d12">Wheel speed</text><g id="pot"></g><ellipse cx="220" cy="232" rx="70" ry="14" fill="#5a3418"/><ellipse cx="220" cy="226" rx="70" ry="14" fill="#8a5230"/><g id="spk"></g><rect x="200" y="240" width="40" height="40" fill="#5a3418"/>','<button class="btn c3" id="kick">Kick</button><button class="btn c2" id="shape">Hold to shape</button><button class="btn c1" id="cut" disabled>Cut with wire</button>');
hold($('shape'),()=>shp=true,()=>shp=false);
KEY=(k,d)=>{if(k===' ')shp=d;else if(!d)return;else if(k==='k')v=Math.min(100,v+13);else if(k==='c'){if(step==='done')$('cut').click();else fire(sc.querySelector('[data-a="clay"]'))}};$('kick').onclick=()=>v=Math.min(100,v+13);
$('cut').onclick=()=>{if(step!=='done')return;pots++;setScore(pots);toast('Pot on the shelf +1');step='clay';h=0;$('cut').disabled=true;$('lump').style.display=''};
sc.onpointerdown=e=>{if(e.target.closest('[data-a="clay"]')){if(step!=='clay'){toast('Finish this pot first');return}step='throw';h=6;$('lump').style.display='none'}};
loop(dt=>{v=Math.max(0,v-22*dt);ang+=v*dt*6;$('sp').setAttribute('width',v*1.4);
if(step==='throw'&&shp){if(v>=40&&v<=72)h+=28*dt;else if(v>88){h=6;toast('Too fast! It collapsed')}else if(v<40&&Math.random()<.02)toast('Kick faster')}
if(step==='throw'&&h>=100){step='done';$('cut').disabled=false;toast('Ready. Cut it off')}
const H=step==='clay'?0:12+h*1.15,w=26+h*.2,y=222-H,wb=(step==='throw'&&(v<40||v>72)&&h>6)?Math.sin(ang/8)*3:0;
$('pot').innerHTML=H?'<path d="M'+(220-w*.5+wb)+' '+y+' C'+(220-w*.55)+' '+(y+H*.4)+' '+(220-w*1.1)+' '+(y+H*.55)+' '+(220-w*.9)+' 222 L'+(220+w*.9)+' 222 C'+(220+w*1.1)+' '+(y+H*.55)+' '+(220+w*.55)+' '+(y+H*.4)+' '+(220+w*.5+wb)+' '+y+' Z" fill="#b5653a"/><ellipse cx="'+(220+wb)+'" cy="'+y+'" rx="'+(w*.5)+'" ry="4" fill="#7a3e1c"/>':'';
$('spk').innerHTML=[0,1,2,3].map(i=>{const a=ang/30+i*Math.PI/2;return '<line x1="220" y1="226" x2="'+(220+Math.cos(a)*62)+'" y2="'+(226+Math.sin(a)*12)+'" stroke="#6a3c1e" stroke-width="2"/>'}).join('');
$('sh').innerHTML=Array.from({length:Math.min(pots,6)},(_,i)=>'<path d="M'+(300+i*15)+' 70c0-14 4-18 6-22h4c2 4 6 8 6 22z" fill="#b5653a"/>').join('')});
timer(60,()=>finish('The kiln is full'))},

pom(){let loaded=false,ang=-18,dragL=false,fill=0,need=.5,pat=1,sq=false;const P0={x:250,y:70};
const sc=scene('<rect width="400" height="300" fill="#ffe2b8"/><rect x="250" y="20" width="150" height="160" fill="#14a3a1"/><text x="325" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">كشك · Kiosk</text><rect y="200" width="400" height="100" fill="#c9b79a"/><g data-a="bk"><path d="M20 190h90l-8 40H28z" fill="#a8763e"/>'+[0,1,2,3,4].map(i=>'<circle cx="'+(38+i*15)+'" cy="'+(184-(i%2)*6)+'" r="10" fill="#cf1f3a"/>').join('')+'<text x="65" y="246" text-anchor="middle" font-size="10" fill="#2a1d12">Pomegranates</text></g><rect x="160" y="60" width="16" height="170" fill="#8a8f96"/><rect x="140" y="214" width="120" height="16" fill="#6a6f76"/><g id="pl"></g><g id="lv"></g><g data-a="gl"><path d="M180 176h40l-5 50h-30z" fill="#fff" opacity=".85" stroke="#9aa3ad"/><rect id="jc" x="180" y="226" width="40" height="0" fill="#cf1f3a"/></g><g id="cu"></g>');
const draw=()=>{const ph=118+Math.max(0,ang+18)*.6;$('pl').innerHTML='<rect x="176" y="'+(ph-8)+'" width="48" height="8" fill="#5a5f66"/><path d="M182 160h36l-6 12h-24z" fill="#9aa3ad"/>'+(loaded?'<path d="M188 158a12 9 0 0 1 24 0z" fill="#cf1f3a"/>':'');
const r=ang*Math.PI/180,hx=P0.x-100*Math.cos(r),hy=P0.y+100*Math.sin(r);$('lv').innerHTML='<line x1="'+P0.x+'" y1="'+P0.y+'" x2="'+hx+'" y2="'+hy+'" stroke="#3a3a40" stroke-width="8" stroke-linecap="round"/><circle cx="'+P0.x+'" cy="'+P0.y+'" r="7" fill="#6a6f76"/><g data-a="lv"><circle cx="'+hx+'" cy="'+hy+'" r="16" fill="#cf1f3a"/><text x="'+hx+'" y="'+(hy+4)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">PULL</text></g>';
const hh=fill*46;$('jc').setAttribute('y',226-hh);$('jc').setAttribute('height',hh);
$('cu').innerHTML=person(330,250,'#9c2a5a',1.4)+'<g transform="translate(330 150)"><rect x="-44" y="-18" width="88" height="30" rx="10" fill="#fff"/><text y="2" text-anchor="middle" font-size="11" font-weight="700" fill="#2a1d12">'+(need>.6?'Big cup · كبير':'Small cup · صغير')+'</text></g><rect x="290" y="270" width="80" height="6" rx="3" fill="#fff"/><rect x="290" y="270" width="'+(80*pat)+'" height="6" rx="3" fill="'+(pat>.35?'#2f9e56':'#cf1f3a')+'"/>'};
KEY=(k,d)=>{if(!d)return;if(k==='b')fire(sc.querySelector('[data-a="bk"]'));else if(k==='arrowdown'||k===' '){if(!loaded){toast('Load a pomegranate first');return}loaded=false;fill=Math.min(1.2,fill+.25);toast('Squeezed!');ang=45;draw();T.push(setTimeout(()=>{ang=-18;draw()},220))}else if(k==='enter')fire(sc.querySelector('[data-a="gl"]'))};
const newC=()=>{need=Math.random()<.5?.5:1;fill=0;pat=1};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
if(k==='bk'){if(loaded)toast('Press is already loaded');else loaded=true}
if(k==='lv'){dragL=true;sc.setPointerCapture(e.pointerId)}
if(k==='gl'){if(fill<need-.01)toast('Not full yet');else{const pr=need>.6?25:15;setScore(score+pr);toast(fill>need+.01?'Served, but juice wasted':'+'+pr+' EGP, bel hana');newC()}}draw()};
sc.onpointermove=e=>{if(!dragL)return;const p=pt(sc,e);ang=Math.max(-18,Math.min(45,Math.atan2(p.y-P0.y,P0.x-p.x)*180/Math.PI));if(ang>38&&loaded&&!sq){sq=true;loaded=false;fill=Math.min(1.2,fill+.25);toast('Squeezed!')}if(ang<10)sq=false;draw()};
sc.onpointerup=()=>{dragL=false;ang=-18;sq=false;draw()};
T.push(setInterval(()=>{pat-=.1/16;if(pat<=0){toast('Customer walked off');newC()}draw()},100));newC();draw();timer(60,()=>finish('Out of pomegranates'))},

shoe(){let tool='brush',dust=1,pol=0,shi=0,down=false,lx=0,ly=0,col='#7a4a2a',lastT=0;
const sc=scene('<rect width="400" height="300" fill="#d8c4a2"/><rect y="200" width="400" height="100" fill="#a8916c"/><path d="M0 200h400" stroke="#8a7350" stroke-width="3"/><rect x="40" y="0" width="70" height="140" fill="#3a3a52"/><rect x="120" y="150" width="190" height="70" rx="4" fill="#7a4a2a"/><rect x="120" y="150" width="190" height="10" fill="#9a6a3a"/><path d="M150 40h70v80h-70z" fill="#2a2a3a"/><g id="sh"></g><g id="tl"></g><text id="stp" x="200" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#2a1d12"></text>');
const T3=[['brush','Brush','فرشة'],['polish','Polish','ورنيش'],['cloth','Cloth','فوطة']];
const draw=()=>{$('sh').innerHTML='<g data-a="shoe"><path d="M140 148v-36h82l18 18c30 4 60 8 78 16 6 3 6 8 0 8H140z" fill="'+col+'"/><path d="M140 148v-36h82l18 18c30 4 60 8 78 16 6 3 6 8 0 8H140z" fill="#000" opacity="'+(pol*.45)+'"/><path d="M230 132c30 4 58 8 78 15" stroke="#fff" stroke-width="5" fill="none" opacity="'+(shi*.8)+'"/><path d="M140 148v-36h82l18 18c30 4 60 8 78 16 6 3 6 8 0 8H140z" fill="#c9bba4" opacity="'+(dust*.8)+'"/><rect x="138" y="150" width="184" height="6" rx="3" fill="#2a1d12"/></g>';
$('tl').innerHTML=T3.map((t,i)=>'<g data-a="t:'+t[0]+'" transform="translate('+(110+i*90)+' 255)"><rect x="-38" y="-24" width="76" height="46" rx="12" fill="'+(tool===t[0]?'#f2a516':'#fbf3e4')+'" stroke="#2a1d12" stroke-width="1.5"/><text y="-2" text-anchor="middle" font-size="12" font-weight="700" fill="#2a1d12">'+t[1]+'</text><text y="14" text-anchor="middle" font-size="11" fill="#2a1d12">'+t[2]+'</text></g>').join('');
$('stp').textContent=dust>.05?'Step 1: brush off the dust':pol<1?'Step 2: rub in the polish':'Step 3: buff it to a shine'};
KEY=(k,d,rep)=>{if(!d)return;if('123'.includes(k)&&!rep){tool=T3[+k-1][0];draw()}else if(k===' '||k.startsWith('arrow'))rub(70)};
const warn=m=>{const n=performance.now();if(n-lastT>1200){toast(m);lastT=n}};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(a&&a.dataset.a.startsWith('t:')){tool=a.dataset.a.slice(2);draw();return}down=true;lx=e.clientX;ly=e.clientY;sc.setPointerCapture(e.pointerId)};
sc.onpointerup=()=>down=false;
sc.onpointermove=e=>{if(!down&&e.pointerType!=='mouse')return;const d=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;const p=pt(sc,e);if(p.y<100||p.y>165||p.x<130||p.x>330)return;rub(d)};
const rub=d=>{
if(tool==='brush')dust=Math.max(0,dust-d/1400);else if(tool==='polish'){if(dust>.05)warn('Brush the dust off first');else pol=Math.min(1,pol+d/1400)}else{if(pol<1)warn('Polish it first');else shi=Math.min(1,shi+d/1000)}
if(shi>=1){setScore(score+10);toast('Shining! +10 EGP');dust=1;pol=0;shi=0;col=rnd(['#7a4a2a','#3a2418','#5a2e1e','#2a2a30']);tool='brush'}draw()};
draw();timer(60,()=>finish('Sun is going down'))},

fez(){let step='felt',heat=0,pressing=false,made=0;
const sc=scene('<rect width="400" height="300" fill="#e9d2b0"/><rect y="230" width="400" height="70" fill="#7a3e1c"/><rect x="250" y="30" width="140" height="8" fill="#7a3e1c"/><g id="shf"></g><g data-a="felt"><path d="M20 230l14-60h36l14 60z" fill="#cf1f3a"/><path d="M28 230l12-50h24l12 50z" fill="#b51830"/><text x="52" y="248" text-anchor="middle" font-size="10" fill="#fbe7c6">Felt</text></g><rect x="150" y="40" width="100" height="16" rx="4" fill="#5a5f66"/><g id="press"></g><path d="M160 230v-40c0-30 20-44 40-44s40 14 40 44v40z" fill="#c9a24a"/><path d="M168 230v-36c0-24 16-38 32-38" stroke="#f0d68a" stroke-width="4" fill="none"/><g id="on"></g><g data-a="tas"><rect x="300" y="190" width="70" height="40" rx="6" fill="#3a2418"/><path d="M320 196v26M335 196v26M350 196v26" stroke="#111" stroke-width="3"/><text x="335" y="248" text-anchor="middle" font-size="10" fill="#fbe7c6">Tassels</text></g><rect x="370" y="60" width="16" height="120" rx="8" fill="#fff"/><rect x="370" y="78" width="16" height="22" fill="#2f9e56" opacity=".55"/><rect id="hb" x="370" y="180" width="16" height="0" rx="8" fill="#cf1f3a"/><text x="378" y="54" text-anchor="middle" font-size="9" fill="#2a1d12">Heat</text><text id="st" x="200" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#2a1d12"></text>','<button class="btn c1" id="pr">Hold to press</button>');
const draw=()=>{const py=pressing?96:60;$('press').innerHTML='<rect x="194" y="56" width="12" height="'+(py-56)+'" fill="#6a6f76"/><path d="M164 '+py+'h72v10h-72z" fill="#3a3a40"/>';
$('on').innerHTML=step==='felt'?'':'<path d="M164 200l6-46c4-12 18-16 30-16s26 4 30 16l6 46z" fill="#cf1f3a" opacity="'+(step==='press'?.75:1)+'"/>'+(step==='tas'?'':'');
const hh=heat*1.2;$('hb').setAttribute('y',180-hh);$('hb').setAttribute('height',hh);
$('shf').innerHTML=Array.from({length:Math.min(made,6)},(_,i)=>'<g transform="translate('+(262+i*21)+' 30)"><path d="M-8 0l2-16h12l2 16z" fill="#cf1f3a"/><path d="M0 -16c4 0 6 6 7 12" stroke="#111" stroke-width="1.5" fill="none"/></g>').join('');
$('st').textContent={felt:'Step 1: put felt on the mould',press:'Step 2: hold Press, release in the green',tas:'Step 3: add the black tassel'}[step]};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='felt'){if(step!=='felt')toast('One tarboosh at a time');else{step='press';heat=0}}
if(a.dataset.a==='tas'){if(step!=='tas')toast(step==='felt'?'Shape the felt first':'Press it first');else{made++;setScore(made);toast('Tarboosh finished +1');step='felt'}}draw()};
const pOn=()=>{if(step!=='press'){toast('Put felt on the mould first');return}pressing=true},pOff=()=>{if(!pressing)return;pressing=false;if(heat>=67&&heat<=85){step='tas';toast('Perfect shape')}else if(heat<67){toast('Too soft, press again');heat=0}draw()};hold($('pr'),pOn,pOff);
KEY=(k,d)=>{if(k===' ')d?pOn():pOff();else if(d&&k==='f')fire(sc.querySelector('[data-a="felt"]'));else if(d&&k==='t')fire(sc.querySelector('[data-a="tas"]'))};
loop(dt=>{if(pressing){heat+=38*dt;if(heat>=100){pressing=false;heat=0;step='felt';toast('Burnt! Start with new felt')}}else heat=Math.max(0,heat-30*dt);draw()});
timer(60,()=>finish('Workshop closing on al-Ghouriya'))},

mesah(){const P=.8;let t0=0,ph=0,el=0,streak=0,lastB=-9,tapB=-9,need=-1,alarms=0,mx=200,flash=0,nextA=20,call='';
const HS=[[14,150],[88,118],[162,140],[236,108],[310,132]];const W=[];HS.forEach(([x,y],h)=>{W.push({x:x+16,y:y+16,s:'dark'},{x:x+42,y:y+16,s:'dark'},{x:x+16,y:y+52,s:'dark'},{x:x+42,y:y+52,s:'dark'})});
const NM=['Ya Omar','Ya Layla','Ya Hassan','Ya Mona','Ya Karim','Ya Nadia','Ya Samir','Ya Hoda'];
const sc=scene('<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="s1" offset="0" stop-color="#0d1430"/><stop id="s2" offset="1" stop-color="#26305a"/></linearGradient></defs><rect width="400" height="300" fill="url(#sky)"/><circle id="moon" cx="330" cy="40" r="16" fill="#f6ecc8"/><circle cx="337" cy="35" r="14" fill="#0d1430" id="moonc"/>'+[[40,30],[120,22],[210,48],[260,18],[90,60]].map(([x,y])=>'<circle class="st" cx="'+x+'" cy="'+y+'" r="1.6" fill="#fff"/>').join('')+
HS.map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="70" height="'+(232-y)+'" fill="#3a2f45"/><rect x="'+x+'" y="'+y+'" width="70" height="6" fill="#2a2234"/>').join('')+'<path d="M0 120c60 0 50-10 120-6" stroke="#f2a516" stroke-width="1.2" fill="none" opacity=".7"/>'+[20,60,100].map(x=>'<circle cx="'+x+'" cy="'+(118-x/30)+'" r="3.5" fill="#f2a516"/>').join('')+
'<g id="wn"></g><rect y="232" width="400" height="68" fill="#4a4152"/><g id="me"></g><circle cx="356" cy="266" r="12" fill="none" stroke="#f6ecc8" stroke-width="3"/><circle id="rg" cx="356" cy="266" r="40" fill="none" stroke="#f2a516" stroke-width="3"/><text x="356" y="296" text-anchor="middle" font-size="9" fill="#f6ecc8">beat</text><g id="dots"></g><text id="cl" x="200" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#f6ecc8"></text><text id="al" x="10" y="296" font-size="10" fill="#f6ecc8">Alarm clocks: 0</text>','<button class="btn c1" id="drum">Drum · طبلة</button>');
const pick=()=>{const d=W.map((w,i)=>w.s==='dark'?i:-1).filter(i=>i>=0);if(!d.length){W.forEach(w=>w.s='dark');toast('Next street');return pick()}need=rnd(d);W[need].s='need';call=rnd(NM)+', es-sahur!';streak=0};
const draw=()=>{$('wn').innerHTML=W.map((w,i)=>{const c={dark:'#1b1626',need:'#1b1626',lit:'#ffcf6b',alarm:'#bfe3f2'}[w.s];let o='<rect x="'+(w.x-9)+'" y="'+(w.y-11)+'" width="18" height="22" rx="2" fill="'+c+'"/>';
if(w.s==='need')o+='<rect x="'+(w.x-12)+'" y="'+(w.y-14)+'" width="24" height="28" rx="4" fill="none" stroke="#f2a516" stroke-width="2.5" opacity="'+(.5+.5*Math.sin(el*8))+'"/><text x="'+w.x+'" y="'+(w.y+4)+'" text-anchor="middle" font-size="10" fill="#f6ecc8">z</text>';
if(w.s==='alarm')o+='<g transform="translate('+w.x+' '+w.y+')"><circle r="6" fill="#fff" stroke="#0b5c99" stroke-width="1.5"/><path d="M0 -3v3h3" stroke="#0b5c99" stroke-width="1.3" fill="none"/></g>';return o}).join('');
const tx=need>=0?W[need].x:200;mx+=(tx-mx)*.06;
$('me').innerHTML=person(mx,272,'#f4f1ea',1.25)+'<g transform="translate('+(mx+16)+' 250)"><ellipse rx="10" ry="4" fill="'+(flash>0?'#f2a516':'#c9a24a')+'"/><path d="M-10 0c0 8 4 12 10 12s10-4 10-12" fill="#8a5a2b"/></g>';
$('rg').setAttribute('r',12+30*(1-ph));$('rg').setAttribute('opacity',ph>.82||ph<.14?1:.55);
$('dots').innerHTML=[0,1,2].map(i=>'<circle cx="'+(186+i*14)+'" cy="40" r="5" fill="'+(i<streak?'#f2a516':'#5a5470')+'"/>').join('');$('cl').textContent=call;$('al').textContent='Alarm clocks: '+alarms;
const k=Math.min(1,el/60);$('s1').setAttribute('stop-color',k<.6?'#0d1430':'#3b4a86');$('s2').setAttribute('stop-color',k<.35?'#26305a':k<.7?'#6a4a78':'#f2a36b');$('moonc').setAttribute('fill',k<.6?'#0d1430':'#3b4a86')};
const hit=()=>{if(!t0)return;const e=(performance.now()-t0)/1000,b=Math.round(e/P);ph=(e%P)/P;if(b===tapB){toast('One hit per beat');return}tapB=b;flash=.15;
if(ph>.82||ph<.14){if(b-lastB>1)streak=0;lastB=b;streak++;if(streak>=3&&need>=0){W[need].s='lit';setScore(score+1);toast(call.split(',')[0]+' is awake');need=-1;T.push(setTimeout(pick,500));streak=0}}else{streak=0;toast('Off the beat')}};
$('drum').onpointerdown=e=>{e.preventDefault();hit()};sc.onpointerdown=e=>{e.preventDefault();hit()};
KEY=(k,d)=>{if(d&&(k===' '||k==='d'))hit()};
loop((dt,t)=>{if(!t0)t0=t;el+=dt;flash=Math.max(0,flash-dt);ph=((t-t0)/1000%P)/P;sc.dataset.ph=ph.toFixed(3);
if(el>nextA){nextA=el+Math.max(.9,3.2-(el-20)*.08);const pool=W.map((w,i)=>w.s==='dark'||(w.s==='need'&&el>42)?i:-1).filter(i=>i>=0);if(pool.length){const i=rnd(pool);if(i===need){toast('An alarm clock got there first');need=-1;T.push(setTimeout(pick,500))}W[i].s='alarm';alarms++;if(alarms===1)toast('Rrring: an alarm clock')}}
draw()});
pick();draw();timer(60,()=>finish('Fajr: the fast begins'))},

bread(){let x=200,a=0,n=0,nT=0,nt=0,L=false,R=false,pl=false,pr=false,cars=[],holes=[],acc=0,sp=150,prog=0,down=0,lost=0,scroll=0,el=0;
const DEST=['a foul cart','a restaurant','a street stand'];let dest=0;const LN=[122,200,278];
const sc=scene('<rect width="400" height="300" fill="#d9c7a3"/><rect x="0" width="78" height="300" fill="#c9b18a"/><rect x="322" width="78" height="300" fill="#c9b18a"/><g id="sd"></g><rect x="80" width="240" height="300" fill="#55555e"/><g id="ln"></g><g id="ho"></g><g id="cr"></g><g id="me"></g><rect x="90" y="10" width="220" height="10" rx="5" fill="#fff"/><rect id="pg" x="90" y="10" width="0" height="10" rx="5" fill="#2f9e56"/><text id="ds" x="200" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">To a foul cart</text><text id="ls" x="8" y="292" font-size="10" fill="#2a1d12">Trays lost: 0</text><g transform="translate(360 40)"><path d="M-28 0a28 28 0 0 1 56 0" fill="none" stroke="#fff" stroke-width="6"/><path d="M-10 -26a28 28 0 0 1 20 0" fill="none" stroke="#2f9e56" stroke-width="6"/><line id="nd" x1="0" y1="0" x2="0" y2="-24" stroke="#cf1f3a" stroke-width="3" stroke-linecap="round"/><text y="14" text-anchor="middle" font-size="9" fill="#2a1d12">Tray</text></g>','<button class="btn c2" id="bl" aria-label="Steer left">◀ Left</button><button class="btn c2" id="br" aria-label="Steer right">Right ▶</button>');
hold($('bl'),()=>pl=true,()=>pl=false);hold($('br'),()=>pr=true,()=>pr=false);
let sp0=null;sc.onpointerdown=e=>{e.preventDefault();sc.setPointerCapture(e.pointerId);sp0=e.pointerId;const p=pt(sc,e);L=p.x<x;R=p.x>=x};
sc.onpointermove=e=>{if(sp0!==e.pointerId)return;const p=pt(sc,e);L=p.x<x-6;R=p.x>x+6};
sc.onpointerup=sc.onpointercancel=()=>{sp0=null;L=R=false};
KEY=(k,d)=>{if(k==='arrowleft'||k==='a')pl=d;else if(k==='arrowright'||k==='d')pr=d};
const drop=m=>{down=1.3;sc.dataset[m[0]==='C'?'crash':'fall']=(+(sc.dataset[m[0]==='C'?'crash':'fall']||0))+1;lost++;prog=0;a=0;n=0;toast(m);$('ls').textContent='Trays lost: '+lost};
loop(dt=>{el+=dt;sp=150+el*1.4;scroll+=sp*dt;
if(down>0){down-=dt;cars.forEach(c=>c.y+=sp*.6*dt)}else{
const vx=((R||pr)?1:0)-((L||pl)?1:0);const nx=Math.max(96,Math.min(304,x+vx*170*dt));const dx=(nx-x)/dt||0;x=nx;
nt-=dt;if(nt<=0){nt=.5+Math.random()*.5;nT=(Math.random()*2-1)*(7+el*.08)}n+=(nT-n)*Math.min(1,dt*3);
a+=(.7*a+n)*dt-.11*dx*dt;sc.dataset.a=a.toFixed(1);sc.dataset.x=x.toFixed(0);sc.dataset.cars=JSON.stringify(cars.map(c=>[c.x,Math.round(c.y)]));
if(Math.abs(a)>=40)drop('The bread fell! Back to the bakery');
prog+=dt/5;if(prog>=1){prog=0;setScore(score+1);toast('Delivered to '+DEST[dest]+' +1 tray');dest=(dest+1)%3}
acc+=dt;if(acc>Math.max(.95,1.8-el*.014)){acc=0;const free=LN.filter(l=>!cars.some(c=>c.x===l&&c.y<70));if(free.length>1){const l=rnd(free);cars.push({x:l,y:-40,c:rnd(['#f4f1ea','#cf1f3a','#0b5c99','#2a2a30','#f2a516']),m:Math.random()<.3})}}
if(Math.random()<dt*.5)holes.push({x:96+Math.random()*208,y:-10,hit:false});
cars.forEach(c=>c.y+=sp*.6*dt);holes.forEach(h=>h.y+=sp*dt);
if(cars.some(c=>Math.abs(c.x-x)<21&&c.y+26>228&&c.y-26<272))drop('Crash! The tray is on the asphalt');
holes.forEach(h=>{if(!h.hit&&Math.abs(h.x-x)<14&&Math.abs(h.y-250)<10){h.hit=true;a+=(Math.random()<.5?-1:1)*11;toast('Pothole!')}});}
cars=cars.filter(c=>c.y<340);holes=holes.filter(h=>h.y<320);
$('sd').innerHTML=[0,1,2,3].map(i=>{const y=((i*90+scroll*.95)%360)-60;return '<rect x="8" y="'+y+'" width="58" height="70" fill="#e8a25c"/><rect x="334" y="'+((y+45)%360-20)+'" width="58" height="70" fill="#f0c27b"/>'}).join('');
$('ln').innerHTML=Array.from({length:7},(_,i)=>{const y=((i*50+scroll)%350)-50;return '<rect x="159" y="'+y+'" width="4" height="24" fill="#f2e6c8"/><rect x="237" y="'+y+'" width="4" height="24" fill="#f2e6c8"/>'}).join('');
$('ho').innerHTML=holes.map(h=>'<ellipse cx="'+h.x+'" cy="'+h.y+'" rx="11" ry="6" fill="#33333a"/>').join('');
$('cr').innerHTML=cars.map(c=>c.m?'<g transform="translate('+c.x+' '+c.y+')"><rect x="-19" y="-38" width="38" height="76" rx="7" fill="#f4f1ea"/><rect x="-19" y="6" width="38" height="8" fill="#0b5c99"/><rect x="-15" y="24" width="30" height="10" rx="3" fill="#8cc7e8"/></g>':'<g transform="translate('+c.x+' '+c.y+')"><rect x="-17" y="-30" width="34" height="60" rx="8" fill="'+c.c+'"/><rect x="-13" y="12" width="26" height="12" rx="3" fill="#8cc7e8"/><rect x="-13" y="-22" width="26" height="8" rx="3" fill="#8cc7e8" opacity=".7"/></g>').join('');
const fell=down>0;$('me').innerHTML='<g transform="translate('+x+' 250)"><rect x="-2.5" y="0" width="5" height="26" rx="2" fill="#2a2a30"/><path d="M-12 -2h24" stroke="#2a2a30" stroke-width="3" stroke-linecap="round"/><path d="M-10 -2v-22a10 10 0 0 1 20 0v22z" fill="#2f6e9e"/><circle cy="-30" r="8" fill="#c98b5e"/><path d="M-8 -34a8 8 0 0 1 16 0" fill="#2a1d12"/>'+(fell?'':'<g transform="translate(0 -40) rotate('+a+')"><rect x="-44" y="-4" width="88" height="7" rx="3" fill="#a8763e"/>'+[-36,-24,-12,0,12,24,36].map(i=>'<ellipse cx="'+i+'" cy="-8" rx="7" ry="5" fill="#e0a85a" stroke="#b8803a"/>').join('')+'</g>')+'</g>'+(fell?'<g transform="translate('+(x+30)+' 262)">'+[0,1,2,3].map(i=>'<ellipse cx="'+(i*9-12)+'" cy="'+(i%2*5)+'" rx="7" ry="5" fill="#e0a85a"/>').join('')+'</g>':'');
$('nd').setAttribute('transform','rotate('+Math.max(-80,Math.min(80,a*2))+')');$('pg').setAttribute('width',prog*220);$('ds').textContent='To '+DEST[dest]});
timer(60,()=>finish('The bakery closes the oven'))},

foul(){const TP=['oil','cumin','lemon'],NM={foul:'Foul',oil:'Oil',cumin:'Cumin',lemon:'Lemon'},AR={foul:'فول',oil:'زيت',cumin:'كمون',lemon:'لمون'};
const COST=[5,8,11,15];let wave=0,price=10,bowl={},cust=null,lost=0,served=0,el=0,nextC=.6;
const sc=scene('<rect width="400" height="300" fill="#f0d9b0"/><rect width="400" height="150" fill="#e2c08a"/><rect x="20" y="30" width="90" height="70" fill="#c9a06a"/><rect x="290" y="20" width="100" height="90" fill="#d8b27a"/><rect y="200" width="400" height="100" fill="#b8a07a"/>'+
'<g id="cu"></g><rect x="40" y="150" width="250" height="80" rx="6" fill="#cf1f3a"/><rect x="40" y="150" width="250" height="12" fill="#2f9e56"/><circle cx="80" cy="238" r="18" fill="#3a2a1e"/><circle cx="250" cy="238" r="18" fill="#3a2a1e"/><text x="165" y="200" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">فول · Foul</text>'+
'<g data-a="foul"><rect x="48" y="104" width="64" height="44" fill="transparent"/><path d="M52 112h56l-6 36H58z" fill="#c9a24a"/><ellipse cx="80" cy="112" rx="28" ry="6" fill="#8a5a2b"/><text x="80" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">1 Foul</text></g>'+
'<g data-a="oil"><rect x="122" y="96" width="34" height="54" fill="transparent"/><path d="M132 148v-30l4-8v-8h6v8l4 8v30z" fill="#d8b42a"/><text x="139" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">2 Oil</text></g>'+
'<g data-a="cumin"><rect x="164" y="104" width="38" height="46" fill="transparent"/><rect x="170" y="122" width="26" height="26" rx="4" fill="#9a5a2e"/><rect x="172" y="116" width="22" height="8" rx="2" fill="#5a3418"/><text x="183" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">3 Cumin</text></g>'+
'<g data-a="lemon"><rect x="208" y="104" width="38" height="46" fill="transparent"/><ellipse cx="220" cy="140" rx="10" ry="8" fill="#e8d23a"/><ellipse cx="234" cy="142" rx="9" ry="7" fill="#d8c22a"/><text x="225" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">4 Lemon</text></g>'+
'<g data-a="bread"><rect x="250" y="104" width="44" height="46" fill="transparent"/><ellipse cx="272" cy="142" rx="20" ry="8" fill="#a8763e"/><ellipse cx="266" cy="135" rx="10" ry="6" fill="#e0a85a"/><ellipse cx="279" cy="134" rx="10" ry="6" fill="#e8b46a"/><text x="274" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">B Serve</text></g>'+
'<g id="bw"></g><g transform="translate(200 12)"><rect x="-190" y="0" width="380" height="40" rx="10" fill="#fff"/><text id="ct" x="-178" y="17" font-size="11" fill="#2a1d12">Cost per plate: 5 EGP</text><text id="pf" x="-178" y="32" font-size="10" fill="#62503d">Profit per plate: 5 EGP</text>'+
'<g data-a="dn"><rect x="34" y="7" width="26" height="26" rx="8" fill="#f1dfbf"/><text x="47" y="25" text-anchor="middle" font-size="16" font-weight="700" fill="#2a1d12">−</text></g><text id="pr" x="100" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#cf1f3a">10 EGP</text><g data-a="up"><rect x="140" y="7" width="26" height="26" rx="8" fill="#f1dfbf"/><text x="153" y="25" text-anchor="middle" font-size="16" font-weight="700" fill="#2a1d12">+</text></g></g>'+
'<text id="lc" x="392" y="292" text-anchor="end" font-size="10" fill="#2a1d12">Served 0 · Left 0</text><text x="8" y="292" font-size="9" fill="#2a1d12">Prices invented for play</text>');
const setD=()=>{const ds=sc.dataset;ds.order=cust?JSON.stringify(cust.o):'';ds.cost=COST[wave];ds.price=price;ds.waiting=cust&&!cust.leaving?1:0};
const newCust=()=>{const o=TP.filter(()=>Math.random()<.5);if(!o.length)o.push(rnd(TP));cust={o,b:8+Math.floor(Math.random()*9),p:1,c:rnd(['#0b5c99','#14a3a1','#9c2a5a','#2f9e56','#6b5b4a']),leaving:0,x:420};
 if(price>cust.b){cust.leaving=1.2;lost++;toast('“'+price+' pounds? Not today.”')}};
const draw=()=>{const c=COST[wave];$('ct').textContent='Cost per plate: '+c+' EGP';$('pf').textContent='Profit per plate: '+(price-c)+' EGP';$('pf').setAttribute('fill',price-c<0?'#cf1f3a':'#62503d');$('pr').textContent=price+' EGP';
$('lc').textContent='Served '+served+' · Left '+lost;
$('bw').innerHTML='<g transform="translate(165 172)"><ellipse rx="30" ry="9" fill="#fff" stroke="#9aa3ad"/>'+(bowl.foul?'<ellipse cy="-1" rx="24" ry="6" fill="#8a5a2b"/>':'')+(bowl.oil?'<ellipse cx="-6" cy="-2" rx="8" ry="2.5" fill="#e8c43a" opacity=".9"/>':'')+(bowl.cumin?'<circle cx="6" cy="-2" r="2" fill="#5a3418"/><circle cx="10" cy="0" r="1.6" fill="#5a3418"/><circle cx="2" cy="1" r="1.6" fill="#5a3418"/>':'')+(bowl.lemon?'<path d="M14 -4a5 5 0 0 1 8 4z" fill="#e8d23a"/>':'')+'</g>';
if(!cust){$('cu').innerHTML='';return}
$('cu').innerHTML=person(cust.x,206,cust.c,1.4)+(cust.leaving?'':'<g transform="translate('+(cust.x-6)+' 118)"><rect x="-40" y="-16" width="96" height="'+(18+cust.o.length*13)+'" rx="10" fill="#fff" stroke="#2a1d12" stroke-width="1.2"/><text x="8" y="-2" text-anchor="middle" font-size="10" font-weight="700" fill="#2a1d12">Foul · فول</text>'+cust.o.map((t,i)=>'<text x="8" y="'+(11+i*13)+'" text-anchor="middle" font-size="10" fill="#2a1d12">+ '+NM[t]+' · '+AR[t]+'</text>').join('')+'</g><rect x="'+(cust.x-24)+'" y="214" width="48" height="5" rx="2" fill="#fff"/><rect x="'+(cust.x-24)+'" y="214" width="'+(48*cust.p)+'" height="5" rx="2" fill="'+(cust.p>.35?'#2f9e56':'#cf1f3a')+'"/>')};
const act=k=>{if(k==='up'){price=Math.min(30,price+1);draw();return}if(k==='dn'){price=Math.max(3,price-1);draw();return}
if(k==='foul'){if(bowl.foul)toast('Already scooped');bowl.foul=true}else if(TP.includes(k)){if(!bowl.foul){toast('Scoop the foul first');return}bowl[k]=true}
else if(k==='bread'){if(!cust||cust.leaving){toast('Nobody is waiting');return}if(!bowl.foul){toast('The bowl is empty');return}
 const ok=TP.every(t=>!!bowl[t]===cust.o.includes(t));bowl={};if(!ok){toast('Not what they ordered');draw();return}
 if(price>cust.b){lost++;toast('“'+price+'? I can\'t pay that.”');cust.leaving=1.2;draw();return}
 const pf=price-COST[wave];setScore(score+pf);served++;toast((pf>=0?'+':'')+pf+' EGP profit · bel hana');cust.leaving=1.2}draw()};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(a)act(a.dataset.a)};
KEY=(k,d)=>{if(!d)return;const m={'1':'foul','2':'oil','3':'cumin','4':'lemon',b:'bread',enter:'bread',arrowup:'up','+':'up','=':'up',arrowdown:'dn','-':'dn'}[k];if(m)act(m)};
loop(dt=>{el+=dt;const w=Math.min(3,Math.floor(el/15));if(w!==wave){wave=w;toast('Bean and oil prices went up: '+COST[w]+' EGP a plate')}
if(!cust){nextC-=dt;if(nextC<=0)newCust()}else{cust.x+=(330-cust.x)*Math.min(1,dt*5);if(cust.leaving){cust.leaving-=dt;if(cust.leaving<=0){cust=null;nextC=.6}}else{cust.p-=dt/9;if(cust.p<=0){lost++;toast('They gave up waiting');cust.leaving=1}}}
setD();draw()});
draw();timer(60,()=>finish('The pot is empty'))},

roba(){const IT=[['Old fan','مروحة',60],['Radio','راديو',40],['Copper pot','حلة نحاس',120],['Chair','كرسي',50],['Old TV','تليفزيون',90],['Washing machine','غسالة',150],['Bicycle','عجلة',80],['Sewing machine','ماكينة خياطة',110]];
const OF=[.25,.5,.8],CX=110;let pos=0,push=false,kp=false,el=0,phones=false,call=0,bs=[];
for(let i=0;i<80;i++)bs.push({x:230+i*95,st:'closed',it:rnd(IT),fl:Math.random()<.5?0:1,c:rnd(['#e8a25c','#f0c27b','#d99a6c','#e6b98a']),p:rnd(['#0b5c99','#14a3a1','#9c2a5a','#2f9e56','#6b5b4a'])});
const sc=scene('<rect width="400" height="300" fill="#e9d6b3"/><g id="bd"></g><rect y="220" width="400" height="80" fill="#b8a07a"/><rect y="218" width="400" height="5" fill="#9a8460"/><g id="ca"></g><g id="of"></g><text x="8" y="292" font-size="9" fill="#2a1d12">Prices invented for play</text><text id="ph" x="392" y="292" text-anchor="end" font-size="10" font-weight="700" fill="#cf1f3a"></text>',
'<button class="btn c2" id="pu" aria-label="Push the cart">Push ▶</button><button class="btn" id="cb">Bekya! · بيكيا</button>');
hold($('pu'),()=>push=true,()=>push=false);
const open=()=>bs.find(b=>b.st==='open');
const doCall=()=>{call=1;const b=bs.find(b=>b.st==='closed'&&Math.abs(b.x-pos-CX)<45);if(!b){toast('Push on to the next balcony');return}
 if(Math.random()<.2){b.st='none';toast('No one answers');return}b.st='opening';b.t=.5};
$('cb').onpointerdown=e=>{e.preventDefault();doCall()};$('cb').onclick=e=>{if(!e.detail)doCall()};
const offer=i=>{const b=open();if(!b)return;const v=b.it[2],o=Math.round(v*OF[i]);
 if(o>=b.min){const pf=v-o;setScore(score+pf);b.st='sold';toast('Bought for '+o+', resold for '+v+': +'+pf+' EGP')}
 else{b.st='refused';toast(b.ph?'“Online it says '+Math.round(b.min/5)*5+'.”':'“For that? No way.”')}};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(a)offer(+a.dataset.a)};
KEY=(k,d)=>{if(k==='arrowright'||k==='d')kp=d;else if(!d)return;else if(k==='b'||k===' ')doCall();else if('123'.includes(k)&&k.length===1)offer(+k-1)};
loop(dt=>{el+=dt;if(!phones&&el>=25){phones=true;toast('Neighbours started checking prices on their phones');$('ph').textContent='📱 Prices online'}
if(push||kp)pos+=85*dt;call=Math.max(0,call-dt*1.2);
bs.forEach(b=>{if(b.st==='opening'){b.t-=dt;if(b.t<=0){b.st='open';b.ph=phones;b.min=b.it[2]*(phones?.62+Math.random()*.33:.12+Math.random()*.45)}}
 if((b.st==='open'||b.st==='opening')&&b.x-pos<CX-60){b.st='gone';toast('You pushed past them')}});
const ob=open(),ds=sc.dataset;ds.open=ob?1:0;ds.near=bs.some(b=>b.st==='closed'&&Math.abs(b.x-pos-CX)<45)?1:0;
$('bd').innerHTML=bs.filter(b=>b.x-pos>-60&&b.x-pos<460).map(b=>{const sx=b.x-pos,y=b.fl?110:50,on=b.st==='open'||b.st==='sold';
 return '<rect x="'+(sx-48)+'" y="20" width="96" height="200" fill="'+b.c+'"/><rect x="'+(sx-48)+'" y="20" width="96" height="6" fill="#00000022"/><rect x="'+(sx-16)+'" y="'+y+'" width="32" height="40" fill="'+(on?'#fbe7b0':b.st==='opening'?'#e8c98a':'#5a4636')+'"/>'+
 (on?person(sx,y+38,b.p,.8)+(b.ph&&b.st==='open'?'<rect x="'+(sx+8)+'" y="'+(y+14)+'" width="7" height="12" rx="1.5" fill="#1a1a1a"/><rect x="'+(sx+9)+'" y="'+(y+15)+'" width="5" height="8" fill="#8cc7e8"/>':''):'')+
 '<rect x="'+(sx-24)+'" y="'+(y+38)+'" width="48" height="12" fill="none" stroke="#3a2a1e" stroke-width="2"/><path d="M'+(sx-18)+' '+(y+38)+'v12M'+(sx-6)+' '+(y+38)+'v12M'+(sx+6)+' '+(y+38)+'v12M'+(sx+18)+' '+(y+38)+'v12" stroke="#3a2a1e" stroke-width="1.5"/>'+
 (b.st==='open'?'<g transform="translate('+sx+' '+(y-14)+')"><rect x="-48" y="-14" width="96" height="26" rx="8" fill="#fff" stroke="#2a1d12"/><text y="-3" text-anchor="middle" font-size="9" font-weight="700" fill="#2a1d12">'+b.it[0]+'</text><text y="8" text-anchor="middle" font-size="9" fill="#2a1d12">'+b.it[1]+'</text></g>':'')+
 (b.st==='sold'?'<text x="'+sx+'" y="'+(y-6)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#2f9e56">✓</text>':'')}).join('');
$('ca').innerHTML='<g transform="translate('+CX+' 252)"><rect x="-6" y="-14" width="70" height="22" rx="3" fill="#8a5a2b"/><rect x="-2" y="-28" width="22" height="14" fill="#9aa3ad"/><rect x="24" y="-24" width="16" height="10" fill="#c9a24a"/><circle cx="8" cy="14" r="9" fill="#3a2a1e"/><circle cx="50" cy="14" r="9" fill="#3a2a1e"/><path d="M-6 -8h-14" stroke="#3a2a1e" stroke-width="3"/></g>'+person(CX-34,262,'#4f6475',1.1)+(call>0?'<g opacity="'+Math.min(1,call*2)+'"><rect x="'+(CX-80)+'" y="176" width="92" height="22" rx="10" fill="#fff" stroke="#2a1d12"/><text x="'+(CX-34)+'" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#cf1f3a">Bekya! بيكيا</text></g>':'');
$('of').innerHTML=ob?OF.map((f,i)=>'<g data-a="'+i+'" style="cursor:pointer"><rect x="'+(184+i*70)+'" y="236" width="64" height="28" rx="10" fill="'+['#f1dfbf','#f2c46b','#f2a516'][i]+'" stroke="#2a1d12"/><text x="'+(216+i*70)+'" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#2a1d12">'+(i+1)+' · '+Math.round(ob.it[2]*f)+' EGP</text></g>').join(''):''});
timer(60,()=>finish('The cart is full'))},

aragoz(){const D={up:'▲',down:'▼',left:'◀',right:'▶'},LN={up:'Pop up!',down:'Duck!',left:'Bonk left!',right:'Bonk right!'};
let crowd=12,cue=null,gap=.8,el=0,pose=null,pz=0,laugh=0,thin=15,seats=[];
for(let i=0;i<12;i++)seats.push({x:40+i*29+(i%2)*6,y:248+(i%2)*14,c:rnd(['#0b5c99','#14a3a1','#9c2a5a','#2f9e56','#f2a516','#6b5b4a']),on:true,lt:0});
const sc=scene('<rect width="400" height="300" fill="#f3e2bd"/><rect y="200" width="400" height="100" fill="#d9c7a3"/><g id="bo"><rect x="130" y="30" width="140" height="190" fill="#b3261e"/>'+[0,1,2,3,4,5,6].map(i=>'<rect x="'+(130+i*20)+'" y="30" width="10" height="190" fill="#f2e6c8" opacity=".35"/>').join('')+'<path d="M120 30h160l-10-16H130z" fill="#f2a516"/><rect x="150" y="70" width="100" height="70" fill="#2a1d12"/></g><clipPath id="puc"><rect x="120" y="0" width="160" height="142"/></clipPath><g id="pu" clip-path="url(#puc)"></g><rect x="145" y="140" width="110" height="10" fill="#f2a516"/><g id="cq"></g><g id="cr"></g><rect x="10" y="10" width="110" height="10" rx="5" fill="#fff"/><rect id="lm" x="10" y="10" width="0" height="10" rx="5" fill="#f2a516"/><text x="10" y="32" font-size="9" fill="#2a1d12">Laugh meter</text><text id="cc" x="392" y="20" text-anchor="end" font-size="10" fill="#2a1d12">Crowd: 12</text>',
'<button class="btn c2" data-d="left" aria-label="Bonk left">◀</button><button class="btn c2" data-d="up" aria-label="Pop up">▲</button><button class="btn c2" data-d="down" aria-label="Duck">▼</button><button class="btn c2" data-d="right" aria-label="Bonk right">▶</button>');
const leave=()=>{const on=seats.filter(s=>s.on);if(on.length>2){rnd(on).on=false;crowd--}};
const act=d=>{pose=d;pz=.35;if(!cue)return;if(d===cue.d&&cue.t>0){setScore(score+crowd);laugh=Math.min(1,laugh+.18);seats.forEach(s=>s.lt=.6);toast(rnd(['Ha ha ha!','The crowd roars','Again! Again!','The kids shriek with laughter']));cue=null;gap=.45}
 else{toast('Wrong move: a few boos');leave();cue=null;gap=.6}};
document.querySelectorAll('#gb [data-d]').forEach(b=>b.onpointerdown=e=>{e.preventDefault();act(b.dataset.d)});
document.querySelectorAll('#gb [data-d]').forEach(b=>b.onclick=e=>{if(!e.detail)act(b.dataset.d)});
KEY=(k,d)=>{if(!d)return;const m={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'}[k];if(m)act(m)};
loop(dt=>{el+=dt;laugh=Math.max(0,laugh-dt*.08);pz=Math.max(0,pz-dt);if(pz===0)pose=null;seats.forEach(s=>s.lt=Math.max(0,s.lt-dt));
if(el>thin){thin+=7;if(crowd>2){leave();toast('Someone in the crowd wandered off')}}
if(cue){cue.t-=dt;if(cue.t<=0){toast('Too slow: the crowd fidgets');if(Math.random()<.5)leave();cue=null;gap=.6}}else{gap-=dt;if(gap<=0){const d=rnd(Object.keys(D).filter(k=>k!==(cue&&cue.d)));const T=Math.max(.8,1.5-el*.012);cue={d,t:T,T}}}
const ds=sc.dataset;ds.cue=cue?cue.d:'';
const ox=pose==='left'?-28:pose==='right'?28:0,oy=pose==='up'?-22:pose==='down'?40:0,rot=pose==='left'?-35:pose==='right'?35:0;
$('pu').innerHTML='<g transform="translate('+(200+ox)+' '+(118+oy)+')"><path d="M-14 30q14-34 28 0z" fill="#b3261e"/><circle cy="-2" r="12" fill="#e0b88a"/><path d="M-9 -10l9 -30 9 30z" fill="#cf1f3a"/><circle cx="-4" cy="-3" r="1.6"/><circle cx="4" cy="-3" r="1.6"/><path d="M-6 4q6 6 12 0" stroke="#2a1d12" stroke-width="1.5" fill="none"/><g transform="rotate('+rot+')"><line x1="10" y1="14" x2="34" y2="-6" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/></g></g>';
$('cq').innerHTML=cue?'<g transform="translate(325 100)"><circle r="34" fill="#fff" stroke="#2a1d12" stroke-width="1.5"/><circle r="30" fill="none" stroke="#2f9e56" stroke-width="5" stroke-dasharray="'+(188*cue.t/cue.T)+' 200" transform="rotate(-90)"/><text y="9" text-anchor="middle" font-size="26" font-weight="700" fill="#b3261e">'+D[cue.d]+'</text><text y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#2a1d12">'+LN[cue.d]+'</text></g>':'';
$('cr').innerHTML=seats.filter(s=>s.on).map(s=>person(s.x,s.y-(s.lt>0?Math.abs(Math.sin(s.lt*20))*4:0),s.c,.75)+(s.lt>.3?'<text x="'+s.x+'" y="'+(s.y-26)+'" text-anchor="middle" font-size="8" font-weight="700" fill="#b3261e">ha!</text>':'')).join('');
$('lm').setAttribute('width',110*laugh);$('cc').textContent='Crowd: '+crowd});
timer(60,()=>finish('The show is over'))},

erk(){const P=.7;let t0=0,el=0,streak=0,lastB=-9,phase='call',fill=0,pouring=false,pt0=0,lo=.72,hi=.88,cx=460,clk=0,mood='',spill=0,passed=0;
const sc=scene('<rect width="400" height="300" fill="#f3e2bd"/><rect width="400" height="200" fill="#e2c08a"/><path d="M0 60h70v140H0zM300 40h100v160H300z" fill="#d1a873"/><path d="M20 90h30v40H20zM320 70h26v36h-26zM360 70h26v36h-26z" fill="#8a5a2b"/><rect y="200" width="400" height="100" fill="#c9b18a"/>'+
'<g id="bt" transform="translate(70 70)"><circle r="30" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><circle id="ring" r="30" fill="none" stroke="#7a3f1c" stroke-width="5"/><text y="46" text-anchor="middle" font-size="10" fill="#2a1d12">beat</text></g>'+
'<g id="cu"></g><g id="me"></g><g id="gl"></g><text id="msg" x="200" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#7a3f1c">Clack the cymbals on the beat</text><g id="dots" transform="translate(200 44)"></g><text id="ps" x="392" y="292" text-anchor="end" font-size="10" fill="#2a1d12">Passed by: 0</text>',
'<button class="btn" id="eb">Clack · طق</button>');
const btn=$('eb');
const down=()=>{if(phase==='call'){if(!t0)return;const e=(performance.now()-t0)/1000,b=Math.round(e/P),off=Math.abs(e-b*P);clk=.15;
  if(off<.12&&b!==lastB){streak=(b===lastB+1)?streak+1:1;lastB=b;if(streak>=need()){phase='pour';fill=0;lo=.62+Math.random()*.18;hi=lo+.14;cx=460;streak=0;mood='';toast('Someone stops for a glass');btn.textContent='Hold to pour · صب'}}
  else{streak=0;toast('Off the beat')}}
 else if(phase==='pour'&&cx<300){pouring=true;pt0=performance.now()}};
const up=()=>{if(phase!=='pour'||!pouring)return;pouring=false;
 if(fill>=lo&&fill<=hi){setScore(score+1);mood='happy';toast(rnd(['A cold glass: shukran!','Perfect pour','Bel hana']));phase='leave'}
 else if(fill>0&&fill<lo)toast('Fill it a bit more')};
const need=()=>el<30?4:6;
btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture&&btn.setPointerCapture(e.pointerId);down()};btn.onpointerup=btn.onpointercancel=()=>up();
sc.onpointerdown=e=>{e.preventDefault();sc.setPointerCapture(e.pointerId);down()};sc.onpointerup=sc.onpointercancel=()=>up();
KEY=(k,d)=>{if(k===' '||k==='c'||k==='enter'){d?down():up()}};
loop(dt=>{el+=dt;if(!t0)t0=performance.now();const e=(performance.now()-t0)/1000,ph=(e%P)/P;clk=Math.max(0,clk-dt);
if(phase==='call'&&e-lastB*P>P*1.6&&streak){streak=0}
if(phase==='pour'){cx+=(250-cx)*Math.min(1,dt*4);if(pouring){fill+=(.22+(performance.now()-pt0)/1000*.55)*dt;if(fill>1){fill=1;pouring=false;spill=1;mood='sad';phase='leave';toast('Spilled! The customer walks off')}}}
if(phase==='leave'){cx+=180*dt;if(cx>460){phase='call';fill=0;lastB=-9;btn.textContent='Clack · طق';if(mood==='sad'){passed++;$('ps').textContent='Passed by: '+passed}}}
spill=Math.max(0,spill-dt);
const ds=sc.dataset;ds.ph=ph.toFixed(3);ds.phase=phase;ds.fill=fill.toFixed(2);ds.lo=lo.toFixed(2);ds.hi=hi.toFixed(2);ds.ready=phase==='pour'&&cx<300?1:0;
$('ring').setAttribute('r',8+22*(1-ph));$('bt').style.opacity=phase==='call'?1:.25;
$('msg').textContent=phase==='call'?'Clack the cymbals on the beat':phase==='pour'?'Hold to pour, let go in the green band':'';
$('dots').innerHTML=phase==='call'?Array.from({length:need()},(_,i)=>'<circle cx="'+((i-(need()-1)/2)*16)+'" r="5" fill="'+(i<streak?'#7a3f1c':'#fff')+'"/>').join(''):'';
$('cu').innerHTML=phase!=='call'?person(cx,236,'#14a3a1',1.3)+(mood==='happy'?'<text x="'+cx+'" y="176" text-anchor="middle" font-size="14">😊</text>':''):'';
const cy=clk>0?6:14,tilt=pouring?-38:0;
$('me').innerHTML='<g transform="translate(170 0)">'+person(0,214,'#f4f1ea',1.6)+'<rect x="-24" y="222" width="48" height="7" fill="#cf1f3a"/><g transform="rotate('+tilt+' 34 210)"><ellipse cx="34" cy="222" rx="18" ry="24" fill="#c8ccd2" stroke="#8a9099" stroke-width="2"/><path d="M34 198v-10l-6-8h12l-6 8" fill="#c8ccd2" stroke="#8a9099"/><path d="M50 236q12 0 18 10" stroke="#8a9099" stroke-width="4" fill="none"/><path d="M24 204l10-8 10 8M20 236h28" stroke="#f2a516" stroke-width="2" fill="none"/></g>'+
'<g transform="translate(-30 '+(226-cy)+')"><ellipse rx="8" ry="3" fill="#f2a516"/></g><g transform="translate(-30 '+(226+cy)+')"><ellipse rx="8" ry="3" fill="#d8902a"/></g>'+(clk>0?'<text x="-48" y="214" font-size="10" font-weight="700" fill="#7a3f1c">tak!</text>':'')+'</g>';
if(phase==='pour'||(phase==='leave'&&mood==='happy')){const gx=phase==='pour'?250:cx-24;$('gl').innerHTML='<g transform="translate('+gx+' 275)"><rect x="-14" y="'+(-50*hi)+'" width="28" height="'+(50*(hi-lo))+'" fill="#2f9e56" opacity="'+(phase==='pour'?.35:0)+'"/><rect x="-12" y="'+(-50*fill)+'" width="24" height="'+(50*fill)+'" fill="#4a2212"/><path d="M-13 -52v52h26v-52" fill="none" stroke="#2a1d12" stroke-width="2"/>'+(pouring?'<path d="M0 -58V'+(-50*fill)+'" stroke="#4a2212" stroke-width="3" fill="none"/>':'')+'</g>'}
else $('gl').innerHTML=spill>0?'<ellipse cx="250" cy="278" rx="'+(30*(1.2-spill))+'" ry="6" fill="#4a2212" opacity=".8"/>':''});
timer(60,()=>finish('The jar is empty'))},

sakka(){let w=0,fill=false,req=[0,0,0,0],piped=false;$('gTime').textContent='—';
const sc=scene('<rect width="400" height="300" fill="#ffd9a0"/><rect y="230" width="400" height="70" fill="#c9a77a"/><g data-a="sab"><rect x="14" y="120" width="96" height="110" fill="#e8d2a8"/><path d="M14 120h96l-10-20H24z" fill="#14a3a1"/><path d="M40 230v-50a22 22 0 0 1 44 0v50z" fill="#0b5c99"/><rect x="56" y="196" width="12" height="20" fill="#8cc7e8"/><text x="62" y="248" text-anchor="middle" font-size="10" fill="#2a1d12">Sabil · سبيل</text></g><g id="hs"></g><g id="pp"></g><g id="me"></g><rect x="20" y="20" width="120" height="12" rx="6" fill="#fff"/><rect id="wb" x="20" y="20" width="0" height="12" rx="6" fill="#0b5c99"/><text x="80" y="46" text-anchor="middle" font-size="10" fill="#2a1d12">Goatskin</text><text id="yr" x="390" y="24" text-anchor="end" font-size="15" font-weight="700" fill="#2a1d12">Cairo, 1836</text>');
const HX=[150,212,274,336];
const draw=()=>{$('hs').innerHTML=HX.map((x,i)=>'<g data-a="h:'+i+'"><rect x="'+(x-26)+'" y="'+(110+(i%2)*14)+'" width="52" height="'+(120-(i%2)*14)+'" fill="'+['#e8a25c','#f0c27b','#d98a4a','#e6b77a'][i]+'"/><path d="M'+(x-26)+' '+(110+(i%2)*14)+'h52v8h-52z" fill="#7a3e1c"/><rect x="'+(x-12)+'" y="'+(130+(i%2)*14)+'" width="24" height="22" fill="#7a3e1c" opacity=".6"/><rect x="'+(x-9)+'" y="198" width="18" height="32" fill="#5a2e1e"/>'+(req[i]&&!piped?'<g transform="translate('+x+' '+(100+(i%2)*14)+')"><path d="M-8 -16h16l-3 18h-10z" fill="#c2582c"/><rect x="-10" y="-20" width="20" height="5" rx="2" fill="#a0441e"/></g>':'')+'</g>').join('');
$('wb').setAttribute('width',w*1.2);$('me').innerHTML=person(120,240,'#6b5b4a',1.2)+'<ellipse cx="104" cy="214" rx="14" ry="10" fill="#8a5a2b" opacity="'+(.4+w/170)+'"/>';
$('pp').innerHTML=piped?'<path d="M0 262H360" stroke="#5a5f66" stroke-width="6"/>'+HX.map(x=>'<path d="M'+x+' 262v-32" stroke="#5a5f66" stroke-width="5"/>').join(''):''};
sc.onpointerdown=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='sab'){fill=true;sc.setPointerCapture(e.pointerId);return}
const i=+a.dataset.a.split(':')[1];if(piped){toast('They have taps now');return}if(!req[i]){toast('They don\'t need water yet');return}if(w<100){toast('Your goatskin isn\'t full');return}
req[i]=0;w=0;setScore(score+1);toast('Delivered. A family has water today');
if(score>=5){piped=true;draw();T.push(setTimeout(()=>{stop();gb.insertAdjacentHTML('beforeend','<div class="modal"><div class="big k">Pipes have reached the houses.</div><div class="muted">Nobody calls for the sakka anymore. You delivered '+score+' loads, and the job disappeared anyway. This is where every trade in this room is heading.</div>'+(cur.end?'<p class="endline">'+cur.end+'</p>':'')+'<button class="btn c1" id="again">Carry water again</button></div>');$('again').onclick=()=>run(cur);$('again').focus({preventScroll:true})},1400))}draw()};
sc.onpointerup=sc.onpointercancel=()=>fill=false;
KEY=(k,d)=>{if(k===' ')fill=d;else if(d&&'1234'.includes(k))fire(sc.querySelector('[data-a="h:'+(+k-1)+'"]'))};
loop(dt=>{if(fill)w=Math.min(100,w+55*dt);draw()});
T.push(setInterval(()=>{if(piped)return;const e=req.map((r,i)=>r?-1:i).filter(i=>i>=0);if(e.length)req[rnd(e)]=1},2600));draw()}
};

function intro(j){stop();setScore(0);$('gLabel').textContent=j.lab;$('gTime').textContent=j.k==='sakka'?'—':'60';
gb.innerHTML='<div class="gicon" style="background:'+j.col+'">'+(ico[j.k]?ico[j.k].replace('<svg','<svg width="60" height="60" aria-hidden="true"'):'<b class="k" aria-hidden="true">'+j.ar.slice(0,1)+'</b>')+'</div><div class="big k">Be '+(/^[aeiou]/i.test(j.en)?'an ':'a ')+j.en.toLowerCase()+' for a minute</div><div class="muted">'+j.how+'</div><div class="keys"><b>Keyboard:</b> '+j.keys+'</div><div class="endnote">Play to the end for the real story.</div><button class="btn c1" id="go">Start</button>';$('go').onclick=()=>run(j)}
function run(j){stop();setScore(0);G[j.k]();box.focus({preventScroll:true})}
const box=gb.closest('.game');
const map={' ':' ',Spacebar:' '};
const keyName=e=>map[e.key]||e.key.toLowerCase();
box.addEventListener('keydown',e=>{if(!KEY||e.target.closest('button'))return;const k=keyName(e);if(k===' '||k.startsWith('arrow')||k==='enter')e.preventDefault();if(e.repeat&&cur.k!=='shoe')return;KEY(k,true,e.repeat)});
box.addEventListener('keyup',e=>{if(!KEY)return;KEY(keyName(e),false,false)});
window.Game={
  load(j){cur=j;intro(j)},
  stop(){if(cur&&(raf||T.length||KEY))intro(cur);else stop()},
  get current(){return cur}
};
})();
