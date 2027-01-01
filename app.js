(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const norm=s=>s.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss');
// Fachbegriffe
const q=$('#q');
if(q){let L='';const T=$$('.term');
 const f=()=>{const s=norm(q.value.trim());let n=0;T.forEach(t=>{const w=norm($('h4',t).textContent);const ok=(!L||w[0].toUpperCase()===L)&&(!s||w.includes(s)||$$('p',t).some(p=>norm(p.textContent).includes(s)));t.hidden=!ok;n+=ok});
  $('#hits').textContent=n?(n===1?'1 Begriff':n+' Begriffe'):'Kein Begriff gefunden. Versuch es mit einem anderen Wort oder schreib mir, welcher Begriff fehlt.'};
 q.addEventListener('input',f);
 $('#az').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;L=b.dataset.l;$$('#az button').forEach(x=>x.setAttribute('aria-pressed',x===b));f()});}
// Bundesland
const p=$('#pick');if(p){p.value='';p.addEventListener('change',()=>{if(p.value)location.href=p.value})}
// Fotos filtern
const K={l:'alle',th:'alle'};
[['#fwland','l'],['#fwthema','th']].forEach(([id,k])=>{const c=$(id);if(!c)return;c.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;K[k]=b.dataset.k;$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;
 $$('#fwgrid [data-l]').forEach(x=>{const ok=(K.l==='alle'||x.dataset.l===K.l)&&(K.th==='alle'||x.dataset.th.split(' ').includes(K.th));x.hidden=!ok;n+=ok});$('#fwempty').hidden=n>0})});
// Blättern
const T=$('#track');
if(T){const n=T.children.length,i=()=>Math.round(T.scrollLeft/T.clientWidth);
 const u=()=>{const k=Math.min(i(),n-1);$('#vc').textContent=`Folie ${k+1} von ${n}`;$('#vp').disabled=k===0;$('#vnx').disabled=k===n-1};
 const go=k=>{const f=T.children[k];if(f)T.scrollTo({left:f.offsetLeft-T.offsetLeft,behavior:'smooth'})};
 T.addEventListener('scroll',()=>requestAnimationFrame(u));$('#vp').onclick=()=>go(i()-1);$('#vnx').onclick=()=>go(i()+1);
 T.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(i()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(i()-1)}});u();}
})();

/* Animationen (Januar 2027) */
{
const $=i=>document.getElementById(i);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const H=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Menü: Symbol wird zum X (nur auf dem Handy sichtbar) */
const mb=$('mb'),nav=$('mainnav');
if(mb&&nav){mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)});
 nav.addEventListener('click',e=>{if(e.target.closest('a')){mb.setAttribute('aria-expanded','false');nav.classList.remove('open')}});}
/* Text Swap: Lernen, Begleiten, Erinnern und am Ende Existieren */
const sw=$('swap');
if(sw&&!RM){const W=['Lernen.','Begleiten.','Erinnern.','Existieren.'];let k=0;sw.textContent=W[0];
 const step=()=>{sw.classList.add('out');setTimeout(()=>{k++;sw.textContent=W[k];sw.classList.remove('out');if(k<W.length-1)setTimeout(step,1500)},350)};
 setTimeout(step,1500);}
/* Number Pop-in: Zahlen zählen hoch, sobald sie sichtbar sind */
const st=$('stats');
if(st&&!RM&&'IntersectionObserver' in window){const bs=[...st.querySelectorAll('b')];const goal=bs.map(b=>parseInt(b.textContent,10)||0);bs.forEach(b=>b.textContent='0');
 const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();const t0=performance.now(),D=1200;
  const tick=t=>{const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);bs.forEach((b,i)=>b.textContent=Math.round(goal[i]*e));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});
 io.observe(st);}
/* 3D Tilt, ganz leicht, nur mit Maus */
if(!RM&&matchMedia('(hover: hover) and (pointer: fine)').matches){
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');document.querySelectorAll('.card.tilt').forEach(x=>{if(x!==c){x.classList.remove('tilt');x.style.transform=''}});if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.transform=`perspective(900px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg)`;});}
/* Error Shake: Suchfeld wackelt kurz, wenn nichts gefunden wird */
const q=$('q'),terms=$('terms');let had=true;
if(q&&terms)q.addEventListener('input',()=>{const none=!terms.querySelector('.term:not([hidden])')&&q.value.trim()!=='';if(none&&had&&!RM){q.classList.remove('shake');void q.offsetWidth;q.classList.add('shake')}had=!none});
/* Card Stack: Fachbegriffe als Karteikarten */
const fb=$('fcopen'),box=$('fcbox');
const GR=[...document.querySelectorAll('#terms .term')].map(t=>({w:t.querySelector('h4').textContent,e:[...t.querySelectorAll('p')].map(p=>({d:p.textContent,q:(p.nextElementSibling&&p.nextElementSibling.nextElementSibling&&p.nextElementSibling.nextElementSibling.classList.contains('q'))?p.nextElementSibling.nextElementSibling.textContent:''}))}));
if(GR.length&&fb&&box){let list=GR.slice(),k=0,back=false,busy=false;
 const front=g=>`<span class="lab">Fachbegriff</span><span class="wd">${H(g.w)}</span><span class="hint">Tippen zum Umdrehen</span>`;
 const rear=g=>`<span class="lab">${H(g.w)}</span>${g.e.slice(0,2).map(e=>`<p class="df">${H(e.d)}</p>`).join('')}<span class="sq">${H(g.e[0].q)}</span>`;
 const render=()=>{const n=list.length;const cards=[2,1,0].map(o=>{const g=list[(k+o)%n];if(o===0)return `<button class="fcard top" id="fctop" aria-label="Karte umdrehen">${back?rear(g):front(g)}</button>`;
   return `<div class="fcard" aria-hidden="true" style="transform:translate(${o*9}px,${o*9}px) rotate(${o*1.2}deg);opacity:${1-o*.25}">${front(g)}</div>`}).join('');
  $('fcstack').innerHTML=cards;$('fcn').textContent=`${k+1} / ${n}`;$('fctop').addEventListener('click',flip)};
 const flip=()=>{if(busy)return;const t=$('fctop');if(RM){back=!back;render();$('fctop').focus();return}busy=true;t.classList.add('flip');
  setTimeout(()=>{back=!back;render();const n=$('fctop');n.classList.add('flip');n.offsetWidth;n.classList.remove('flip');n.focus();setTimeout(()=>busy=false,400)},200)};
 const move=d=>{if(busy)return;const t=$('fctop');const done=()=>{k=(k+d+list.length)%list.length;back=false;render();$('fctop').focus();busy=false};
  if(RM||d<0){busy=true;done();return}busy=true;t.classList.add('gone');setTimeout(done,380)};
 fb.addEventListener('click',()=>{const o=box.hidden;box.hidden=!o;fb.setAttribute('aria-expanded',o);fb.textContent=o?'Karteikarten schließen':'Als Karteikarten lernen';if(o)render()});
 $('fcnext').addEventListener('click',()=>move(1));$('fcprev').addEventListener('click',()=>move(-1));$('fcflip').addEventListener('click',flip);
 $('fcmix').addEventListener('click',()=>{for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}k=0;back=false;render()});
 box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}});}
}
