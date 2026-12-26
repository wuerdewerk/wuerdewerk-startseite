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
