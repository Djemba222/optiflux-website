{
const all=(s,r=document)=>[...r.querySelectorAll(s)];
// Menu mobile
all('header').forEach(h=>{const b=h.querySelector('.mb'),n=h.querySelector('nav');
const set=o=>{n.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.textContent=o?b.dataset.c:b.dataset.o};
b.onclick=()=>set(!n.classList.contains('on'));n.onclick=e=>e.target.closest('a')&&set(false);
h.onkeydown=e=>{if(e.key==='Escape'&&n.classList.contains('on')){set(false);b.focus()}}});
// Choix d'une situation
all('.pick').forEach(k=>{const b=all('button',k),p=all('.pan',k);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));p.forEach((y,j)=>y.hidden=i!==j)})});
// Formulaire : prépare un courriel, n'envoie rien
all('form').forEach(f=>{const v=n=>f.elements[n].value.trim(),pre=f.querySelector('pre'),cp=f.querySelector('.cp'),lab=cp.textContent;
f.onsubmit=e=>{e.preventDefault();
const s=f.elements.serv.closest('label').firstChild.textContent;
const t=[f.dataset.hi,v('msg'),s+(document.documentElement.lang.startsWith('fr')?'\u00a0: ':': ')+v('serv'),v('nom')+(v('ent')?'\n'+v('ent'):'')].join('\n\n');
pre.textContent=t;cp.textContent=lab;f.querySelector('.res').hidden=false;
location.href='mailto:contact@optiflux.com?subject='+encodeURIComponent(f.dataset.sub+(v('ent')||v('nom')))+'&body='+encodeURIComponent(t.replace(/\n/g,'\r\n'))};
cp.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent);cp.textContent=f.dataset.ok}catch{getSelection().selectAllChildren(pre)}}});
// Un lien vers un service ouvre sa fiche
const go=()=>{const h=location.hash.slice(1);
const d=h&&document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}};
addEventListener('hashchange',go);go();
}
