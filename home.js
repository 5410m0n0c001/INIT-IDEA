// ============================================================
//  INIT IDEA — home.js (Ultra-Fluid 60fps Edition)
//  Zero per-frame layout reflows, on-demand rAF, GPU-composited
//  transitions, and instant next-cover image preloading.
// ============================================================

'use strict';

// ── DEVICE & PERFORMANCE DETECTION ───────────────────────────
const Device = {
  isMobile: /Android|iPhone|iPad|iPod|webOS|BlackBerry/i.test(navigator.userAgent)
    || window.innerWidth < 768,
  hasHover: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  isLowEnd: (() => {
    const mem   = navigator.deviceMemory;
    const cores = navigator.hardwareConcurrency;
    const conn  = navigator.connection?.effectiveType;
    return (mem && mem < 2) || (cores && cores < 2) || conn === '2g' || conn === 'slow-2g';
  })(),
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};

if (Device.isLowEnd || Device.prefersReducedMotion) {
  document.documentElement.classList.add('lite-mode');
}

// ── ALL 13 INTERACTIVE COVER SCENES (Web-Optimized Covers) ───
const SCENES = [
  {
    id: 'diseno-web',
    category: 'web',
    icon: 'fas fa-pen-ruler',
    watermark: 'DESIGN',
    tagEs: 'UI / UX · MOTION WEB',
    tagEn: 'UI / UX · MOTION WEB',
    shortEs: 'Diseño Web',
    shortEn: 'Web Design',
    titleEs: 'Diseño Web de Alto Impacto',
    titleEn: 'High-Impact Web Design',
    descEs: 'Sitios estéticos, vibrantes y funcionales centrados en experiencia de usuario, velocidad móvil y movimiento cinematográfico.',
    descEn: 'Aesthetic, vibrant, functional websites focused on UX, mobile speed, and cinematic motion.',
    ctaEs: 'Explorar diseño web',
    ctaEn: 'Explore web design',
    href: 'manual-comercial.html#que-hacemos',
    chipsEs: ['UX/UI Premium', '100% Móvil', 'Motion 60fps'],
    chipsEn: ['Premium UX/UI', '100% Mobile', '60fps Motion'],
    badgeTop: { titleEs: 'Diseño a Medida', titleEn: 'Custom Design', subEs: 'Identidad & UI', subEn: 'Brand & UI' },
    badgeBot: { titleEs: 'Mobile First', titleEn: 'Mobile First', subEs: 'Carga instantánea', subEn: 'Instant load' },
    bgImage: 'assets/cover-diseno-web.jpg',
    cardImage: 'assets/cover-diseno-web.jpg',
    palette: { a: '#b44fff', b: '#34e0ff', c: '#ff5fa8', aRgb: '180, 79, 255', bRgb: '52, 224, 255', cRgb: '255, 95, 168' },
    bentoSize: 'is-featured',
  },
  {
    id: 'desarrollo-web',
    category: 'web',
    icon: 'fas fa-code',
    watermark: 'CODE',
    tagEs: 'INGENIERÍA · SISTEMAS',
    tagEn: 'ENGINEERING · SYSTEMS',
    shortEs: 'Desarrollo Web',
    shortEn: 'Web Dev',
    titleEs: 'Desarrollo Web & Plataformas',
    titleEn: 'Web Development & Platforms',
    descEs: 'Programación avanzada, integraciones con APIs, automatizaciones y arquitecturas web robustas construidas a la medida.',
    descEn: 'Advanced programming, API integrations, automations, and robust custom-built web architectures.',
    ctaEs: 'Ver herramientas',
    ctaEn: 'View tools',
    href: 'manual-comercial.html#herramientas',
    chipsEs: ['Arquitectura Limpia', 'APIs & Webhooks', 'Alto Rendimiento'],
    chipsEn: ['Clean Architecture', 'APIs & Webhooks', 'High Performance'],
    badgeTop: { titleEs: 'Full-Stack Lab', titleEn: 'Full-Stack Lab', subEs: 'Código a medida', subEn: 'Custom code' },
    badgeBot: { titleEs: 'PWA Ready', titleEn: 'PWA Ready', subEs: 'Escalable & Seguro', subEn: 'Scalable & Secure' },
    bgImage: 'assets/cover-desarrollo-web.jpg',
    cardImage: 'assets/cover-desarrollo-web.jpg',
    palette: { a: '#00d2ff', b: '#38bdf8', c: '#6366f1', aRgb: '0, 210, 255', bRgb: '56, 189, 248', cRgb: '99, 102, 241' },
    bentoSize: '',
  },
  {
    id: 'invitaciones',
    category: 'events',
    icon: 'fas fa-envelope-open-text',
    watermark: 'EVENTS',
    tagEs: 'BODAS · XV AÑOS · 3D',
    tagEn: 'WEDDINGS · XV · 3D',
    shortEs: 'Invitaciones',
    shortEn: 'Invitations',
    titleEs: 'Invitaciones Digitales Interactivas',
    titleEn: 'Interactive Digital Invitations',
    descEs: 'Experiencias web memorables para bodas, XV años y fiestas infantiles con música, pases QR, RSVP, álbum vivo y efectos 3D.',
    descEn: 'Memorable web experiences for weddings, sweet 15, and celebrations with music, QR passes, RSVP, live album, and 3D.',
    ctaEs: 'Ver diseños y demos',
    ctaEn: 'View designs & demos',
    href: 'invitaciones.html',
    chipsEs: ['Pases QR & RSVP', 'Música & 3D', 'Álbum en Vivo'],
    chipsEn: ['QR Passes & RSVP', 'Music & 3D', 'Live Album'],
    badgeTop: { titleEs: 'Demos Reales 3D', titleEn: 'Real 3D Demos', subEs: 'Bodas & XV Años', subEn: 'Weddings & XV' },
    badgeBot: { titleEs: 'Experiencia VIP', titleEn: 'VIP Experience', subEs: 'Comparte por WhatsApp', subEn: 'Share on WhatsApp' },
    bgImage: 'assets/cover-invitaciones-bg.jpg',
    cardImage: 'assets/cover-invitaciones.jpg',
    cardPos: 'center 26%',
    palette: { a: '#ff5fa8', b: '#f0c869', c: '#c084fc', aRgb: '255, 95, 168', bRgb: '240, 200, 105', cRgb: '192, 132, 252' },
    bentoSize: 'is-wide',
  },
  {
    id: 'tarjetas-digitales',
    category: 'events',
    icon: 'fas fa-id-badge',
    watermark: 'CARDS',
    tagEs: 'NFC · NETWORKING PRO',
    tagEn: 'NFC · PRO NETWORKING',
    shortEs: 'Tarjetas Pro',
    shortEn: 'Smart Cards',
    titleEs: 'Tarjetas de Presentación Digitales',
    titleEn: 'Digital Business Cards',
    descEs: 'Tarjetas inteligentes interactivas con guardado directo en agenda, enlaces sociales y presencia ejecutiva en un toque.',
    descEn: 'Interactive smart cards with one-tap contact saving, social links, and executive presence.',
    ctaEs: 'Ver precios y demos',
    ctaEn: 'View pricing & demos',
    href: 'modelos-tarjetas.html',
    chipsEs: ['Contacto 1-Tap', 'QR & NFC', 'Diseño Ejecutivo'],
    chipsEn: ['1-Tap Contact', 'QR & NFC', 'Executive Look'],
    badgeTop: { titleEs: 'Identidad Pro', titleEn: 'Pro Identity', subEs: 'Siempre actualizada', subEn: 'Always up to date' },
    badgeBot: { titleEs: 'Zero Papel', titleEn: 'Paperless', subEs: 'Eco & Instantánea', subEn: 'Eco & Instant' },
    bgImage: 'assets/cover-tarjetas-digitales.jpg',
    cardImage: 'assets/cover-tarjetas-digitales.jpg',
    palette: { a: '#f5b942', b: '#ff8c42', c: '#b44fff', aRgb: '245, 185, 66', bRgb: '255, 140, 66', cRgb: '180, 79, 255' },
    bentoSize: 'is-wide',
  },
  {
    id: 'marketing',
    category: 'marketing',
    icon: 'fas fa-bullhorn',
    watermark: 'GROWTH',
    tagEs: 'SEO · SEM · POSICIONAMIENTO',
    tagEn: 'SEO · SEM · GROWTH',
    shortEs: 'Marketing',
    shortEn: 'Marketing',
    titleEs: 'Marketing Digital & Crecimiento',
    titleEn: 'Digital Marketing & Growth',
    descEs: 'Estrategias enfocadas en conversión: SEO, pauta inteligente, posicionamiento de marca y embudos digitales medibles.',
    descEn: 'Conversion-focused strategies: SEO, smart ad campaigns, brand positioning, and measurable digital funnels.',
    ctaEs: 'Ver planes',
    ctaEn: 'View plans',
    href: 'manual-comercial.html#paquetes',
    chipsEs: ['SEO & SEM', 'Embudos de Venta', 'Métricas Reales'],
    chipsEn: ['SEO & SEM', 'Sales Funnels', 'Real Metrics'],
    badgeTop: { titleEs: 'Escala tu Marca', titleEn: 'Scale Your Brand', subEs: 'Campañas activas', subEn: 'Active campaigns' },
    badgeBot: { titleEs: 'ROI Enfocado', titleEn: 'ROI Focused', subEs: 'Atracción de leads', subEn: 'Lead generation' },
    bgImage: 'assets/portada-marketing-digital.jpg',
    cardImage: 'assets/portada-marketing-digital.jpg',
    palette: { a: '#ff2e93', b: '#ff8800', c: '#ffd166', aRgb: '255, 46, 147', bRgb: '255, 136, 0', cRgb: '255, 209, 102' },
    bentoSize: '',
  },
  {
    id: 'consultoria',
    category: 'web',
    icon: 'fas fa-lightbulb',
    watermark: 'AI LAB',
    tagEs: 'IA APLICADA · AUTOMATIZACIÓN',
    tagEn: 'APPLIED AI · AUTOMATION',
    shortEs: 'Consultoría IA',
    shortEn: 'AI Consulting',
    titleEs: 'Consultoría Tecnológica & IA',
    titleEn: 'Tech & AI Consulting',
    descEs: 'Asesoría profesional para integrar inteligencia artificial, agentes conversacionales y automatización en tus procesos.',
    descEn: 'Professional advisory to integrate artificial intelligence, conversational agents, and process automation.',
    ctaEs: 'Iniciar diagnóstico',
    ctaEn: 'Start diagnostic',
    href: 'manual-comercial.html#diagnostico',
    chipsEs: ['Agentes IA', 'Flujos Automáticos', 'Diagnóstico 1:1'],
    chipsEn: ['AI Agents', 'Auto Workflows', '1:1 Diagnostic'],
    badgeTop: { titleEs: 'Innovación IA', titleEn: 'AI Innovation', subEs: 'Soluciones reales', subEn: 'Real solutions' },
    badgeBot: { titleEs: 'Ahorro Operativo', titleEn: 'Time Savings', subEs: 'Procesos inteligentes', subEn: 'Smart workflows' },
    bgImage: 'assets/cover-consultoria-ia.jpg',
    cardImage: 'assets/cover-consultoria-ia.jpg',
    palette: { a: '#00f5a0', b: '#00d9f5', c: '#3b82f6', aRgb: '0, 245, 160', bRgb: '0, 217, 245', cRgb: '59, 130, 246' },
    bentoSize: '',
  },
  {
    id: 'menus-digitales',
    category: 'marketing',
    icon: 'fas fa-qrcode',
    watermark: 'MENUS',
    tagEs: 'GASTRO TECH · QR DINÁMICO',
    tagEn: 'GASTRO TECH · DYNAMIC QR',
    shortEs: 'Menús QR',
    shortEn: 'QR Menus',
    titleEs: 'Menús Digitales Interactivos',
    titleEn: 'Interactive Digital Menus',
    descEs: 'Menús con código QR ultrarrápidos y visualmente irresistibles para restaurantes, cafeterías y bares.',
    descEn: 'Ultra-fast, visually irresistible QR code menus for restaurants, cafes, and bars.',
    ctaEs: 'Ver cotizador',
    ctaEn: 'View calculator',
    href: 'manual-comercial.html#paquetes',
    chipsEs: ['Código QR', 'Edición Rápida', 'Fotos HD'],
    chipsEn: ['QR Code', 'Fast Updates', 'HD Photos'],
    badgeTop: { titleEs: 'Carta Digital', titleEn: 'Digital Menu', subEs: 'Sin apps extra', subEn: 'No app needed' },
    badgeBot: { titleEs: 'Pedidos Ágiles', titleEn: 'Fast Orders', subEs: 'Ideal en mesa', subEn: 'Table-ready' },
    bgImage: 'assets/cover-menus-qr.jpg',
    cardImage: 'assets/cover-menus-qr.jpg',
    palette: { a: '#ff5e62', b: '#ff9966', c: '#a3e635', aRgb: '255, 94, 98', bRgb: '255, 153, 102', cRgb: '163, 230, 53' },
    bentoSize: '',
  },
  {
    id: 'tiendas-online',
    category: 'marketing',
    icon: 'fas fa-cart-shopping',
    watermark: 'STORE',
    tagEs: 'E-COMMERCE · VENTAS 24/7',
    tagEn: 'E-COMMERCE · 24/7 SALES',
    shortEs: 'Tiendas Online',
    shortEn: 'Online Stores',
    titleEs: 'Tiendas Online & E-Commerce',
    titleEn: 'Online Stores & E-Commerce',
    descEs: 'Comercios electrónicos completos con catálogo ágil, pasarelas de pago seguras y gestión integral de inventario.',
    descEn: 'Complete e-commerce platforms with agile catalogs, secure payment gateways, and inventory control.',
    ctaEs: 'Cotizar tienda',
    ctaEn: 'Quote store',
    href: 'manual-comercial.html#paquetes',
    chipsEs: ['Pagos Seguros', 'Catálogo Dinámico', 'Ventas 24/7'],
    chipsEn: ['Secure Payments', 'Dynamic Catalog', '24/7 Sales'],
    badgeTop: { titleEs: 'Checkout Veloz', titleEn: 'Fast Checkout', subEs: 'Conversión móvil', subEn: 'Mobile checkout' },
    badgeBot: { titleEs: 'Tu Negocio Abierto', titleEn: 'Always Open', subEs: 'Todo el año', subEn: 'Year-round' },
    bgImage: 'assets/cover-tiendas-online.jpg',
    cardImage: 'assets/cover-tiendas-online.jpg',
    palette: { a: '#8b5cf6', b: '#2dd4bf', c: '#38bdf8', aRgb: '139, 92, 246', bRgb: '45, 212, 191', cRgb: '56, 189, 248' },
    bentoSize: '',
  },
  {
    id: 'redes-ads',
    category: 'marketing',
    icon: 'fas fa-hashtag',
    watermark: 'SOCIAL',
    tagEs: 'META · GOOGLE · TIKTOK ADS',
    tagEn: 'META · GOOGLE · TIKTOK ADS',
    shortEs: 'Redes & Ads',
    shortEn: 'Social & Ads',
    titleEs: 'Manejo de Redes & Pauta Digital',
    titleEn: 'Social Media & Paid Ads',
    descEs: 'Estrategia creativa de contenidos, pauta publicitaria segmentada en Meta, Google y TikTok, más cotizador interactivo.',
    descEn: 'Creative content strategy, targeted ads across Meta, Google, and TikTok, plus interactive pricing calculator.',
    ctaEs: 'Ver manual comercial',
    ctaEn: 'View commercial manual',
    href: 'manual-comercial.html',
    chipsEs: ['Meta & TikTok', 'Contenido Viral', 'Cotizador Vivo'],
    chipsEn: ['Meta & TikTok', 'Viral Content', 'Live Calculator'],
    badgeTop: { titleEs: 'Estrategia Social', titleEn: 'Social Strategy', subEs: 'Reels & Campañas', subEn: 'Reels & Ads' },
    badgeBot: { titleEs: 'Manual Interactivo', titleEn: 'Interactive Guide', subEs: 'Cotiza en segundos', subEn: 'Quote in seconds' },
    bgImage: 'assets/cover-redes-ads.jpg',
    cardImage: 'assets/cover-redes-ads.jpg',
    palette: { a: '#ff2a5f', b: '#f472b6', c: '#9333ea', aRgb: '255, 42, 95', bRgb: '244, 114, 182', cRgb: '147, 51, 234' },
    bentoSize: '',
  },
  {
    id: 'felicitacion',
    category: 'events',
    icon: 'fas fa-gift',
    watermark: 'GIFTS',
    tagEs: 'DETALLES INTERACTIVOS',
    tagEn: 'INTERACTIVE GREETINGS',
    shortEs: 'Felicitaciones',
    shortEn: 'Greeting Cards',
    titleEs: 'Tarjetas de Felicitación Digitales',
    titleEn: 'Interactive Greeting Cards',
    descEs: 'Mensajes interactivos, emotivos y animados para sorprender a tus seres queridos en cualquier ocasión especial.',
    descEn: 'Unique interactive animated messages to surprise your loved ones on any special occasion.',
    ctaEs: 'Ver modelos',
    ctaEn: 'View models',
    href: 'tarjetas-felicitacion.html',
    chipsEs: ['Animaciones', 'Música Especial', 'Envío Inmediato'],
    chipsEn: ['Animations', 'Custom Music', 'Instant Send'],
    badgeTop: { titleEs: 'Regalo Digital', titleEn: 'Digital Gift', subEs: '100% personalizado', subEn: '100% custom' },
    badgeBot: { titleEs: 'Emoción Real', titleEn: 'Real Emotion', subEs: 'Un enlace inolvidable', subEn: 'Unforgettable link' },
    bgImage: 'assets/cover-felicitaciones.jpg',
    cardImage: 'assets/cover-felicitaciones.jpg',
    cardPos: 'center 35%',
    palette: { a: '#fb7185', b: '#fbbf24', c: '#c084fc', aRgb: '251, 113, 133', bRgb: '251, 191, 36', cRgb: '192, 132, 252' },
    bentoSize: '',
  },
  {
    id: 'vendedor-digital',
    category: 'marketing',
    icon: 'fas fa-rocket',
    watermark: 'LAUNCH',
    tagEs: 'KIT DE INICIO · VENTAS',
    tagEn: 'STARTER KIT · SALES',
    shortEs: 'Vendedor Pro',
    shortEn: 'Seller Kit',
    titleEs: 'Vendedor Digital: Kit de Inicio',
    titleEn: 'Digital Seller: Starter Kit',
    descEs: 'Impulsa tus ventas desde el día uno con un ecosistema de herramientas digitales listas para despegar tu negocio.',
    descEn: 'Boost your sales from day one with a ready-to-launch suite of professional digital tools.',
    ctaEs: 'Abrir kit de inicio',
    ctaEn: 'Open starter kit',
    href: 'https://5410m0n0c001.github.io/vendedor-digital/',
    target: '_blank',
    chipsEs: ['Listo para Vender', 'Herramientas Pro', 'Despegue Rápido'],
    chipsEn: ['Ready to Sell', 'Pro Tools', 'Fast Launch'],
    badgeTop: { titleEs: 'Kit Completo', titleEn: 'Complete Kit', subEs: 'Para emprendedores', subEn: 'For entrepreneurs' },
    badgeBot: { titleEs: 'Acceso Directo', titleEn: 'Direct Access', subEs: 'Sitio interactivo', subEn: 'Interactive site' },
    bgImage: 'assets/cover-vendedor-digital.jpg',
    cardImage: 'assets/cover-vendedor-digital.jpg',
    palette: { a: '#4ade80', b: '#22d3ee', c: '#3b82f6', aRgb: '74, 222, 128', bRgb: '34, 211, 238', cRgb: '59, 130, 246' },
    bentoSize: '',
  },
  {
    id: 'proyectos',
    category: 'portfolio',
    icon: 'fas fa-diagram-project',
    watermark: 'WORK',
    tagEs: 'PORTAFOLIO · CASOS REALES',
    tagEn: 'PORTFOLIO · REAL WORK',
    shortEs: 'Proyectos',
    shortEn: 'Projects',
    titleEs: 'Últimos Proyectos Realizados',
    titleEn: 'Latest Completed Projects',
    descEs: 'Explora nuestros desarrollos más recientes: sitios web, plataformas interactivas y soluciones creadas para clientes reales.',
    descEn: 'Explore our latest launches: websites, interactive platforms, and solutions crafted for real clients.',
    ctaEs: 'Ver portafolio',
    ctaEn: 'View portfolio',
    href: 'proyectos.html',
    chipsEs: ['Clientes Reales', 'Web & Multimedia', 'Demos en Vivo'],
    chipsEn: ['Real Clients', 'Web & Media', 'Live Demos'],
    badgeTop: { titleEs: 'Casos de Éxito', titleEn: 'Success Cases', subEs: 'Galería interactiva', subEn: 'Interactive gallery' },
    badgeBot: { titleEs: 'Hecho en INIT', titleEn: 'Made at INIT', subEs: 'Calidad verificada', subEn: 'Verified quality' },
    bgImage: 'assets/cover-proyectos.jpg',
    cardImage: 'assets/cover-proyectos.jpg',
    palette: { a: '#38bdf8', b: '#a855f7', c: '#ec4899', aRgb: '56, 189, 248', bRgb: '168, 85, 247', cRgb: '236, 72, 153' },
    bentoSize: 'is-wide',
  },
  {
    id: 'resenas',
    category: 'portfolio',
    icon: 'fas fa-star',
    watermark: 'REVIEWS',
    tagEs: '5.0 ★ · TESTIMONIOS',
    tagEn: '5.0 ★ · TESTIMONIALS',
    shortEs: 'Reseñas',
    shortEn: 'Reviews',
    titleEs: 'Lo Que Dicen Nuestros Clientes',
    titleEn: 'What Our Clients Say',
    descEs: 'Opiniones y experiencias reales de marcas, profesionistas y familias que ya confiaron sus proyectos a INIT IDEA.',
    descEn: 'Real feedback and stories from brands, professionals, and families who trusted INIT IDEA.',
    ctaEs: 'Leer reseñas',
    ctaEn: 'Read reviews',
    href: 'resenas.html',
    chipsEs: ['Calificación 5.0', 'Clientes Felices', 'Trato Directo'],
    chipsEn: ['5.0 Rated', 'Happy Clients', 'Direct Support'],
    badgeTop: { titleEs: 'Confianza Real', titleEn: 'Real Trust', subEs: 'Testimonios verificados', subEn: 'Verified reviews' },
    badgeBot: { titleEs: '★★★★★', titleEn: '★★★★★', subEs: 'Satisfacción total', subEn: 'Top satisfaction' },
    bgImage: 'assets/cover-resenas.jpg',
    cardImage: 'assets/cover-resenas.jpg',
    palette: { a: '#facc15', b: '#fb7185', c: '#f59e0b', aRgb: '250, 204, 21', bRgb: '251, 113, 133', cRgb: '245, 158, 11' },
    bentoSize: 'is-wide',
  },
];

// ── GLOBAL STATE ─────────────────────────────────────────────
const state = {
  index: 0,
  category: 'all',
  lang: localStorage.getItem('init-idea-lang') === 'en' ? 'en' : 'es',
  autoPlay: !Device.prefersReducedMotion && !Device.isLowEnd,
  activeBgSlot: 0,
  targetRgb: [180, 79, 255],
  targetRgb2: [52, 224, 255],
};

const preloaded = new Set();
function preloadScene(idx) {
  const s = SCENES[((idx % SCENES.length) + SCENES.length) % SCENES.length];
  if (!s) return;
  [s.cardImage, s.bgImage].forEach(src => {
    if (src && !preloaded.has(src)) {
      preloaded.add(src);
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
    }
  });
}

// ── LIGHTWEIGHT TEXT SCRAMBLE ────────────────────────────────
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
function scrambleText(el, finalText, duration = 260) {
  if (!el) return;
  if (Device.prefersReducedMotion || Device.isLowEnd) {
    el.textContent = finalText;
    return;
  }
  const start = performance.now();
  const len = finalText.length;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const revealed = Math.floor(progress * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      out += (finalText[i] === ' ' || i < revealed)
        ? finalText[i]
        : SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0];
    }
    el.textContent = out;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = finalText;
  }
  requestAnimationFrame(tick);
}

// ── RIPPLE MICROINTERACTION ──────────────────────────────────
function attachRipple(el) {
  el.addEventListener('pointerdown', e => {
    if (Device.prefersReducedMotion || Device.isLowEnd) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.7;
    const ink = document.createElement('span');
    ink.className = 'ripple-ink';
    ink.style.width = `${size}px`;
    ink.style.height = `${size}px`;
    ink.style.left = `${e.clientX - rect.left - size / 2}px`;
    ink.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(ink);
    setTimeout(() => ink.remove(), 580);
  });
}

// ── ON-DEMAND CUSTOM CURSOR (Zero idle CPU!) ─────────────────
function initCustomCursor() {
  if (!Device.hasHover || Device.prefersReducedMotion || Device.isLowEnd) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  let ready = false;
  let rafId = 0;

  function step() {
    rx += (mx - rx) * 0.22;
    ry += (my - ry) * 0.22;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    if (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = 0;
    }
  }

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    if (!ready) {
      ready = true;
      rx = mx;
      ry = my;
      document.body.classList.add('cursor-ready');
    }
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    if (!rafId) rafId = requestAnimationFrame(step);
  }, { passive: true });

  document.addEventListener('mouseover', e => {
    const interactive = e.target.closest('a, button, .dock-item, .bento-card, .holo-card');
    document.body.classList.toggle('cursor-hover', Boolean(interactive));
  }, { passive: true });
}

// ── ULTRA-LEAN PARTICLE CANVAS (dpr=1, squared dist, capped fps) ─
function initParticleCanvas() {
  const canvas = document.getElementById('motionCanvas');
  const stage = document.getElementById('home');
  if (!canvas || !stage || Device.isLowEnd || Device.prefersReducedMotion) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let visible = true;
  const count = Device.isMobile ? 16 : 34;
  const linkDist = Device.isMobile ? 95 : 130;
  const linkDistSq = linkDist * linkDist;
  const minFrameMs = Device.isMobile ? 33 : 20; // ~30fps mobile / ~50fps desktop
  let lastDraw = 0;

  const curRgb = [...state.targetRgb];
  const curRgb2 = [...state.targetRgb2];

  const particles = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: 1.4 + Math.random() * 1.8,
    alt: Math.random() > 0.5,
  }));

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = width;
    canvas.height = height;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.x <= 1 && p.y <= 1) {
        p.x *= width;
        p.y *= height;
      }
    }
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.02 }).observe(stage);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || document.hidden || (now - lastDraw) < minFrameMs) return;
    lastDraw = now;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < 3; i++) {
      curRgb[i] += (state.targetRgb[i] - curRgb[i]) * 0.06;
      curRgb2[i] += (state.targetRgb2[i] - curRgb2[i]) * 0.06;
    }
    const c1 = `rgba(${curRgb[0] | 0},${curRgb[1] | 0},${curRgb[2] | 0},0.65)`;
    const c2 = `rgba(${curRgb2[0] | 0},${curRgb2[1] | 0},${curRgb2[2] | 0},0.65)`;
    const linePrefix = `rgba(${curRgb2[0] | 0},${curRgb2[1] | 0},${curRgb2[2] | 0},`;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      else if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      else if (p.y > height) p.y = 0;

      ctx.fillStyle = p.alt ? c2 : c1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fill();

      for (let j = i + 1; j < count; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < linkDistSq) {
          const alpha = (1 - dSq / linkDistSq) * 0.22;
          ctx.strokeStyle = `${linePrefix}${alpha.toFixed(2)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
  }
  requestAnimationFrame(frame);
}

// ── DESKTOP 3D TILT (rAF-Throttled) & MOBILE TOUCH SWIPE ─────
function initStageInteractions() {
  const stage = document.getElementById('home');
  const shell = document.getElementById('holoCardShell');
  const watermark = document.getElementById('stageWatermark');
  if (!stage || !shell) return;

  if (Device.hasHover && !Device.prefersReducedMotion) {
    let pending = false;
    let lastE = null;
    stage.addEventListener('mousemove', e => {
      lastE = e;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        if (!lastE) return;
        const r = stage.getBoundingClientRect();
        const px = (lastE.clientX - r.left) / r.width;
        const py = (lastE.clientY - r.top) / r.height;
        const rotY = (px - 0.5) * 14;
        const rotX = (0.5 - py) * 10;
        shell.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
        if (watermark) {
          const wx = (px - 0.5) * -22;
          const wy = (py - 0.5) * -14;
          watermark.style.transform = `translate3d(calc(-50% + ${wx.toFixed(0)}px), calc(-56% + ${wy.toFixed(0)}px), 0)`;
        }
      });
    }, { passive: true });

    stage.addEventListener('mouseleave', () => {
      shell.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (watermark) watermark.style.transform = 'translate3d(-50%, -56%, 0)';
      stage.classList.remove('is-paused');
    });
    stage.addEventListener('mouseenter', () => {
      stage.classList.add('is-paused');
    });
  }

  // Horizontal Touch Swipe on Hero Stage (never blocks vertical scroll)
  let startX = 0;
  let startY = 0;
  let tracking = false;

  stage.addEventListener('touchstart', e => {
    if (e.target.closest('.cover-dock') || e.target.closest('.dock-mobile-cats')) return;
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  stage.addEventListener('touchend', e => {
    if (!tracking || !e.changedTouches.length) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      stepScene(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

// ── BUILD DOCK & BENTO GRID ──────────────────────────────────
function buildDock() {
  const dock = document.getElementById('coverDock');
  if (!dock) return;
  const frag = document.createDocumentFragment();

  SCENES.forEach((scene, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-item';
    btn.dataset.index = String(i);
    btn.dataset.category = scene.category;
    btn.setAttribute('aria-label', scene.titleEs);
    btn.innerHTML = `
      <span class="dock-icon"><i class="${scene.icon}" aria-hidden="true"></i></span>
      <span class="dock-text">
        <span class="dock-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="dock-label">
          <span class="lang-es">${scene.shortEs}</span>
          <span class="lang-en">${scene.shortEn}</span>
        </span>
      </span>
      <span class="dock-progress" aria-hidden="true"><span class="dock-progress-fill"></span></span>
    `;
    btn.addEventListener('click', () => setScene(i, { fromUser: true }));
    attachRipple(btn);

    // Pure GPU animationend advances to next slide (zero JS timer loop!)
    const fill = btn.querySelector('.dock-progress-fill');
    fill.addEventListener('animationend', () => {
      if (state.autoPlay && Number(btn.dataset.index) === state.index) {
        stepScene(1);
      }
    });

    frag.appendChild(btn);
  });

  dock.innerHTML = '';
  dock.appendChild(frag);
}

function buildBentoGrid() {
  const grid = document.getElementById('bentoGrid');
  if (!grid) return;
  const frag = document.createDocumentFragment();

  SCENES.forEach((scene, i) => {
    const card = document.createElement('article');
    card.className = `bento-card reveal-up ${scene.bentoSize || ''}`;
    card.dataset.category = scene.category;
    card.style.setProperty('--card-a', scene.palette.a);
    card.style.setProperty('--card-b', scene.palette.b);
    card.style.setProperty('--card-rgb', scene.palette.aRgb);

    const targetAttr = scene.target === '_blank' ? ' target="_blank" rel="noopener noreferrer"' : '';
    const posStyle = scene.cardPos ? ` style="object-position:${scene.cardPos}"` : '';

    card.innerHTML = `
      <img class="bento-bg-img" src="${scene.cardImage}" alt="" loading="lazy" decoding="async"${posStyle} />
      <div class="bento-top">
        <span class="bento-icon"><i class="${scene.icon}" aria-hidden="true"></i></span>
        <button type="button" class="bento-preview-btn" data-preview="${i}">
          <i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i>
          <span class="lang-es">Ver portada</span>
          <span class="lang-en">Preview cover</span>
        </button>
      </div>
      <div class="bento-body">
        <h3>
          <span class="lang-es">${scene.titleEs}</span>
          <span class="lang-en">${scene.titleEn}</span>
        </h3>
        <p>
          <span class="lang-es">${scene.descEs}</span>
          <span class="lang-en">${scene.descEn}</span>
        </p>
      </div>
      <a class="bento-link" href="${scene.href}"${targetAttr}>
        <span class="lang-es">${scene.ctaEs}</span>
        <span class="lang-en">${scene.ctaEn}</span>
        <i class="fas fa-arrow-right" aria-hidden="true"></i>
      </a>
    `;

    card.querySelector('.bento-preview-btn').addEventListener('click', () => {
      if (state.category !== 'all' && state.category !== scene.category) {
        applyCategoryFilter('all', false);
      }
      setScene(i, { fromUser: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    frag.appendChild(card);
  });

  grid.innerHTML = '';
  grid.appendChild(frag);
}

// ── CORE SCENE MORPHING ENGINE ───────────────────────────────
function setScene(index, { fromUser = false, immediate = false } = {}) {
  const total = SCENES.length;
  const safeIndex = ((index % total) + total) % total;
  state.index = safeIndex;

  const scene = SCENES[safeIndex];
  const isEn = state.lang === 'en';
  const root = document.documentElement;
  const stage = document.getElementById('home');

  // Preload next & previous cover images asynchronously for instant switches
  preloadScene(safeIndex + 1);
  preloadScene(safeIndex - 1);

  // 1. Update Theme Palette
  root.style.setProperty('--scene-a', scene.palette.a);
  root.style.setProperty('--scene-b', scene.palette.b);
  root.style.setProperty('--scene-c', scene.palette.c);
  root.style.setProperty('--scene-a-rgb', scene.palette.aRgb);
  root.style.setProperty('--scene-b-rgb', scene.palette.bRgb);
  root.style.setProperty('--scene-c-rgb', scene.palette.cRgb);

  state.targetRgb = scene.palette.aRgb.split(',').map(Number);
  state.targetRgb2 = scene.palette.bRgb.split(',').map(Number);

  // 2. Watermark Switch Pulse
  if (!immediate && stage) {
    stage.classList.add('is-switching');
    setTimeout(() => stage.classList.remove('is-switching'), 300);
  }

  // 3. Smooth GPU Crossfade Background Layers
  const bgA = document.getElementById('stageBgA');
  const bgB = document.getElementById('stageBgB');
  if (bgA && bgB) {
    const incoming = state.activeBgSlot === 0 ? bgB : bgA;
    const outgoing = state.activeBgSlot === 0 ? bgA : bgB;
    state.activeBgSlot = state.activeBgSlot === 0 ? 1 : 0;

    incoming.style.backgroundImage = `url('${scene.bgImage}')`;
    incoming.style.zIndex = '2';
    outgoing.style.zIndex = '1';
    incoming.classList.add('is-active');
    outgoing.classList.remove('is-active');
  }

  // 4. Watermark, Counter & Scramble Tag
  const watermark = document.getElementById('stageWatermark');
  const counterEl = document.getElementById('stageCounter');
  const tagEl = document.getElementById('stageTag');
  if (watermark) watermark.textContent = scene.watermark;
  if (counterEl) {
    counterEl.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
  if (tagEl) {
    const tagStr = isEn ? scene.tagEn : scene.tagEs;
    if (immediate) tagEl.textContent = tagStr;
    else scrambleText(tagEl, tagStr, 260);
  }

  // 5. Kinetic Text Update
  const titleEl = document.getElementById('stageTitle');
  const descEl = document.getElementById('stageDesc');
  const chipsEl = document.getElementById('stageChips');
  const ctaEl = document.getElementById('stagePrimaryCta');
  const ctaTextEl = document.getElementById('stagePrimaryCtaText');

  const updateCopy = () => {
    if (titleEl) titleEl.textContent = isEn ? scene.titleEn : scene.titleEs;
    if (descEl) descEl.textContent = isEn ? scene.descEn : scene.descEs;
    if (ctaTextEl) ctaTextEl.textContent = isEn ? scene.ctaEn : scene.ctaEs;
    if (ctaEl) {
      ctaEl.href = scene.href;
      if (scene.target === '_blank') {
        ctaEl.target = '_blank';
        ctaEl.rel = 'noopener noreferrer';
      } else {
        ctaEl.removeAttribute('target');
        ctaEl.removeAttribute('rel');
      }
    }
    if (chipsEl) {
      const chips = isEn ? scene.chipsEn : scene.chipsEs;
      chipsEl.innerHTML = chips.map((c, idx) => `
        <span class="stage-chip" style="animation-delay:${idx * 50}ms">
          <i class="fas fa-bolt" aria-hidden="true"></i> ${c}
        </span>
      `).join('');
    }
    if (titleEl) titleEl.classList.remove('is-text-out');
    if (descEl) descEl.classList.remove('is-text-out');
  };

  if (immediate || Device.prefersReducedMotion) {
    updateCopy();
  } else {
    if (titleEl) titleEl.classList.add('is-text-out');
    if (descEl) descEl.classList.add('is-text-out');
    setTimeout(updateCopy, 110);
  }

  // 6. Holographic 3D Stage Card + Floating Badges
  const holoCard = document.getElementById('holoCard');
  const holoMedia = document.getElementById('holoMedia');
  const holoMiniLabel = document.getElementById('holoMiniLabel');
  const holoMiniTitle = document.getElementById('holoMiniTitle');
  const badgeTopIcon = document.getElementById('badgeTopIcon');
  const badgeTopTitle = document.getElementById('badgeTopTitle');
  const badgeTopSub = document.getElementById('badgeTopSub');
  const badgeBotTitle = document.getElementById('badgeBotTitle');
  const badgeBotSub = document.getElementById('badgeBotSub');

  if (holoCard) {
    holoCard.href = scene.href;
    if (scene.target === '_blank') {
      holoCard.target = '_blank';
      holoCard.rel = 'noopener noreferrer';
    } else {
      holoCard.removeAttribute('target');
      holoCard.removeAttribute('rel');
    }
  }
  if (holoMedia) {
    holoMedia.src = scene.cardImage;
    holoMedia.style.objectPosition = scene.cardPos || 'center center';
    holoMedia.alt = isEn ? scene.titleEn : scene.titleEs;
    if (!immediate && !Device.prefersReducedMotion) {
      holoMedia.classList.remove('is-reveal');
      void holoMedia.offsetWidth;
      holoMedia.classList.add('is-reveal');
    }
  }
  if (holoMiniLabel) holoMiniLabel.textContent = isEn ? scene.tagEn : scene.tagEs;
  if (holoMiniTitle) holoMiniTitle.textContent = isEn ? scene.shortEn : scene.shortEs;
  if (badgeTopIcon) badgeTopIcon.className = scene.icon;
  if (badgeTopTitle) badgeTopTitle.textContent = isEn ? scene.badgeTop.titleEn : scene.badgeTop.titleEs;
  if (badgeTopSub) badgeTopSub.textContent = isEn ? scene.badgeTop.subEn : scene.badgeTop.subEs;
  if (badgeBotTitle) badgeBotTitle.textContent = isEn ? scene.badgeBot.titleEn : scene.badgeBot.titleEs;
  if (badgeBotSub) badgeBotSub.textContent = isEn ? scene.badgeBot.subEn : scene.badgeBot.subEs;

  // 7. Sync Dock Active State + Restart Pure-GPU Story Progress Bar
  const dock = document.getElementById('coverDock');
  if (dock) {
    const items = dock.querySelectorAll('.dock-item');
    items.forEach(item => {
      const active = Number(item.dataset.index) === safeIndex;
      item.classList.toggle('is-active', active);
      const fill = item.querySelector('.dock-progress-fill');
      if (fill) {
        fill.classList.remove('is-running');
        if (active && state.autoPlay) {
          void fill.offsetWidth;
          fill.classList.add('is-running');
        }
      }
      if (active) {
        const targetLeft = item.offsetLeft - (dock.clientWidth / 2) + (item.clientWidth / 2);
        dock.scrollTo({ left: Math.max(0, targetLeft), behavior: fromUser || !immediate ? 'smooth' : 'auto' });
      }
    });
  }
}

function getVisibleIndices() {
  const out = [];
  for (let i = 0; i < SCENES.length; i++) {
    if (state.category === 'all' || SCENES[i].category === state.category) out.push(i);
  }
  return out;
}

function stepScene(dir) {
  const list = getVisibleIndices();
  if (!list.length) return;
  const pos = list.indexOf(state.index);
  const nextPos = pos === -1 ? 0 : (pos + dir + list.length) % list.length;
  setScene(list[nextPos], { fromUser: true });
}

// ── CATEGORY FILTERING ───────────────────────────────────────
function applyCategoryFilter(cat, jumpToFirst = true) {
  state.category = cat;
  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.filterCat === cat);
  });
  document.querySelectorAll('.dock-item').forEach(item => {
    item.classList.toggle('is-filtered-out', cat !== 'all' && item.dataset.category !== cat);
  });
  const visible = getVisibleIndices();
  if (jumpToFirst && visible.length && !visible.includes(state.index)) {
    setScene(visible[0], { fromUser: true });
  }
}

// ── AUTOPLAY TOGGLE (Zero JS Loop!) ──────────────────────────
function initAutoPlayToggle() {
  const toggleBtn = document.getElementById('autoPlayToggle');
  const stage = document.getElementById('home');
  const syncUI = () => {
    if (!toggleBtn) return;
    const icon = toggleBtn.querySelector('i');
    if (icon) icon.className = state.autoPlay ? 'fas fa-pause' : 'fas fa-play';
    toggleBtn.setAttribute('aria-pressed', String(state.autoPlay));
    if (stage) stage.classList.toggle('is-paused', !state.autoPlay);
  };
  syncUI();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.autoPlay = !state.autoPlay;
      syncUI();
      if (state.autoPlay) {
        const activeFill = document.querySelector('.dock-item.is-active .dock-progress-fill');
        if (activeFill && !activeFill.classList.contains('is-running')) {
          activeFill.classList.add('is-running');
        }
      }
    });
  }
}

// ── LANGUAGE TOGGLE ──────────────────────────────────────────
function initLangToggle() {
  const body = document.body;
  const btn = document.getElementById('langToggle');
  if (state.lang === 'en') body.classList.replace('lang-es', 'lang-en');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isEs = body.classList.contains('lang-es');
    body.classList.replace(isEs ? 'lang-es' : 'lang-en', isEs ? 'lang-en' : 'lang-es');
    state.lang = isEs ? 'en' : 'es';
    localStorage.setItem('init-idea-lang', state.lang);
    setScene(state.index, { immediate: true });
  });
}

// ── rAF-THROTTLED SCROLL EFFECTS (GPU scaleX, zero reflow) ───
function initScrollEffects() {
  const bar = document.getElementById('scrollProgressBar');
  const nav = document.getElementById('studioNav');
  let ticking = false;

  const updateScroll = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (bar) bar.style.transform = `scaleX(${Math.min(y / max, 1).toFixed(3)})`;
    if (nav) nav.classList.toggle('is-scrolled', y > 30);
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => revObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Animated Counters
  const counters = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window && counters.length) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const decimals = Number(el.dataset.decimals || 0);
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / 850, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cObs.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach(c => cObs.observe(c));
  }
}

// ── INSTANT INTRO CURTAIN (240ms) ────────────────────────────
function initIntroCurtain() {
  const curtain = document.getElementById('introCurtain');
  if (!curtain) return;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    curtain.classList.add('is-done');
    setTimeout(() => {
      curtain.style.display = 'none';
      curtain.setAttribute('aria-hidden', 'true');
    }, 560);
  };
  setTimeout(close, 260);
  curtain.addEventListener('click', close, { once: true });
}

// ── SERVICE WORKER REGISTRATION ──────────────────────────────
function registerSW() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

// ── BOOTSTRAP ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initIntroCurtain();
  buildDock();
  buildBentoGrid();
  initLangToggle();

  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => applyCategoryFilter(btn.dataset.filterCat, true));
  });

  const prevBtn = document.getElementById('stagePrev');
  const nextBtn = document.getElementById('stageNext');
  if (prevBtn) prevBtn.addEventListener('click', () => stepScene(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepScene(1));

  window.addEventListener('keydown', e => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight') stepScene(1);
    if (e.key === 'ArrowLeft') stepScene(-1);
  });

  document.querySelectorAll('.btn-cyber, .btn-glass').forEach(attachRipple);

  setScene(0, { immediate: true });
  initAutoPlayToggle();
  initStageInteractions();
  initParticleCanvas();
  initCustomCursor();
  initScrollEffects();
  registerSW();
});
