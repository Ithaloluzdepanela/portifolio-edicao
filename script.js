/* ================================================
   SANTANA — script.js
   i18n · Cursor · Navegação · Revelação · Tagline · Carrossel · Timecode
================================================ */

const I18N = {
  pt: {
    'meta.title': 'SANTANA — Conteúdo com direção. Edição com propósito.',
    'meta.description': 'SANTANA — direção criativa, edição de vídeo e estratégia de conteúdo para YouTube, Reels e Shorts. Edição pensada em retenção e resultado.',
    'a11y.skip': 'Pular para o conteúdo',
    'nav.work': 'Projetos',
    'nav.results': 'Resultados',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.openMenu': 'Abrir menu',
    'nav.closeMenu': 'Fechar menu',
    'hero.eyebrow': 'Direção criativa · Edição de vídeo · Estratégia de conteúdo',
    'hero.title': 'Seu conteúdo<br>já tem a mensagem.<br><span class="hl">Eu faço ela chegar.</span>',
    'hero.sub': 'Edição para YouTube, Reels e Shorts pensada em retenção: cada corte com um motivo para existir.',
    'cta.primaryHref': 'https://wa.me/5538998707769?text=Gostaria%20de%20fazer%20um%20or%C3%A7amento!',
    'cta.secondaryHref': '#projetos',
    'hero.cta': 'Pedir orçamento no WhatsApp',
    'hero.secondary': 'Ver projetos',
    'proof.videos': 'vídeos editados',
    'proof.views': 'visualizações',
    'proof.years': 'anos',
    'photo.heroAlt': 'Retrato do Santana com luz lateral e fundo escuro',
    'photo.aboutAlt': 'Santana olhando para a câmera, retrato em estúdio',
    'work.count': '06 trabalhos · YouTube e Reels',
    'work.title': 'Trabalhos que<br>falam por si.',
    'work.lead': 'Vídeos longos e curtos. Cada um com um objetivo diferente, todos com o mesmo critério.',
    'work.kindYt': 'Edição de conteúdo · YouTube',
    'work.c1unit': 'dias',
    'work.c1': 'Para virar o vídeo mais visto do canal.',
    'work.c2': 'Vídeo mais visto do canal.',
    'work.c3': 'Trabalho recente.',
    'work.shortsTitle': 'Formato<br>curto.',
    'work.shortsLead': 'Reels e Shorts: o gancho nos primeiros segundos e ritmo até o último frame.',
    'tagline.text': 'Conteúdo com direção.<br><span class="hl">Edição com propósito.</span>',
    'results.title': 'Resultados',
    'results.lead': 'Atenção é moeda. Estes são os números de quem confiou o corte a mim.',
    'results.s1': 'Vídeos editados',
    'results.s1ctx': 'Entre YouTube, Reels e Shorts.',
    'results.s2': 'Visualizações geradas',
    'results.s2ctx': 'Somando os vídeos editados para clientes.',
    'results.s3': 'Anos editando',
    'results.s3ctx': 'Cortando, testando e aprendendo o que segura o público.',
    'results.testimonial': 'Depoimento de cliente',
    'results.prints': 'Prints de resultados',
    'results.prev': 'Anterior',
    'results.next': 'Próximo',
    'about.title': 'Sobre',
    'about.lead': 'Meu nome é Santana. Edito vídeos há 5 anos, e meu trabalho é um só: <strong>fazer a sua mensagem chegar.</strong>',
    'about.body': 'Antes de cortar, eu entendo o que o vídeo precisa provocar. Depois, cada corte, transição e efeito existe por um motivo: segurar a atenção e levar o público até o fim.',
    'about.pr1': 'Luz',
    'about.pr1d': 'Clareza. O público entende a ideia sem esforço.',
    'about.pr2': 'Foco',
    'about.pr2d': 'Retenção. Nada na tela compete com o que importa.',
    'about.pr3': 'Propósito',
    'about.pr3d': 'Resultado. Cada vídeo tem um objetivo e é editado para ele.',
    'contact.title': 'Vamos dar<br><span class="hl">direção</span> ao seu conteúdo?',
    'contact.sub': 'Me conta sobre o seu canal e o que você quer alcançar. Eu respondo pelo WhatsApp.',
    'contact.cta': 'Pedir orçamento no WhatsApp',
    'contact.altLabel': 'E-mail',
    'contact.altText': 'santanaeditorcontato@gmail.com',
    'contact.altHref': 'mailto:santanaeditorcontato@gmail.com',
    'footer.roles': 'Direção criativa · Edição de vídeo · Estratégia de conteúdo',
    'footer.copy': '© 2026 SANTANA. Todos os direitos reservados.'
  },
  en: {
    'meta.title': 'SANTANA — Content with direction. Editing with purpose.',
    'meta.description': 'SANTANA — creative direction, video editing and content strategy for YouTube, Reels and Shorts. Editing built for retention and results.',
    'a11y.skip': 'Skip to content',
    'nav.work': 'Work',
    'nav.results': 'Results',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'hero.eyebrow': 'Creative direction · Video editing · Content strategy',
    'hero.title': 'Your content<br>already has the message.<br><span class="hl">I make it land.</span>',
    'hero.sub': 'Editing for YouTube, Reels and Shorts built for retention: every cut has a reason to exist.',
    'cta.primaryHref': 'mailto:santanaeditorcontato@gmail.com?subject=Quote%20request',
    'cta.secondaryHref': 'https://wa.me/5538998707769?text=Hi!%20I%27d%20like%20to%20get%20a%20quote.',
    'hero.cta': 'Get a quote by email',
    'hero.secondary': 'Or message me on WhatsApp',
    'proof.videos': 'videos edited',
    'proof.views': 'views',
    'proof.years': 'years',
    'photo.heroAlt': 'Portrait of Santana with side lighting on a dark background',
    'photo.aboutAlt': 'Santana looking at the camera, studio portrait',
    'work.count': '06 works · YouTube and Reels',
    'work.title': 'Work that<br>speaks for itself.',
    'work.lead': 'Long and short videos. Each with a different goal, all held to the same standard.',
    'work.kindYt': 'Content editing · YouTube',
    'work.c1unit': 'days',
    'work.c1': 'To become the channel\'s most viewed video.',
    'work.c2': 'Most viewed video on the channel.',
    'work.c3': 'Recent work.',
    'work.shortsTitle': 'Short<br>form.',
    'work.shortsLead': 'Reels and Shorts: the hook in the first seconds and pace to the last frame.',
    'tagline.text': 'Content with direction.<br><span class="hl">Editing with purpose.</span>',
    'results.title': 'Results',
    'results.lead': 'Attention is currency. These are the numbers from people who trusted me with the cut.',
    'results.s1': 'Videos edited',
    'results.s1ctx': 'Across YouTube, Reels and Shorts.',
    'results.s2': 'Views generated',
    'results.s2ctx': 'Adding up the videos edited for clients.',
    'results.s3': 'Years editing',
    'results.s3ctx': 'Cutting, testing and learning what keeps an audience watching.',
    'results.testimonial': 'Client testimonial',
    'results.prints': 'Result screenshots',
    'results.prev': 'Previous',
    'results.next': 'Next',
    'about.title': 'About',
    'about.lead': 'My name is Santana. I\'ve been editing videos for 5 years, and my job comes down to one thing: <strong>making your message land.</strong>',
    'about.body': 'Before I cut, I figure out what the video needs to make people feel. Then every cut, transition and effect is there for a reason: to hold attention and carry the audience to the end.',
    'about.pr1': 'Light',
    'about.pr1d': 'Clarity. The audience gets the idea without effort.',
    'about.pr2': 'Focus',
    'about.pr2d': 'Retention. Nothing on screen competes with what matters.',
    'about.pr3': 'Purpose',
    'about.pr3d': 'Results. Every video has a goal and is edited for it.',
    'contact.title': 'Ready to give<br>your content <span class="hl">direction</span>?',
    'contact.sub': 'Tell me about your channel and what you want to achieve. I reply by email.',
    'contact.cta': 'Get a quote by email',
    'contact.altLabel': 'WhatsApp',
    'contact.altText': '+55 38 99870-7769',
    'contact.altHref': 'https://wa.me/5538998707769?text=Hi!%20I%27d%20like%20to%20get%20a%20quote.',
    'footer.roles': 'Creative direction · Video editing · Content strategy',
    'footer.copy': '© 2026 SANTANA. All rights reserved.'
  }
};

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Tagline: divide em palavras (refeito a cada troca de idioma) ── */
let taglineObserver = null;

function setupTagline() {
  const el = document.getElementById('taglineText');
  if (!el) return;

  // Envolve cada palavra num <span class="w">, mantendo <br> e <span class="hl">
  const wrapWords = (node) => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const w = document.createElement('span');
            w.className = 'w';
            w.textContent = part;
            frag.appendChild(w);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
        wrapWords(child);
      }
    });
  };
  wrapWords(el);

  const words = el.querySelectorAll('.w');

  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    words.forEach(w => w.classList.add('on'));
    return;
  }

  if (taglineObserver) taglineObserver.disconnect();

  // Cada palavra acende ao cruzar uma linha a 65% da altura da tela
  taglineObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        taglineObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -35% 0px', threshold: 1 });

  words.forEach(w => taglineObserver.observe(w));
}

/* ── i18n ─────────────────────────────────────── */
(function initI18n() {
  const STORAGE_KEY = 'santana-lang';

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
    const nav = (navigator.language || 'pt').toLowerCase();
    return nav.startsWith('pt') ? 'pt' : 'en';
  }

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.pt;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key === 'meta.title') {
        document.title = dict[key] || el.textContent;
      } else if (key === 'meta.description') {
        el.setAttribute('content', dict[key] || el.getAttribute('content'));
      } else if (dict[key] != null) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-href]').forEach(el => {
      const href = dict[el.getAttribute('data-i18n-href')];
      if (href == null) return;
      el.setAttribute('href', href);
      if (/^https?:/.test(href)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
      } else {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
      if (attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
    });

    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');

    document.querySelectorAll('#langSwitch .lang-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    setupTagline();
  }

  applyLang(detectLang());

  const switchBtn = document.getElementById('langSwitch');
  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      const now = document.documentElement.getAttribute('lang').startsWith('pt') ? 'pt' : 'en';
      const next = now === 'pt' ? 'en' : 'pt';
      localStorage.setItem(STORAGE_KEY, next);
      applyLang(next);
    });
  }

  window.__santanaLang = () => (document.documentElement.lang.startsWith('pt') ? 'pt' : 'en');
})();


/* ── Cursor: mira de foco ─────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor || REDUCED_MOTION) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.body.classList.add('has-cursor');

  let mx = -100, my = -100, x = mx, y = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.classList.add('on');
  });
  document.addEventListener('mouseleave', () => cursor.classList.remove('on'));

  (function loop() {
    x += (mx - x) * 0.2;
    y += (my - y) * 0.2;
    cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  // Foco: a mira fecha sobre elementos clicáveis
  document.addEventListener('mouseover', e => {
    cursor.classList.toggle('focus', !!e.target.closest('a, button'));
  });

  // Sobre players e embeds o cursor nativo assume
  document.querySelectorAll('iframe, .reel-wrap, .video-wrap, .testimonial-video').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('deadzone'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('deadzone'));
  });
})();


/* ── Navegação: fundo ao rolar ────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('hero');
  if (!navbar || !hero || !('IntersectionObserver' in window)) return;

  new IntersectionObserver(([entry]) => {
    navbar.classList.toggle('scrolled', !entry.isIntersecting);
  }, { rootMargin: '-80px 0px 0px 0px', threshold: 0 }).observe(hero.querySelector('.hero-grid'));
})();


/* ── Menu mobile ──────────────────────────────── */
(function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  const setOpen = (open) => {
    links.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const dict = I18N[window.__santanaLang ? window.__santanaLang() : 'pt'];
    toggle.setAttribute('aria-label', open ? dict['nav.closeMenu'] : dict['nav.openMenu']);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
})();


/* ── Revelação ao rolar ───────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => entry.target.classList.add('visible'), Math.min(i * 80, 240));
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();


/* ── Números: contagem ao aparecer ────────────── */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length || REDUCED_MOTION || !('IntersectionObserver' in window)) return;

  const run = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      run(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  nums.forEach(n => observer.observe(n));
})();


/* ── Carrossel de prints ──────────────────────── */
(function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  if (!track || !prev || !next) return;

  const step = () => {
    const slide = track.querySelector('.c-slide:not(.wide)') || track.querySelector('.c-slide');
    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    return slide ? slide.offsetWidth + gap : 300;
  };
  const behavior = REDUCED_MOTION ? 'auto' : 'smooth';

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior }));

  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior }); }
  });
})();


/* ── Link ativo na navegação ──────────────────── */
(function initActiveLinks() {
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;

  const byId = {};
  links.forEach(l => { byId[l.getAttribute('href').slice(1)] = l; });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => { l.classList.remove('active'); l.removeAttribute('aria-current'); });
      const link = byId[entry.target.id];
      if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));
})();


/* ── Timecode da moldura do hero ──────────────── */
(function initTimecode() {
  const tc = document.getElementById('timecode');
  if (!tc || REDUCED_MOTION) return;
  const start = performance.now();
  const pad = n => String(n).padStart(2, '0');
  const tick = (now) => {
    const totalFrames = Math.floor(((now - start) / 1000) * 24);
    const f = totalFrames % 24;
    const s = Math.floor(totalFrames / 24) % 60;
    const m = Math.floor(totalFrames / 1440) % 60;
    tc.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
