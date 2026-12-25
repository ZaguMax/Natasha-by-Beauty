// Número de WhatsApp con código de país, solo dígitos (ej.: 549XXXXXXXXXX)
const WA = '';

const todos = (selector) => document.querySelectorAll(selector);
const porId = (id) => document.getElementById(id);

/* ---------- Filtros de servicios ---------- */
todos('[data-f]').forEach((boton) => {
  boton.onclick = () => {
    const filtro = boton.dataset.f;

    todos('[data-f]').forEach((b) => b.setAttribute('aria-pressed', b === boton));
    todos('article').forEach((tarjeta) => {
      tarjeta.hidden = Boolean(filtro) && tarjeta.dataset.c !== filtro;
    });
  };
});

/* ---------- Botones "Pedir turno" ---------- */
todos('[data-s]').forEach((boton) => {
  boton.onclick = () => {
    const servicio = porId('s');

    servicio.value = boton.dataset.s;
    if (!servicio.value) servicio.selectedIndex = 0;
    porId('turnos').scrollIntoView();
  };
});

/* ---------- Formulario de turnos ---------- */
porId('f').onsubmit = (evento) => {
  evento.preventDefault();

  const nombre = porId('n').value;
  const servicio = porId('s').value;
  const fecha = porId('d').value; // formato AAAA-MM-DD
  const dia = fecha ? ' para el ' + fecha.split('-').reverse().join('/') : '';
  const texto = `Hola! Soy ${nombre}. Quiero un turno de ${servicio}${dia}.`;

  if (WA) {
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(texto)}`, '_blank');
  } else {
    porId('msg').textContent = 'Vista previa: falta cargar el número. Mensaje: ' + texto;
  }
};

/* ---------- Fotos que aparecen al bajar ---------- */
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!sinMovimiento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas
      .filter((entrada) => entrada.isIntersecting)
      .forEach(({ target }) => {
        observador.unobserve(target);
        target.classList.add('revelar');
        target.classList.remove('oculto');
        // al terminar se quita la clase para dejar el elemento como antes
        setTimeout(() => target.classList.remove('revelar'), 900);
      });
  }, { threshold: 0.15 });

  todos('article, .duo img, .frame img').forEach((elemento) => {
    elemento.classList.add('oculto');
    observador.observe(elemento);
  });
}

/* ---------- Dibujos de flores (SVG) ---------- */
const petals=(n,r,c,o)=>Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n+o})" d="M0 0C${-r} ${-r*.2} ${-r*.8} ${-r} 0 ${-r}S${r} ${-r*.2} 0 0" fill="${c}" stroke="#fff" stroke-width="1"/>`).join('');
const rose=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${petals(5,48,'#f6b3c8',0)}${petals(5,36,'#ee8fae',36)}${petals(4,25,'#e26a92',10)}${petals(3,15,'#cf4676',50)}<path d="M-4 1a5 5 0 1 1 6 4" fill="none" stroke="#fbd0dd" stroke-width="2"/></g>`;
const leaf=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q22-24 55 0Q22 24 0 0" fill="#d9a58c"/>`;
const star=(x,y,s,d)=>`<path class="sp" style="animation-delay:${d}s" transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12" fill="#d9976f"/>`;

const flores = `<svg viewBox="0 0 200 320" aria-hidden="true">
  ${leaf(70,100,-50)}
  ${leaf(80,170,35)}
  ${leaf(50,205,80)}
  ${rose(65,135,1.2)}
  ${rose(105,65,.7)}
  ${rose(95,215,.8)}
  ${star(160,30,1.2,0)}
  ${star(150,150,.8,1)}
  ${star(170,255,1,2)}
  ${star(60,290,.7,.5)}
  ${star(40,30,.6,1.5)}
</svg>`;

/* ---------- Flores a los costados de la página ---------- */
addEventListener('load', () => {
  const alto = document.body.scrollHeight;
  let y = document.querySelector('header').offsetHeight + 350;

  for (let i = 0; y < alto - 500; i++, y += 620) {
    const adorno = document.createElement('div');

    adorno.className = 'deco ' + (i % 2 ? 'r' : 'l');
    adorno.style.top = y + 'px';
    adorno.innerHTML = flores;
    document.body.append(adorno);
  }
});
