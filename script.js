/* ============================================================
   PORTFOLIO — INTERACTIONS + I18N
   - Scroll progress bar
   - Parallax backgrounds (rAF, no jank)
   - Reveal-on-scroll (IntersectionObserver)
   - Display headline line stagger
   - Animated stat counters
   - Language toggle (EN/PT)
   - Mobile nav
   ============================================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- I18N ---------- */
const translations = {
  pt: {
    nav_mission: 'MISSÃO',
    nav_expertise: 'EXPERTISE',
    nav_projects: 'PROJETOS',
    nav_labs: 'LABS',
    nav_contact: 'CONTATO',
    nav_lang_pt: 'EN',
    nav_lang_en: 'PT',
    hero_year: 'PORTFÓLIO · 2026',
    hero_lede: 'DEV FULL-STACK POLIGLOTA · INTEGRAÇÃO INOVADORA DE IA',
    hero_cta: 'EXPLORAR MISSÃO',
    mission_eyebrow: '01 · MISSÃO',
    mission_line1: 'CONSTRUIR',
    mission_line2: 'SISTEMAS',
    mission_line3: 'QUE PENSAM',
    mission_lede: 'DEV FULL-STACK POLIGLOTA · INTEGRAÇÃO INOVADORA DE IA',
    mission_m1: 'CÓDIGO QUE ATRAVESSA STACKS — GO, PYTHON, C#, JAVA, JAVASCRIPT.',
    mission_m2: 'INTEGRO INTELIGÊNCIA ARTIFICIAL EM EMPRESAS E APLICAÇÕES — DA PROVA DE CONCEITO À PRODUÇÃO.',
    mission_m3: 'ENTREGO PLATAFORMAS COMPLETAS: BACKEND, INFRA EM CONTAINERS, WEB E MOBILE.',
    mission_stat1: 'LINGUAGENS EM PRODUÇÃO',
    mission_stat2: 'SISTEMAS EM PRODUÇÃO CONSTRUÍDOS',
    mission_stat3: 'FOCO EM IA APLICADA',
    mission_cta: 'VER CAPACIDADES',
    exp_eyebrow: '02 · CAPACIDADES',
    exp_title: 'EXPERTISE',
    exp_a1_title: 'PLATAFORMAS DE IA / RAG',
    exp_a1_desc: 'RETRIEVAL-AUGMENTED GENERATION COM INDEXAÇÃO HÍBRIDA (QDRANT + METADADOS), STORAGE OBJETIVO, BFF E AUTENTICAÇÃO OIDC EM PADRÃO CORPORATIVO.',
    exp_a2_title: 'BACKENDS DISTRIBUÍDOS',
    exp_a2_desc: 'APIS EM GO, PYTHON E C# — ARQUITETURAS MODULARES, AUDITÁVEIS, PRONTAS PARA CONTAINERS E ORQUESTRAÇÃO.',
    exp_a3_title: 'WEB · MOBILE · DASHBOARDS',
    exp_a3_desc: 'ECOSSISTEMAS COMPLETOS: NEXT.JS, REACT, APPS MOBILE E DASHBOARDS OPERACIONAIS INTEGRADOS À MESMA API.',
    exp_a4_title: 'FERRAMENTAS DE IA APLICADAS',
    exp_a4_desc: 'USO AVANÇADO DE COPILOTOS, AGENTES E LLMs EM FLUXOS REAIS — DA PROVA DE CONCEITO À ENTREGA EM PRODUÇÃO.',
    exp_stack_title: 'STACK PRINCIPAL',
    proj_eyebrow: '03 · LANÇAMENTOS',
    proj_title: 'PROJETOS',
    p1_micro: 'P-01 · CORPORATIVO · GO + NEXT.JS',
    p1_title: 'PLATAFORMA RAG',
    p1_desc: 'PLATAFORMA DE RETRIEVAL-AUGMENTED GENERATION CONSTRUÍDA PARA UM AMBIENTE CORPORATIVO. BACKEND EM GO, INDEXAÇÃO HÍBRIDA COM VETORES E METADADOS, STORAGE OBJETIVO E FRONTEND NEXT.JS COM AUTENTICAÇÃO OIDC EM PADRÃO BFF.',
    p2_micro: 'P-02 · ECOSSISTEMA · WEB + API + MOBILE',
    p2_title: 'ECOSSISTEMA OPERACIONAL',
    p2_desc: 'PLATAFORMA UNIFICADA COM DASHBOARD WEB, API CENTRAL E APLICATIVO MOBILE. DADOS SINCRONIZADOS EM TEMPO REAL ENTRE CAMPO E ESCRITÓRIO, COM ÚNICA BASE DE DADOS E MÚLTIPLOS CANAIS DE CONSUMO.',
    p3_micro: 'P-03 · PRODUTO · MODULAR',
    p3_title: 'PROJECT MANAGER MODULAR',
    p3_desc: 'PLATAFORMA DE GESTÃO DE CHECKLISTS, OBRAS E VISTORIAS TÉCNICAS. ARQUITETURA MODULAR QUE PERMITE GERIR CLIENTES, EQUIPES E PROJETOS COM AUDITABILIDADE COMPLETA E IMPLANTAÇÃO LEVE VIA CONTAINERS.',
    labs_eyebrow: '04 · LABORATÓRIO',
    labs_title: 'EXPERIMENTOS',
    labs_body: 'PESQUISA PESSOAL EM SISTEMAS DE BAIXO NÍVEL, ML E AUTOMAÇÃO — TERRENO ONDE TESTO IDEIAS QUE DEPOIS VIRAM PRODUTO.',
    l1_micro: 'L-01 · PYTHON · ML',
    l1_desc: 'EXPERIMENTO COM ARQUITETURAS STATE-SPACE (MAMBA) APLICADAS A SINAIS — DOCUMENTADO EM WIKI PRÓPRIA.',
    l1_btn: 'REPOSITÓRIO',
    l2_micro: 'L-02 · C · OS',
    l2_desc: 'EXPLORAÇÃO DE BAIXO NÍVEL — ESTUDOS DE KERNEL, BOOT E SISTEMAS OPERACIONAIS MÍNIMOS.',
    l2_btn: 'REPOSITÓRIO',
    l3_micro: 'L-03 · C · EMBEDDED',
    l3_desc: 'KERNEL EXPERIMENTAL PARA PLATAFORMAS ESP — FUNDAÇÃO PARA FIRMWARE PRÓPRIO E IOT.',
    l3_btn: 'REPOSITÓRIO',
    contact_eyebrow: '05 · CONTATO',
    contact_line1: 'VAMOS',
    contact_line2: 'LANÇAR ALGO?',
    contact_body: 'DISPONÍVEL PARA PROJETOS, CONSULTORIAS E INTEGRAÇÕES DE IA EM EMPRESAS E APLICAÇÕES.',
    footer_copy: '© 2026 · BRUNO KODJAOGLANIAN · TODOS OS DIREITOS RESERVADOS',
  }
};

/* Save original EN texts once on first load */
document.querySelectorAll('[data-i18n]').forEach(el => {
  if (!el.dataset.en) el.dataset.en = el.textContent.trim();
});

let currentLang = 'en';

function applyLang(lang) {
  currentLang = lang;
  const isPt = lang === 'pt';
  const dict = translations[lang] || {};
  document.documentElement.lang = isPt ? 'pt-BR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (isPt && dict[key] !== undefined) {
      if (el.children.length === 0) el.textContent = dict[key];
    } else if (!isPt && el.dataset.en) {
      if (el.children.length === 0) el.textContent = el.dataset.en;
    }
  });

  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.dataset.lang = isPt ? 'en' : 'pt';
    btn.textContent = isPt ? 'EN' : 'PT';
    btn.setAttribute('aria-label', isPt ? 'Switch to English' : 'Switch to Portuguese');
  }
  localStorage.setItem('portfolio_lang', lang);
}

const savedLang = localStorage.getItem('portfolio_lang');
if (savedLang && savedLang !== 'en') applyLang(savedLang);

document.getElementById('langToggle')?.addEventListener('click', () => {
  const next = currentLang === 'en' ? 'pt' : 'en';
  document.body.classList.add('lang-transition');
  requestAnimationFrame(() => {
    applyLang(next);
    setTimeout(() => document.body.classList.remove('lang-transition'), 280);
  });
});

/* ---------- NAV ---------- */
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('is-open');
  toggle.classList.toggle('is-open', open);
});
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.classList.remove('is-open');
  });
});

/* ---------- SCROLL: progress + nav state + parallax ---------- */
const progress = document.getElementById('progress');
const parallaxScenes = Array.from(document.querySelectorAll('[data-parallax]'));
const PARALLAX_STRENGTH = 0.18;

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (y / h) * 100 : 0;
    progress.style.width = pct + '%';

    if (y > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');

    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      for (const s of parallaxScenes) {
        const r = s.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const sceneCenter = r.top + r.height / 2;
        const offset = (sceneCenter - vh / 2) * PARALLAX_STRENGTH;
        s.style.setProperty('--py', `calc(50% + ${(-offset).toFixed(1)}px)`);
      }
    }
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- LINE STAGGER on display headlines ---------- */
document.querySelectorAll('.display--lines').forEach(h => {
  const spans = h.querySelectorAll('span');
  spans.forEach((s, i) => s.style.setProperty('--line-delay', `${i * 110}ms`));
});

/* ---------- REVEAL stagger inside each scene ---------- */
document.querySelectorAll('.scene').forEach(section => {
  const items = section.querySelectorAll('.reveal');
  items.forEach((el, i) => el.style.setProperty('--delay', `${i * 80}ms`));
});

/* ---------- IntersectionObserver: reveal + counters ---------- */
function animateCounter(el) {
  if (el.dataset.done === '1') return;
  el.dataset.done = '1';
  const target = parseFloat(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();
  const isInt = Number.isInteger(target);

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = target * eased;
    el.textContent = (isInt ? Math.round(value) : value.toFixed(1)) + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = (isInt ? target : target.toFixed(1)) + suffix;
  }
  requestAnimationFrame(tick);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');

    if (entry.target.classList.contains('stat__num')) {
      animateCounter(entry.target);
    }
    const num = entry.target.querySelector?.('.stat__num');
    if (num) animateCounter(num);

    io.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.stat__num').forEach(el => io.observe(el));
