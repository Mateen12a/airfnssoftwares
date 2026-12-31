import { startAnalytics, track, visitSource } from '../src/lib/analytics';
import { quotes } from './quotes';

startAnalytics();
const API=(import.meta.env.VITE_API_URL??'').trim().replace(/\/+$/,''),opened=Date.now();
let priced=false;
const $=i=>document.getElementById(i),
P={gb:{c:'£',platform:7500,mobile:6500,wa:2400,website:1500,assistant:3500,dash:2200,plan:450,care:250,pay:600,app:4000,wax:1500,ai:1800,move:400,lang:500},
ng:{c:'₦',platform:6500000,mobile:4500000,wa:2200000,website:750000,assistant:2500000,dash:1300000,plan:200000,care:150000,pay:350000,app:2800000,wax:1400000,ai:1200000,move:200000,lang:250000}},
T={platform:['Web app',8],mobile:['Mobile app',8],wa:['WhatsApp automation',4],assistant:['AI assistant',4],website:['Website',2],dash:['Admin dashboard',3],plan:['Not sure yet',1]},
X={app:['Mobile app too',['platform'],4],wax:['WhatsApp automation too',['platform','mobile','website'],2],ai:['AI assistant too',['platform','mobile','website'],2],pay:['Online payments',['platform','mobile','website','wa'],0],lang:['Second language',['platform','mobile','website','wa','assistant'],0],move:['Move our old content',['platform','website'],0]};
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}
let s={t:'platform',x:[],b:'',c:zone=='Africa/Lagos'?'ng':'gb'};
const m=n=>P[s.c].c+n.toLocaleString('en-GB');
$('types').innerHTML=Object.entries(T).map(([k,v])=>`<label><input type="radio" name="t" id="t-${k}" value="${k}"><span>${v[0]}</span><b data-k="${k}"></b></label>`).join('');
$('extras').innerHTML=Object.entries(X).map(([k,v])=>`<label><input type="checkbox" id="x-${k}" value="${k}"><span>${v[0]}</span><b data-k="${k}" data-plus="+"></b></label>`).join('');
let text='';
const ref=()=>visitSource()?`\n\nRef: ${visitSource()}`:'';
const Q=[['“Our supplier went quiet and we can’t change our own system.”','Every small change waits on someone who no longer answers. The risk grows each month.','We read the code, get you control of every account, and say honestly whether to keep it or rebuild.','Planning sprint','plan'],
['“We copy the same data between three spreadsheets.”','Hours go every week, and nobody is sure which version is right when a decision is due.','One record, one screen, and the report builds itself from it.','Admin dashboard','dash'],
['“People email us for things they could do themselves.”','Your team spends its day being a slow website: checking, booking, resending.','Members or customers sign in, book, pay and update their own details.','Web app','platform'],
['“It is so slow that people have stopped using it.”','You are still paying for it, and the real work has moved back to email and paper.','We measure it, fix what is slow, and watch it so you hear about a problem before your users do.','Planning sprint','plan'],
['“We answer the same twenty questions every day.”','Your most experienced people are tied up repeating what is already written down.','An assistant answers from your own documents and passes on what it does not know.','AI assistant','assistant'],
['“We have an idea and a board to convince.”','A description gets opinions. Something they can click gets a decision.','In one week you have the screens, the risks and a fixed price to put in front of them.','Planning sprint','plan']];
function prob(i){s.q=i;const v=Q[i];$('pl').innerHTML=Q.map((x,j)=>`<button type="button" data-q="${j}" aria-pressed="${j==i}">${x[0]}</button>`).join('');$('an').innerHTML=`<div><b>What it is really costing</b><p>${v[1]}</p></div><div><b>What changes</b><p>${v[2]}</p></div><div><b>Where to start</b><p>${v[3]}, <span data-k="${v[4]}"></span></p></div><a class="btn r" target="_blank" rel="noopener" href="https://wa.me/2349168324043?text=${encodeURIComponent('Hello AirFns, this is our problem: '+v[0].slice(1,-1)+' We are ')+encodeURIComponent(ref())}">That is us. Message AirFns</a>`;draw()}
$('pl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.q;prob(i);$('pl').children[i].focus({preventScroll:true});if(innerWidth<821)$('an').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
function draw(){const p=P[s.c],on=s.x.filter(k=>X[k][1].includes(s.t)),n=p[s.t]+on.reduce((a,k)=>a+p[k],0),one=s.t=='plan',wk=T[s.t][1]+on.reduce((a,k)=>a+X[k][2],0)+(one?' week':' weeks');
document.querySelectorAll('[data-k]').forEach(e=>e.textContent=(e.dataset.plus||'')+m(p[e.dataset.k]));document.querySelectorAll('[data-h]').forEach(e=>e.textContent=m(p[e.dataset.h]/2));
for(const k in P)$('c-'+k).checked=k==s.c;for(const k in T)$('t-'+k).checked=k==s.t;for(const k in X){$('x-'+k).disabled=!X[k][1].includes(s.t);$('x-'+k).checked=on.includes(k)}
if($('sum').textContent&&$('sum').textContent!=m(n))pop();$('sum').textContent=m(n);$('wk').textContent=wk;$('depl').textContent=one?'Paid before it begins':'50% before work starts';$('dep').textContent=m(one?n:n/2);$('fin').hidden=one;$('end').textContent=m(n/2);
text=`Hello AirFns, I priced a project on your page.\n\nI need: ${one?'Planning sprint':T[s.t][0]}${on.length?'\nWith: '+on.map(k=>X[k][0]).join(', '):''}${s.b.trim()?'\nIt is for: '+s.b.trim():''}\nPrice shown: ${m(n)}, ready in ${wk}\n${one?`I understand the ${m(n)} is paid before it begins.`:`I understand 50% (${m(n/2)}) is paid before work starts and 50% before it goes live.`}${ref()}`;
$('wa').href='https://wa.me/2349168324043?text='+encodeURIComponent(text)}
$('quote').addEventListener('input',e=>{const t=e.target;if(t.name=='c')s.c=t.value;else if(t.type=='radio')s.t=t.value;else if(t.type=='checkbox')s.x=t.checked?[...s.x,t.value]:s.x.filter(k=>k!=t.value);else s.b=t.value;draw();if(!priced){priced=true;track('price_started',{need:s.t,country:s.c})}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);track('quote_copied',{need:s.t,country:s.c});$('said').textContent='Copied. Paste it into an email to hello@airfnssoftwares.com'}catch{$('said').textContent='Copying is blocked here. Email hello@airfnssoftwares.com'}};
for(const id of ['topwa','trustwa'])$(id).href='https://wa.me/2349168324043?text='+encodeURIComponent('Hello AirFns, I would like to talk about a project.'+ref());
$('topwa').target='_blank';$('topwa').rel='noopener';

// Links can open the page on one service and currency: /pricing/?need=website&c=ng
const link=new URLSearchParams(location.search);
if(Object.hasOwn(T,link.get('need')??''))s.t=link.get('need');
if(Object.hasOwn(P,link.get('c')??''))s.c=link.get('c');
prob(0);

function pop(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(const id of ['sum','dep','end'])$(id).animate([{transform:'translateY(8px)',opacity:.3},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'})}

// Every WhatsApp button, counted with where on the page it was pressed
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/"]');if(a)track('whatsapp_click',{from:a.id||a.closest('section')?.id||'page',need:s.t,country:s.c})});

// Client quotes: only real, filled-in words are shown
const said=quotes.filter(q=>q.words.trim());
for(const q of said){const f=document.createElement('figure'),b=document.createElement('blockquote'),c=document.createElement('figcaption'),n=document.createElement('b'),a=document.createElement('a');
b.textContent=`“${q.words.trim()}”`;n.textContent=q.name;a.textContent=q.project;a.href=q.url;a.target='_blank';a.rel='noopener';f.dataset.r='';c.append(n,a);f.append(b,c);$('say').append(f)}
$('say').hidden=!said.length;

// Free website check: goes through the same contact API as the main site
$('checkform').addEventListener('submit',async e=>{e.preventDefault();
const form=e.target,f=Object.fromEntries(new FormData(form)),btn=form.querySelector('button'),site=f.site.trim(),out=$('checksaid');
btn.disabled=true;out.textContent='Sending...';
try{const r=await fetch(`${API}/api/contact`,{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(75000),
body:JSON.stringify({name:f.name.trim(),email:f.email.trim(),subject:`Free website check: ${site}`,message:`Please check this website: ${site}\nCame from: ${visitSource()||'not known'}`,website:f.website,_t:opened})});
const d=await r.json().catch(()=>null);
if(!r.ok||!d?.success)throw new Error(Object.values(d?.details??{}).flat()[0]||d?.error||'');
track('check_requested');form.reset();out.textContent='Sent. One of us will open your site and email you the list.'}
catch(x){out.textContent=(x.name=='Error'&&x.message)||'That did not send. Please email hello@airfnssoftwares.com or use WhatsApp.'}
btn.disabled=false});

// Reveal each block once, as it comes into view
document.querySelectorAll('section h2,.pb>*,#price .facts,.q,.pr article,.wk article,.also,.halves>div,.rules li,.ppl p,.st li,#skip li,.proof>div,#trust .top>div>p,#check form,#check .lead,#check ul,details').forEach(x=>x.dataset.r='');
document.querySelectorAll('[data-r]').forEach(x=>x.style.setProperty('--i',Math.min([...x.parentElement.children].filter(y=>'r' in y.dataset).indexOf(x),4)));
const seen=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('[data-r]').forEach(x=>seen.observe(x));
window.pageReady=true;
