(() => {
  const LANG = (document.documentElement.lang || 'es').slice(0, 2);
  const B = LANG === 'es' ? '' : '../';
  const T = {
    es: { nav: ['Inicio', 'Programa', 'Resultados', 'Sobre mí', 'Recursos gratis', 'Preguntas'], start: 'Empieza', menu: 'Menú', close: 'Cerrar', prog: 'Programa 1:1 de pérdida de grasa', foot: 'Programa 1:1 para perder grasa y quitarte la barriga sin vivir en el gimnasio ni comer aburrido.', web: 'Web', follow: 'Sígueme', legal: 'Legal', l1: 'Aviso legal', l2: 'Privacidad', l3: 'Cookies', l4: 'Condiciones', test: '', adv: 'Asesoramiento online. No sustituye el consejo médico.', lang: 'Idioma' },
    en: { nav: ['Home', 'Program', 'Results', 'About me', 'Free resources', 'FAQ'], start: 'Start', menu: 'Menu', close: 'Close', prog: '1:1 fat loss program', foot: '1:1 program to lose fat and get rid of your belly without living in the gym or eating boring food.', web: 'Site', follow: 'Follow me', legal: 'Legal', l1: 'Legal notice', l2: 'Privacy', l3: 'Cookies', l4: 'Terms', test: 'Test version: the legal texts will be published, reviewed, before launch.', adv: 'Online coaching. It does not replace medical advice.', lang: 'Language' },
    it: { nav: ['Home', 'Programma', 'Risultati', 'Chi sono', 'Risorse gratis', 'Domande'], start: 'Inizia', menu: 'Menu', close: 'Chiudi', prog: 'Programma 1:1 di perdita di grasso', foot: 'Programma 1:1 per perdere grasso e togliere la pancia senza vivere in palestra né mangiare noioso.', web: 'Sito', follow: 'Seguimi', legal: 'Legale', l1: 'Note legali', l2: 'Privacy', l3: 'Cookie', l4: 'Condizioni', test: 'Versione di prova: i testi legali saranno pubblicati, revisionati, prima del lancio.', adv: 'Consulenza online. Non sostituisce il parere medico.', lang: 'Lingua' },
    fr: { nav: ['Accueil', 'Programme', 'Résultats', 'À propos', 'Ressources gratuites', 'Questions'], start: 'Commence', menu: 'Menu', close: 'Fermer', prog: 'Programme 1:1 de perte de graisse', foot: 'Programme 1:1 pour perdre du gras et dire adieu au ventre sans vivre à la salle ni manger triste.', web: 'Site', follow: 'Suis-moi', legal: 'Légal', l1: 'Mentions légales', l2: 'Confidentialité', l3: 'Cookies', l4: 'Conditions', test: 'Version de test : les textes légaux seront publiés, relus, avant le lancement.', adv: 'Accompagnement en ligne. Ne remplace pas un avis médical.', lang: 'Langue' },
  }[LANG] || null;
  const L = T;
  const PAGES = ['index.html', 'programa.html', 'resultados.html', 'sobre-mi.html', 'recursos.html', 'preguntas.html'].map((f, i) => [f, L.nav[i]]);
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const cur = f => (f === here || (here === '' && f === 'index.html')) ? ' aria-current="page"' : '';
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  window.ARROW = arrow;
  const reduce = false; // animaciones siempre activas (el Mac de Jordi tiene 'Reducir movimiento')
  document.documentElement.classList.add('js');

  /* cabecera, menú y pie compartidos */
  const hd = document.createElement('header');
  hd.className = 'hd';
  const LANGS = [['es', 'Español'], ['en', 'English'], ['it', 'Italiano'], ['fr', 'Français']];
  const hrefFor = code => (code === 'es' ? B : B + code + '/') + here;
  const globe = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3Z"/></svg>';
  const FLAG = {
    es: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
    en: '<svg class="flag" viewBox="0 0 60 40" aria-hidden="true"><clipPath id="uk"><rect width="60" height="40"/></clipPath><g clip-path="url(#uk)"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></g></svg>',
    it: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/></svg>',
    fr: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#EF4135"/></svg>',
  };
  const langBox = `<div class="lng"><button class="lbtn" aria-expanded="false" aria-label="${L.lang}">${FLAG[LANG]}<span>${LANG.toUpperCase()}</span><svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="lmenu" role="menu">${LANGS.map(([c, n]) => `<a role="menuitem" hreflang="${c}" lang="${c}" href="${hrefFor(c)}"${c === LANG ? ' aria-current="true"' : ''}>${FLAG[c]}<span>${n}</span><b>${c.toUpperCase()}</b></a>`).join('')}</div></div>`;
  hd.innerHTML = `<div class="w"><a class="logo" href="index.html"><img src="${B}assets/logo-blanco.png" alt="" width="36" height="36">Jordi Sarrió</a>
    <nav class="nav" aria-label="Principal">${PAGES.map(([f, t]) => `<a href="${f}"${cur(f)}>${t}</a>`).join('')}</nav>
    ${langBox}
    <a class="btn" href="aplicar.html">${L.start}<i>${arrow}</i></a>
    <button class="mbtn" aria-expanded="false" aria-controls="mm"><b></b>${L.menu}</button></div>`;
  document.body.prepend(hd);

  const mm = document.createElement('div');
  mm.className = 'mm'; mm.id = 'mm';
  mm.innerHTML = PAGES.concat([['aplicar.html', L.start]]).map(([f, t], i) =>
    `<a class="big" href="${f}"${cur(f)}><span style="transition-delay:${120 + i * 55}ms">${t}</span></a>`).join('') +
    `<div class="foot"><span>${L.prog}</span><a class="tlink" href="https://www.instagram.com/jordisarrio_coach/">@jordisarrio_coach</a></div>`;
  hd.after(mm);
  const mbtn = hd.querySelector('.mbtn');
  const setMenu = open => { document.body.classList.toggle('menu', open); mbtn.setAttribute('aria-expanded', open); mbtn.lastChild.textContent = open ? L.close : L.menu; lenis && (open ? lenis.stop() : lenis.start()); };
  mbtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const SOC = [
    ['Instagram', 'https://www.instagram.com/jordisarrio_coach/', '<rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>'],
    ['YouTube', 'https://www.youtube.com/@jordisarrio_coach', '<path fill="currentColor" d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM9.8 15.1V8.9l5.7 3.1-5.7 3.1z"/>'],
    ['TikTok', 'https://www.tiktok.com/@coach_jordi', '<path fill="currentColor" d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.7 1.5V6.7a4.7 4.7 0 0 1-4.7-4.7z"/>'],
  ];
  const ft = document.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML = `<div class="w"><div class="row">
      <div><a class="logo" href="index.html"><img src="${B}assets/logo-blanco.png" alt="" width="36" height="36">Jordi Sarrió</a>
        <p class="mute" style="margin-top:18px;max-width:30ch">${L.foot}</p></div>
      <div><h4>${L.web}</h4><ul>${PAGES.map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>${L.follow}</h4><ul class="soc">${SOC.map(([n,u,svg])=>`<li><a href="${u}" target="_blank" rel="noopener"><span class="si"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg></span>${n}</a></li>`).join('')}</ul></div>
      <div><h4>${L.legal}</h4><ul><li><a href="${B}aviso-legal.html">${L.l1}</a></li><li><a href="${B}privacidad.html">${L.l2}</a></li><li><a href="${B}cookies.html">${L.l3}</a></li><li><a href="${B}condiciones.html">${L.l4}</a></li></ul></div>
    </div>
    <div class="big" aria-hidden="true">JORDI SARRIÓ</div>
    <div class="legal" id="legal"><span>© 2026 Jordi Sarrió</span><span>${L.adv}</span></div></div>`;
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
    if (!/^(\.\.\/)?([a-z]{2}\/)?[\w-]+\.html$/.test(href)) return;
    e.preventDefault();
    setMenu(false);
    cu.className = 'curtain in';
    requestAnimationFrame(() => requestAnimationFrame(() => cu.classList.add('go')));
    setTimeout(() => { location.href = href; }, 1050);
  });

  /* selector de idioma */
  const lng = hd.querySelector('.lng'), lbtn = hd.querySelector('.lbtn');
  const setL = o => { lng.classList.toggle('open', o); lbtn.setAttribute('aria-expanded', o); };
  lbtn.addEventListener('click', e => { e.stopPropagation(); setL(!lng.classList.contains('open')); });
  document.addEventListener('click', e => { if (!lng.contains(e.target)) setL(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setL(false); });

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

/* opiniones: carrusel con arrastre, flechas y barra de progreso */
window.addEventListener('site:ready',()=>{
  document.querySelectorAll('.testi').forEach(sec=>{
    const tr=sec.querySelector('.t-track'),bar=sec.querySelector('.t-bar i'),cards=[...tr.children];
    const step=()=>cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(tr).gap||0);
    const al=()=>{const l=Math.max(20,sec.querySelector('.t-head').getBoundingClientRect().left);tr.style.paddingLeft=tr.style.paddingRight=l+'px';tr.style.scrollPaddingLeft=l+'px'};al();addEventListener('resize',al);
    const upd=()=>{const m=tr.scrollWidth-tr.clientWidth;const p=m>0?tr.scrollLeft/m:1;bar.style.transform='scaleX('+(.1+.9*p)+')'};
    tr.addEventListener('scroll',upd,{passive:true});upd();
    sec.querySelector('.t-prev').onclick=()=>tr.scrollBy({left:-step(),behavior:'smooth'});
    sec.querySelector('.t-next').onclick=()=>tr.scrollBy({left:step(),behavior:'smooth'});
    tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();tr.scrollBy({left:step(),behavior:'smooth'})}if(e.key==='ArrowLeft'){e.preventDefault();tr.scrollBy({left:-step(),behavior:'smooth'})}});
    let down=false,x0=0,s0=0,moved=0;
    tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;x0=e.clientX;s0=tr.scrollLeft});
    addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;moved=Math.abs(dx);if(moved>4)tr.classList.add('drag');tr.scrollLeft=s0-dx});
    addEventListener('pointerup',()=>{if(!down)return;down=false;tr.classList.remove('drag');const st=step();tr.scrollTo({left:Math.round(tr.scrollLeft/st)*st,behavior:'smooth'})});
    tr.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))e.stopPropagation()},{passive:true});
    const g=window.gsap;
    if(g&&window.ScrollTrigger)g.from(cards.slice(0,5),{y:50,opacity:0,stagger:.08,duration:1.1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:sec,start:'top 80%',once:true}});
  });
});

/* aviso discreto "desliza para ver más": a los 4 s si no ha bajado nada, y cada vez que pasen 20 s sin mover el ratón ni tocar nada (nunca al final de la página). Se queda mientras siga quieto, latiendo suave; desaparece al moverse */
window.addEventListener('site:ready',()=>{
  const L=(document.documentElement.lang||'es').slice(0,2);
  const TX={es:'Desliza para ver más',en:'Scroll to see more',it:'Scorri per vedere di più',fr:'Fais défiler pour voir plus'}[L]||'Desliza para ver más';
  const CL={es:'Cerrar',en:'Close',it:'Chiudi',fr:'Fermer'}[L]||'Cerrar';
  const el=document.createElement('div');el.className='shint';el.setAttribute('role','status');
  el.innerHTML='<span class="ms" aria-hidden="true"></span><span>'+TX+' <span class="ar" aria-hidden="true">↓</span></span><button type="button" aria-label="'+CL+'">×</button>';
  document.body.appendChild(el);
  const atEnd=()=>scrollY+innerHeight>=document.documentElement.scrollHeight-Math.max(300,innerHeight*.5);
  const short=()=>document.documentElement.scrollHeight<innerHeight*1.4;
  let hideT,idleT,firstT;
  const hide=()=>{el.classList.remove('on','pulse');clearTimeout(hideT)};
  const show=()=>{if(short()||atEnd()||el.classList.contains('on'))return;el.classList.add('on');shownAt=Date.now();clearTimeout(hideT);hideT=setTimeout(()=>el.classList.add('pulse'),5000)};
  const arm=()=>{clearTimeout(idleT);idleT=setTimeout(show,20000)};
  let shownAt=0;
  const act=e=>{if(el.classList.contains('on')&&Date.now()-shownAt>600)hide();arm()};
  ['mousemove','pointerdown','keydown','wheel','touchstart'].forEach(e=>addEventListener(e,act,{passive:true}));
  addEventListener('scroll',()=>{if(scrollY>40){clearTimeout(firstT);hide()}arm()},{passive:true});
  el.querySelector('button').onclick=()=>{hide();arm()};
  firstT=setTimeout(()=>{if(scrollY<=40)show()},4000);
  arm();
});
