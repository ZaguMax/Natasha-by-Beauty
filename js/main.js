const WA='',$=q=>document.querySelectorAll(q);
$('[data-f]').forEach(b=>b.onclick=()=>{$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('article').forEach(a=>a.hidden=!!b.dataset.f&&a.dataset.c!==b.dataset.f)});
$('[data-s]').forEach(b=>b.onclick=()=>{s.value=b.dataset.s;if(!s.value)s.selectedIndex=0;turnos.scrollIntoView()});
f.onsubmit=e=>{e.preventDefault();const t=`Hola! Soy ${n.value}. Quiero un turno de ${s.value}${d.value?' para el '+d.value.split('-').reverse().join('/'):''}.`;
if(WA)window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank');else msg.textContent='Vista previa: falta cargar el número. Mensaje: '+t};

const petals=(n,r,c,o)=>Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n+o})" d="M0 0C${-r} ${-r*.2} ${-r*.8} ${-r} 0 ${-r}S${r} ${-r*.2} 0 0" fill="${c}" stroke="#fff" stroke-width="1"/>`).join('');
const rose=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${petals(5,48,'#f6b3c8',0)}${petals(5,36,'#ee8fae',36)}${petals(4,25,'#e26a92',10)}${petals(3,15,'#cf4676',50)}<path d="M-4 1a5 5 0 1 1 6 4" fill="none" stroke="#fbd0dd" stroke-width="2"/></g>`;
const leaf=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q22-24 55 0Q22 24 0 0" fill="#d9a58c"/>`;
const star=(x,y,s,d)=>`<path class="sp" style="animation-delay:${d}s" transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12" fill="#d9976f"/>`;
const art=`<svg viewBox="0 0 200 320" aria-hidden="true">${leaf(70,100,-50)}${leaf(80,170,35)}${leaf(50,205,80)}${rose(65,135,1.2)}${rose(105,65,.7)}${rose(95,215,.8)}${star(160,30,1.2,0)}${star(150,150,.8,1)}${star(170,255,1,2)}${star(60,290,.7,.5)}${star(40,30,.6,1.5)}</svg>`;
addEventListener('load',()=>{const H=document.body.scrollHeight;for(let i=0,y=document.querySelector("header").offsetHeight+350;y<H-500;i++,y+=620){const e=document.createElement('div');e.className='deco '+(i%2?'r':'l');e.style.top=y+'px';e.innerHTML=art;document.body.append(e)}});
