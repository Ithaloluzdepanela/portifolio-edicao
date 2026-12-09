/* ================================================
   SANTANA — script.js
   i18n · Cursor · Navegação · Revelação · Tagline · Carrossel · Timecode
================================================ */

const I18N = {
  pt: {
    'meta.title': 'SANTANA — Edição de vídeos para autoridade e vendas',
    'meta.description': 'SANTANA, video editor. Edição de vídeos para autoridade e vendas: vídeos curtos, longos e VSLs para infoprodutores que querem profissionalizar sua comunicação.',
    'a11y.skip': 'Pular para o conteúdo',
    'nav.work': 'Projetos',
    'nav.results': 'Resultados',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.openMenu': 'Abrir menu',
    'nav.closeMenu': 'Fechar menu',
    'hero.eyebrow': 'Video editor',
    'hero.title': 'Edição de vídeos para<br><span class="hl">autoridade e vendas.</span>',
    'hero.sub': 'Vídeos curtos, longos e VSLs para infoprodutores que querem profissionalizar sua comunicação.',
    'cta.primaryHref': 'https://wa.me/5538998707769?text=Gostaria%20de%20fazer%20um%20or%C3%A7amento!',
    'hero.cta': 'Conheça meu trabalho',
    'hero.secondary': 'Pedir orçamento no WhatsApp',
    'proof.videos': 'vídeos editados',
    'proof.views': 'visualizações',
    'proof.years': 'ano no mercado',
    'photo.heroAlt': 'Retrato do Santana com luz lateral e fundo escuro',
    'photo.aboutAlt': 'Santana olhando para a câmera, retrato em estúdio',
    'work.count': '09 trabalhos · YouTube e Reels',
    'work.group2': 'Projeto complementar · Vídeos longos',
    'work.channel': 'Ver o canal',
    'work.title': 'Trabalhos que<br>falam por si.',
    'work.lead': 'Vídeos longos e curtos. Cada um com um objetivo diferente, todos com o mesmo critério.',
    'work.kindYt': 'Edição de conteúdo · YouTube',
    'work.c1unit': 'dias',
    'work.c1': 'Para virar o vídeo mais visto do canal.',
    'work.c2': 'Vídeo mais visto do canal.',
    'work.c3': 'Trabalho recente.',
    'work.shortsTitle': 'Formato<br>curto.',
    'work.shortsLead': 'Reels e Shorts: o gancho nos primeiros segundos e ritmo até o último frame.',
    'tagline.text': 'Seu conteúdo merece<br><span class="hl">uma edição à altura.</span>',
    'results.title': 'Resultados',
    'results.lead': 'Os números de quem confiou a edição a mim.',
    'results.s1': 'Vídeos editados',
    'results.s1ctx': 'Entre YouTube, Reels e Shorts.',
    'results.s2': 'Visualizações nos vídeos editados',
    'results.s2ctx': 'Somando os vídeos editados para clientes.',
    'results.s3': 'Ano no mercado',
    'results.s3ctx': 'Mais de 200 vídeos editados nesse período.',
    'results.prints': 'Capturas de desempenho',
    'results.prev': 'Anterior',
    'results.next': 'Próximo',
    'about.title': 'Por trás de cada corte,<br>existe um olhar.',
    'about.lead': 'Sou Santana, editor de vídeos. Trabalho com infoprodutores e criadores que valorizam uma comunicação bem apresentada e uma parceria de edição consistente.',
    'contact.title': 'Vamos dar forma ao<br><span class="hl">seu próximo projeto?</span>',
    'contact.sub': 'Se você procura um editor para acompanhar seu conteúdo de forma contínua, vamos conversar.',
    'contact.cta': 'Vamos conversar',
    'contact.altLabel': 'E-mail',
    'contact.altText': 'santanaeditorcontato@gmail.com',
    'contact.altHref': 'mailto:santanaeditorcontato@gmail.com',
    'footer.roles': 'Video editor · Autoridade e vendas',
    'footer.copy': '© 2026 SANTANA. Todos os direitos reservados.',
    'work.group1': 'Autoridade · Vídeos longos',
    'results.note': 'O analytics acima é do canal inteiro entre 16/03 e 12/04/2026, não apenas dos vídeos que editei.',
    'results.alt1': 'Analytics do YouTube: 1,4 milhão de visualizações, 63,7 mil horas assistidas e 25,3 mil inscritos a mais',
    'results.alt2': 'Vídeos com 62,4 mil, 244 mil e 178 mil visualizações',
    'results.alt3': 'Vídeo destacado com 18,4 mil visualizações',
    'results.alt4': 'Vídeo destacado com 384 mil visualizações',
    'quotes.video': 'Depoimento em vídeo',
    'quotes.chat': 'Mensagem de cliente',
    'quotes.alt': 'Mensagem de cliente: isso nunca aconteceu, 10 mil views em 12 horas. Esse vídeo vai viralizar',
    'tagline.body': 'Cada projeto tem uma identidade, uma mensagem e um objetivo. Meu trabalho é transformar o material gravado em vídeos bem editados, respeitando a linguagem e a proposta de cada projeto.',
    'spec.title': 'Especialidades',
    'spec.lead': 'Dois formatos, com a mesma atenção a cada edição.',
    'spec.a': 'Autoridade',
    'spec.ad': 'Vídeos para YouTube, Reels e Shorts.',
    'spec.v': 'Vendas',
    'spec.vd': 'VSLs e vídeos comerciais.',
    'about.tag': 'Sobre',
    'partner.title': 'Mais do que entregar vídeos.<br><span class="hl">É construir uma parceria.</span>',
    'partner.text': 'Busco entender a identidade de cada projeto, manter uma comunicação próxima e acompanhar os conteúdos publicados para identificar oportunidades de aprimoramento na edição.'
  },
  en: {
    'meta.title': 'SANTANA — Video editing for authority and sales',
    'meta.description': 'SANTANA, video editor. Video editing for authority and sales: short videos, long videos and VSLs for course creators who want to professionalize how they communicate.',
    'a11y.skip': 'Skip to content',
    'nav.work': 'Work',
    'nav.results': 'Results',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'hero.eyebrow': 'Video editor',
    'hero.title': 'Video editing for<br><span class="hl">authority and sales.</span>',
    'hero.sub': 'Short videos, long videos and VSLs for course creators who want to professionalize how they communicate.',
    'cta.primaryHref': 'mailto:santanaeditorcontato@gmail.com?subject=Quote%20request',
    'hero.cta': 'See my work',
    'hero.secondary': 'Get a quote by email',
    'proof.videos': 'videos edited',
    'proof.views': 'views',
    'proof.years': 'year in the market',
    'photo.heroAlt': 'Portrait of Santana with side lighting on a dark background',
    'photo.aboutAlt': 'Santana looking at the camera, studio portrait',
    'work.count': '09 works · YouTube and Reels',
    'work.group2': 'Complementary project · Long videos',
    'work.channel': 'View the channel',
    'work.title': 'Work that<br>speaks for itself.',
    'work.lead': 'Long and short videos. Each with a different goal, all held to the same standard.',
    'work.kindYt': 'Content editing · YouTube',
    'work.c1unit': 'days',
    'work.c1': 'To become the channel\'s most viewed video.',
    'work.c2': 'Most viewed video on the channel.',
    'work.c3': 'Recent work.',
    'work.shortsTitle': 'Short<br>form.',
    'work.shortsLead': 'Reels and Shorts: the hook in the first seconds and pace to the last frame.',
    'tagline.text': 'Your content deserves<br><span class="hl">editing that matches.</span>',
    'results.title': 'Results',
    'results.lead': 'The numbers from people who trusted me with their editing.',
    'results.s1': 'Videos edited',
    'results.s1ctx': 'Across YouTube, Reels and Shorts.',
    'results.s2': 'Views on the videos edited',
    'results.s2ctx': 'Adding up the videos edited for clients.',
    'results.s3': 'Year in the market',
    'results.s3ctx': 'Over 200 videos edited in that time.',
    'results.prints': 'Performance screenshots',
    'results.prev': 'Previous',
    'results.next': 'Next',
    'about.title': 'Behind every cut,<br>there is a point of view.',
    'about.lead': 'I\'m Santana, a video editor. I work with course creators and content creators who value well presented communication and a consistent editing partnership.',
    'contact.title': 'Ready to shape<br><span class="hl">your next project?</span>',
    'contact.sub': 'If you\'re looking for an editor to work with your content on an ongoing basis, let\'s talk.',
    'contact.cta': 'Let\'s talk',
    'contact.altLabel': 'WhatsApp',
    'contact.altText': '+55 38 99870-7769',
    'contact.altHref': 'https://wa.me/5538998707769?text=Hi!%20I%27d%20like%20to%20get%20a%20quote.',
    'footer.roles': 'Video editor · Authority and sales',
    'footer.copy': '© 2026 SANTANA. All rights reserved.',
    'work.group1': 'Authority · Long videos',
    'results.note': 'The analytics above cover the whole channel from Mar 16 to Apr 12, 2026, not only the videos I edited.',
    'results.alt1': 'YouTube analytics: 1.4 million views, 63.7 thousand watch hours and 25.3 thousand more subscribers',
    'results.alt2': 'Videos with 62.4K, 244K and 178K views',
    'results.alt3': 'Highlighted video with 18.4K views',
    'results.alt4': 'Highlighted video with 384K views',
    'quotes.video': 'Video testimonial',
    'quotes.chat': 'Client message',
    'quotes.alt': 'Client message: this never happened, 10K views in 12 hours. This video is going to go viral',
    'tagline.body': 'Every project has an identity, a message and a goal. My job is to turn recorded footage into well edited videos that respect the language and the purpose of each project.',
    'spec.title': 'Specialties',
    'spec.lead': 'Two formats, with the same care in every edit.',
    'spec.a': 'Authority',
    'spec.ad': 'Videos for YouTube, Reels and Shorts.',
    'spec.v': 'Sales',
    'spec.vd': 'VSLs and commercial videos.',
    'about.tag': 'About',
    'partner.title': 'More than delivering videos.<br><span class="hl">It\'s building a partnership.</span>',
    'partner.text': 'I work to understand the identity of each project, keep communication close, and follow the published content to spot opportunities to improve the editing.'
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
