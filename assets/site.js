(() => {
  const PAGES = [
    ['index.html', 'Inicio'],
    ['programa.html', 'Programa'],
    ['resultados.html', 'Resultados'],
    ['sobre-mi.html', 'Sobre mí'],
    ['recursos.html', 'Recursos gratis'],
    ['preguntas.html', 'Preguntas'],
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const cur = f => (f === here || (here === '' && f === 'index.html')) ? ' aria-current="page"' : '';
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  window.ARROW = arrow;
  const reduce = false; // animaciones siempre activas (el Mac de Jordi tiene 'Reducir movimiento')
  document.documentElement.classList.add('js');

  /* cabecera, menú y pie compartidos */
  const hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML = `<div class="w"><a class="logo" href="index.html"><img src="assets/logo-blanco.png" alt="" width="36" height="36">Jordi Sarrió</a>
    <nav class="nav" aria-label="Principal">${PAGES.map(([f, t]) => `<a href="${f}"${cur(f)}>${t}</a>`).join('')}</nav>
    <a class="btn" href="aplicar.html">Empieza<i>${arrow}</i></a>
    <button class="mbtn" aria-expanded="false" aria-controls="mm"><b></b>Menú</button></div>`;
  document.body.prepend(hd);

  const mm = document.createElement('div');
  mm.className = 'mm'; mm.id = 'mm';
  mm.innerHTML = PAGES.concat([['aplicar.html', 'Empieza']]).map(([f, t], i) =>
    `<a class="big" href="${f}"${cur(f)}><span style="transition-delay:${120 + i * 55}ms">${t}</span></a>`).join('') +
    `<div class="foot"><span>Programa 1:1 de pérdida de grasa</span><a class="tlink" href="https://www.instagram.com/jordisarrio_coach/">@jordisarrio_coach</a></div>`;
  hd.after(mm);
  const mbtn = hd.querySelector('.mbtn');
  const setMenu = open => { document.body.classList.toggle('menu', open); mbtn.setAttribute('aria-expanded', open); mbtn.lastChild.textContent = open ? 'Cerrar' : 'Menú'; lenis && (open ? lenis.stop() : lenis.start()); };
  mbtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const ft = document.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML = `<div class="w"><div class="row">
      <div><a class="logo" href="index.html"><img src="assets/logo-blanco.png" alt="" width="36" height="36">Jordi Sarrió</a>
        <p class="mute" style="margin-top:18px;max-width:30ch">Programa 1:1 para perder grasa y quitarte la barriga sin vivir en el gimnasio ni comer aburrido.</p></div>
      <div><h4>Web</h4><ul>${PAGES.map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>Sígueme</h4><ul><li><a href="https://www.instagram.com/jordisarrio_coach/">Instagram</a></li><li><a href="https://www.youtube.com/watch?v=wG2Lw0tgRSM">YouTube</a></li></ul></div>
      <div><h4>Legal</h4><ul><li><a href="#legal">Aviso legal</a></li><li><a href="#legal">Privacidad</a></li><li><a href="#legal">Cookies</a></li><li><a href="#legal">Condiciones</a></li></ul></div>
    </div>
    <div class="big" aria-hidden="true">JORDI SARRIÓ</div>
    <div class="legal" id="legal"><span>© 2026 Jordi Sarrió</span><span>Versión de prueba: los textos legales se publicarán revisados antes del lanzamiento.</span></div></div>`;
  document.body.append(ft);

  /* cortina entre páginas */
  const cu = document.createElement('div');
  cu.className = 'curtain'; cu.setAttribute('aria-hidden', 'true');
  cu.innerHTML = '<div class="lg"><i class="b"></i><i class="f"></i><i class="y"></i></div><div class="bar"><b></b></div>';
  document.body.append(cu);
  const reveal = () => requestAnimationFrame(() => cu.classList.add('out'));
  addEventListener('pageshow', e => { if (e.persisted) { cu.className = 'curtain out'; } });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const href = a.getAttribute('href');
    if (!/^[\w-]+\.html$/.test(href)) return;
    e.preventDefault();
    setMenu(false);
    cu.className = 'curtain in';
    requestAnimationFrame(() => requestAnimationFrame(() => cu.classList.add('go')));
    setTimeout(() => { location.href = href; }, 1050);
  });

  /* desplazamiento suave + GSAP */
  let lenis = null;
  const g = window.gsap, ST = window.ScrollTrigger;
  if (g && ST) g.registerPlugin(ST);
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    if (ST) { lenis.on('scroll', ST.update); g.ticker.add(t => lenis.raf(t * 1000)); g.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }

  /* cabecera: fondo al bajar, se esconde al bajar rápido y vuelve al subir */
  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('on', y > 20);
    hd.classList.toggle('hide', y > 400 && y > last + 4 && !document.body.classList.contains('menu'));
    if (y < last - 4) hd.classList.remove('hide');
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const phx0=document.querySelector('.phx');
  if(phx0){const tone=()=>{const r=phx0.getBoundingClientRect();hd.classList.toggle('onlight',r.bottom>innerHeight*.55&&!document.body.classList.contains('menu'))};addEventListener('scroll',tone,{passive:true});tone();}

  /* revelados */
  const ready = (document.fonts && document.fonts.ready) || Promise.resolve();
  const boot = () => {
    reveal();
    if (!g || reduce) { document.documentElement.classList.remove('js'); return; }
    document.querySelectorAll('.lines').forEach(el => {
      const spans = el.querySelectorAll('.ln>span');
      const now = el.closest('[data-now]');
      const tw = { y: 0, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: now ? 0.35 : 0 };
      if (now) g.to(spans, tw);
      else g.to(spans, { ...tw, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    g.utils.toArray('.fade').forEach(el => {
      const now = el.closest('[data-now]');
      const tw = { opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: now ? 0.6 + (+el.dataset.d || 0) * 0.08 : (+el.dataset.d || 0) * 0.08 };
      if (now) g.to(el, tw); else g.to(el, { ...tw, scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    /* cabecera clara: al bajar, el fondo pasa a negro como en la portada */
    const phx=document.querySelector('.phx');
    if(phx&&window.ScrollTrigger){
      const h1=phx.querySelector('h1');
      g.timeline({scrollTrigger:{trigger:phx,start:'top top',end:'bottom top',scrub:true}})
        .to(phx,{backgroundColor:'#070707',ease:'none'},0)
        .to(phx.querySelectorAll('h1,.lede,.lapc b,.lapc span,.lapc small'),{color:'#f4f4f2',ease:'none'},0)
        .to(phx.querySelector('.vis')||{},{yPercent:-12,ease:'none'},0);
    }
    window.dispatchEvent(new Event('site:ready'));
  };
  window.SITE = { reduce, get lenis() { return lenis; }, arrow };
  Promise.race([ready, new Promise(r => setTimeout(r, 1200))]).then(boot);
})();
