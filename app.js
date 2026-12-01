(() => {
const C = CONFIG, $ = s => document.querySelector(s);
const fmt = n => '$ ' + n.toLocaleString('es-AR');
const wa = t => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(t)}`;
const byId = Object.fromEntries(C.productos.map(p => [p.id, p]));

// --- contacto
const hello = wa(C.contacto.mensajeWhatsapp);
['#heroWa', '#contactWa', '#waFab'].forEach(s => $(s).href = hello);
$('#telLink').textContent = C.contacto.telefono;
$('#telLink').href = 'tel:+' + C.contacto.whatsapp;
$('#horario').textContent = C.contacto.horario;
if (C.contacto.zonaEnvio) { $('#zona').textContent = 'Entregas: ' + C.contacto.zonaEnvio; $('#zonaLi').hidden = false; }
if (C.contacto.instagram) { $('#igLink').href = C.contacto.instagram; $('#igLi').hidden = false; }
$('#year').textContent = new Date().getFullYear();
$('#totalTxt').textContent = `${C.productos.length} muebles de fábrica, con entrega a domicilio`;
if (C.resenas.length) {
  $('#resenas').hidden = false;
  $('#reviews').innerHTML = C.resenas.map(r => `<blockquote>${'★'.repeat(r.estrellas || 5)}<p>${r.texto}</p><b>${r.autor}</b></blockquote>`).join('');
}

// --- menú
const burger = $('#burger'), links = $('#links');
burger.onclick = () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
links.onclick = e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } };

// --- tarjetas
const cardHTML = (p, lazy = true) => `
<article class="card" data-id="${p.id}">
  ${p.etiqueta ? `<span class="tag">${p.etiqueta}</span>` : ''}
  <div class="ph"><img src="${p.foto}" alt="${p.nombre}" width="480" height="480" ${lazy ? 'loading="lazy"' : ''}></div>
  <div class="bd">
    <h3>${p.nombre}</h3><p>${p.descripcion}</p>
    <div class="price"><b>${fmt(p.precio)}</b>${p.anterior ? `<s>${fmt(p.anterior)}</s>` : ''}</div>
    <div class="acts">
      <button class="add" data-add="${p.id}">Agregar</button>
      <a class="ask" target="_blank" rel="noopener" aria-label="Consultar ${p.nombre} por WhatsApp" href="${wa('¡Hola! Quería consultar por: ' + p.nombre + ' (' + fmt(p.precio) + ')')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.600 13.600c-.2.600-1.200 1.100-1.700 1.100-.4.100-1 .1-1.600-.1-2-.7-3.600-2-4.700-3.600-.7-1-1-2.100-.7-3 .2-.6.600-1 1-1.100h.5c.2 0 .3 0 .4.300l.7 1.600c.1.200 0 .3 0 .4l-.4.500c-.1.100-.2.300-.1.400.5.900 1.300 1.600 2.300 2.100.2.100.4.100.5-.1l.5-.7c.1-.2.300-.2.500-.1l1.500.7c.2.100.3.200.3.300 0 .1.100.5-.2 1.300z"/></svg></a>
    </div>
  </div>
</article>`;

// --- carrusel combos
const combos = C.productos.filter(p => p.categoria === 'Combos');
$('#carousel').innerHTML = combos.map(p => cardHTML(p)).join('');
const car = $('#carousel');
$('#carPrev').onclick = () => car.scrollBy({ left: -car.clientWidth * .8, behavior: 'smooth' });
$('#carNext').onclick = () => car.scrollBy({ left: car.clientWidth * .8, behavior: 'smooth' });

// --- catálogo
let cat = 'Todos', q = '';
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
$('#filters').innerHTML = ['Todos', ...C.categorias].map(c => `<button role="tab" data-cat="${c}" class="${c === cat ? 'on' : ''}">${c}</button>`).join('');
$('#filters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  cat = b.dataset.cat;
  document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('on', x === b));
  render();
};
$('#q').oninput = e => { q = norm(e.target.value.trim()); render(); };
function render() {
  const list = C.productos.filter(p => (cat === 'Todos' || p.categoria === cat) && (!q || norm(p.nombre + ' ' + p.descripcion + ' ' + p.categoria).includes(q)));
  $('#grid').innerHTML = list.length ? list.map(p => cardHTML(p)).join('') : '<p class="empty">No encontramos muebles con esa búsqueda. ¡Escribinos y te lo fabricamos o conseguimos!</p>';
  $('#count').textContent = `Mostrando ${list.length} ${list.length === 1 ? 'mueble' : 'muebles'}`;
  tilt();
}

// --- inclinación 3D en tarjetas (solo mouse)
function tilt() {
  if (!matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.querySelectorAll('.card').forEach(c => {
    if (c._t) return; c._t = 1;
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });
}

// --- escenario 3D del hero
const feat = C.productos.filter(p => p.destacado);
const stage = $('#stage'); let cur = 0, timer;
stage.innerHTML = feat.map((p, i) => `<div class="card3d" data-i="${i}"><img src="${p.foto}" alt="${p.nombre}" width="480" height="480" ${i ? 'loading="lazy"' : ''}></div>`).join('');
const cards3d = [...stage.children];
function place() {
  const n = feat.length;
  cards3d.forEach((el, i) => {
    let o = ((i - cur) % n + n) % n; if (o > n / 2) o -= n;
    el.style.setProperty('--o', o); el.style.setProperty('--a', Math.abs(o));
    el.classList.toggle('hide', Math.abs(o) > 2);
  });
  const p = feat[cur];
  $('#stageCap').innerHTML = `<b>${p.nombre}</b><span>${fmt(p.precio)}</span>`;
}
const go = d => { cur = (cur + d + feat.length) % feat.length; place(); };
const auto = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(1), 3800); };
$('#stPrev').onclick = () => { go(-1); auto(); };
$('#stNext').onclick = () => { go(1); auto(); };
stage.onclick = e => { const c = e.target.closest('.card3d'); if (!c || moved) return; const i = +c.dataset.i; if (i === cur) { $('#catalogo').scrollIntoView(); } else { cur = i; place(); auto(); } };
let sx = null, moved = false;
stage.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
stage.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) { moved = true; go(e.clientX < sx ? 1 : -1); auto(); } sx = null; });
place(); auto();

// --- carrito
let cart = {};
try { cart = JSON.parse(localStorage.getItem('alisson-cart') || '{}'); } catch (e) {}
Object.keys(cart).forEach(id => { if (!byId[id]) delete cart[id]; });
const save = () => { try { localStorage.setItem('alisson-cart', JSON.stringify(cart)); } catch (e) {} };
const total = () => Object.entries(cart).reduce((s, [id, n]) => s + byId[id].precio * n, 0);
const drawer = $('#drawer'), scrim = $('#scrim');
function openCart(o) {
  drawer.classList.toggle('open', o); drawer.setAttribute('aria-hidden', !o); scrim.hidden = !o;
  document.body.style.overflow = o ? 'hidden' : '';
}
function drawCart() {
  const ids = Object.keys(cart), count = ids.reduce((s, id) => s + cart[id], 0);
  $('#cartCount').textContent = count; $('#cartTotal').textContent = fmt(total());
  $('#cartItems').innerHTML = ids.length ? ids.map(id => { const p = byId[id]; return `
    <div class="line"><img src="${p.foto}" alt="" width="64" height="64">
      <div class="t"><b>${p.nombre}</b>${fmt(p.precio)}</div>
      <div class="qty"><button data-q="${id}" data-d="-1" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-q="${id}" data-d="1" aria-label="Sumar uno">+</button></div>
    </div>`; }).join('') : '<p class="emptycart">Todavía no sumaste muebles.<br>Elegí del catálogo y armá tu pedido.</p>';
  $('#orderForm').style.display = ids.length ? '' : 'none';
  save();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) { cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; drawCart(); const b = $('#cartOpen'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); a.textContent = '¡Agregado!'; setTimeout(() => a.textContent = 'Agregar', 900); }
  const m = e.target.closest('[data-q]');
  if (m) { const id = m.dataset.q; cart[id] += +m.dataset.d; if (cart[id] <= 0) delete cart[id]; drawCart(); }
});
$('#cartOpen').onclick = () => openCart(true);
$('#cartClose').onclick = scrim.onclick = () => openCart(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') openCart(false); });
$('#pagoSel').innerHTML = C.pedidos.formasDePago.map(f => `<option>${f}</option>`).join('');
$('#orderForm').onsubmit = e => {
  e.preventDefault();
  const f = e.target; if (!f.reportValidity()) return;
  const lines = Object.entries(cart).map(([id, n]) => `• ${n}x ${byId[id].nombre} — ${fmt(byId[id].precio * n)}`);
  const t = `¡Hola! Quiero hacer este pedido:\n${lines.join('\n')}\nTotal: ${fmt(total())}\nForma de pago: ${f.pago.value}\nLocalidad y dirección: ${f.direccion.value}\nNombre: ${f.nombre.value}` + (f.notas.value ? `\nAclaraciones: ${f.notas.value}` : '');
  window.open(wa(t), '_blank', 'noopener');
};

// --- aparecer al scrollear
const rv = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
  rv.forEach(x => io.observe(x));
} else rv.forEach(x => x.classList.add('in'));

render(); drawCart();
})();
