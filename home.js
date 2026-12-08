// ============================================================
//  INIT IDEA — home.js
//  Dynamic Morphing Cover Studio & Web Motion Design Engine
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

// ── ALL 13 INTERACTIVE COVER SCENES ──────────────────────────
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
    useVideo: true,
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
    useVideo: false,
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
    useVideo: false,
    bgImage: 'assets/og-invitaciones.png',
    cardImage: 'assets/portadainvitaciones15.png',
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
    bgImage: 'assets/og-tarjetas.png',
    cardImage: 'assets/og-tarjetas.png',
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
    useVideo: false,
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
    useVideo: false,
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
    useVideo: false,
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
  autoDuration: 6800,
  autoElapsed: 0,
  isHoveringStage: false,
  activeBgSlot: 0,
  targetRgb: [180, 79, 255],
  targetRgb2: [52, 224, 255],
};

// ── TEXT SCRAMBLE ENGINE (Cat. 6 #83) ────────────────────────
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·★+';
function scrambleText(el, finalText, duration = 420) {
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
      if (finalText[i] === ' ') {
        out += ' ';
      } else if (i < revealed) {
        out += finalText[i];
      } else {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = finalText;
  }
  requestAnimationFrame(tick);
}

// ── RIPPLE MICROINTERACTION (Cat. 9 #131) ────────────────────
function attachRipple(el) {
  el.addEventListener('pointerdown', e => {
    if (Device.prefersReducedMotion) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.8;
    const ink = document.createElement('span');
    ink.className = 'ripple-ink';
    ink.style.width = `${size}px`;
    ink.style.height = `${size}px`;
    ink.style.left = `${e.clientX - rect.left - size / 2}px`;
    ink.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(ink);
    setTimeout(() => ink.remove(), 650);
  });
}

// ── MAGNETIC BUTTONS (Cat. 2 #25) ────────────────────────────
function initMagneticElements() {
  if (!Device.hasHover || Device.prefersReducedMotion) return;
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// ── CUSTOM ANIMATED CURSOR (Cat. 2 #20) ──────────────────────
function initCustomCursor() {
  if (!Device.hasHover || Device.prefersReducedMotion || Device.isLowEnd) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let ready = false;

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    if (!ready) {
      ready = true;
      document.body.classList.add('cursor-ready');
    }
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
  }, { passive: true });

  document.addEventListener('mouseover', e => {
    const interactive = e.target.closest('a, button, .dock-item, .bento-card, .holo-card');
    document.body.classList.toggle('cursor-hover', Boolean(interactive));
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

// ── INTERACTIVE PARTICLE + CONSTELLATION CANVAS (Cat. 8 #114/115) ─
function initParticleCanvas() {
  const canvas = document.getElementById('motionCanvas');
  const stage = document.getElementById('home');
  if (!canvas || !stage || Device.isLowEnd || Device.prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let visible = true;
  const count = Device.isMobile ? 26 : 58;
  const linkDist = Device.isMobile ? 96 : 138;
  const pointer = { x: -9999, y: -9999 };
  const curRgb = [...state.targetRgb];
  const curRgb2 = [...state.targetRgb2];

  const particles = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: 1.4 + Math.random() * 2.1,
    alt: Math.random() > 0.5,
  }));

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles.forEach(p => {
      if (p.x <= 1 && p.y <= 1) {
        p.x *= width;
        p.y *= height;
      }
    });
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  stage.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  }, { passive: true });
  stage.addEventListener('mouseleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.02 }).observe(stage);
  }

  function frame() {
    if (visible) {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate particle palette toward current scene
      for (let i = 0; i < 3; i++) {
        curRgb[i] += (state.targetRgb[i] - curRgb[i]) * 0.04;
        curRgb2[i] += (state.targetRgb2[i] - curRgb2[i]) * 0.04;
      }
      const c1 = `${Math.round(curRgb[0])}, ${Math.round(curRgb[1])}, ${Math.round(curRgb[2])}`;
      const c2 = `${Math.round(curRgb2[0])}, ${Math.round(curRgb2[1])}, ${Math.round(curRgb2[2])}`;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Gentle cursor attraction/repulsion
        const dxm = p.x - pointer.x;
        const dym = p.y - pointer.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 120 && dm > 1) {
          p.x += (dxm / dm) * 0.9;
          p.y += (dym / dm) * 0.9;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.alt ? `rgba(${c2}, 0.72)` : `rgba(${c1}, 0.72)`;
        ctx.fill();

        // Constellation links
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${c2}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ── 3D TILT + SPECULAR GLARE + STAGE SPOTLIGHT (Cat. 2 #13/17/24) ─
function initStageInteractions() {
  const stage = document.getElementById('home');
  const shell = document.getElementById('holoCardShell');
  const glare = document.getElementById('holoGlare');
  const watermark = document.getElementById('stageWatermark');
  if (!stage || !shell) return;

  if (Device.hasHover && !Device.prefersReducedMotion) {
    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      stage.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      stage.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

      const rotY = (px - 0.5) * 16;
      const rotX = (0.5 - py) * 12;
      shell.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      if (glare) {
        glare.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        glare.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      }
      if (watermark) {
        const wx = (px - 0.5) * -30;
        const wy = (py - 0.5) * -18;
        watermark.style.transform = `translate(calc(-50% + ${wx}px), calc(-56% + ${wy}px))`;
      }
    }, { passive: true });

    stage.addEventListener('mouseleave', () => {
      shell.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (watermark) watermark.style.transform = 'translate(-50%, -56%)';
    });
  } else if (!Device.prefersReducedMotion && !Device.isLowEnd) {
    // Mobile ambient 3D breathing motion on the holographic card
    let t = 0;
    function mobileFloat() {
      t += 0.022;
      const rx = Math.sin(t) * 3.5;
      const ry = Math.cos(t * 0.85) * 5;
      shell.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (glare) {
        glare.style.setProperty('--gx', `${(50 + Math.cos(t) * 28).toFixed(1)}%`);
        glare.style.setProperty('--gy', `${(40 + Math.sin(t) * 22).toFixed(1)}%`);
      }
      requestAnimationFrame(mobileFloat);
    }
    requestAnimationFrame(mobileFloat);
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
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      stepScene(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  stage.addEventListener('mouseenter', () => { state.isHoveringStage = true; });
  stage.addEventListener('mouseleave', () => { state.isHoveringStage = false; });
}

// ── BUILD DOCK & BENTO GRID ──────────────────────────────────
function buildDock() {
  const dock = document.getElementById('coverDock');
  if (!dock) return;
  dock.innerHTML = '';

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
    dock.appendChild(btn);
  });
}

function buildBentoGrid() {
  const grid = document.getElementById('bentoGrid');
  if (!grid) return;
  grid.innerHTML = '';

  SCENES.forEach((scene, i) => {
    const card = document.createElement('article');
    card.className = `bento-card reveal-up ${scene.bentoSize || ''}`;
    card.dataset.category = scene.category;
    card.style.setProperty('--card-a', scene.palette.a);
    card.style.setProperty('--card-b', scene.palette.b);
    card.style.setProperty('--card-rgb', scene.palette.aRgb);

    const targetAttr = scene.target === '_blank' ? ' target="_blank" rel="noopener noreferrer"' : '';

    card.innerHTML = `
      <img class="bento-bg-img" src="${scene.cardImage}" alt="" loading="lazy" decoding="async" />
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

    // Cursor spotlight inside card
    if (Device.hasHover) {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${e.clientX - r.left}px`);
        card.style.setProperty('--cy', `${e.clientY - r.top}px`);
      }, { passive: true });
    }

    // Preview button switches the hero cover and scrolls smoothly up
    const previewBtn = card.querySelector('.bento-preview-btn');
    previewBtn.addEventListener('click', () => {
      if (state.category !== 'all' && state.category !== scene.category) {
        applyCategoryFilter('all', false);
      }
      setScene(i, { fromUser: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    grid.appendChild(card);
  });
}

// ── CORE SCENE MORPHING ENGINE ───────────────────────────────
function setScene(index, { fromUser = false, immediate = false } = {}) {
  const total = SCENES.length;
  const safeIndex = ((index % total) + total) % total;
  state.index = safeIndex;
  state.autoElapsed = 0;

  const scene = SCENES[safeIndex];
  const isEn = state.lang === 'en';
  const root = document.documentElement;
  const stage = document.getElementById('home');

  // 1. Morph Live Palette CSS Variables
  root.style.setProperty('--scene-a', scene.palette.a);
  root.style.setProperty('--scene-b', scene.palette.b);
  root.style.setProperty('--scene-c', scene.palette.c);
  root.style.setProperty('--scene-a-rgb', scene.palette.aRgb);
  root.style.setProperty('--scene-b-rgb', scene.palette.bRgb);
  root.style.setProperty('--scene-c-rgb', scene.palette.cRgb);

  state.targetRgb = scene.palette.aRgb.split(',').map(Number);
  state.targetRgb2 = scene.palette.bRgb.split(',').map(Number);

  // 2. Micro-Glitch Switching Pulse
  if (!immediate && stage) {
    stage.classList.remove('is-switching');
    void stage.offsetWidth;
    stage.classList.add('is-switching');
    setTimeout(() => stage.classList.remove('is-switching'), 420);
  }

  // 3. Background Media Transition (Video vs Circular Clip-Path Image Wipe)
  const bgVideo = document.getElementById('stageBgVideo');
  const bgA = document.getElementById('stageBgA');
  const bgB = document.getElementById('stageBgB');

  if (bgVideo) {
    const showVideo = scene.useVideo && !Device.isLowEnd && !Device.prefersReducedMotion;
    bgVideo.classList.toggle('is-hidden', !showVideo);
    if (showVideo) {
      bgVideo.play().catch(() => bgVideo.classList.add('is-hidden'));
    } else {
      bgVideo.pause();
    }
  }

  if (bgA && bgB) {
    const incoming = state.activeBgSlot === 0 ? bgB : bgA;
    const outgoing = state.activeBgSlot === 0 ? bgA : bgB;
    state.activeBgSlot = state.activeBgSlot === 0 ? 1 : 0;

    incoming.style.backgroundImage = `url('${scene.bgImage}')`;
    incoming.classList.remove('is-wiping', 'is-active');
    void incoming.offsetWidth;
    incoming.style.zIndex = '2';
    outgoing.style.zIndex = '1';
    incoming.classList.add('is-active');
    if (!immediate && !Device.prefersReducedMotion) {
      incoming.classList.add('is-wiping');
    }
    setTimeout(() => {
      outgoing.classList.remove('is-active', 'is-wiping');
    }, 850);
  }

  // 4. Watermark & Scramble Counter/Tag
  const watermark = document.getElementById('stageWatermark');
  const counterEl = document.getElementById('stageCounter');
  const tagEl = document.getElementById('stageTag');
  if (watermark) watermark.textContent = scene.watermark;
  if (counterEl) {
    const numStr = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (immediate) counterEl.textContent = numStr;
    else scrambleText(counterEl, numStr, 300);
  }
  if (tagEl) {
    const tagStr = isEn ? scene.tagEn : scene.tagEs;
    if (immediate) tagEl.textContent = tagStr;
    else scrambleText(tagEl, tagStr, 420);
  }

  // 5. Kinetic Text Blur Reveal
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
        <span class="stage-chip" style="animation-delay:${idx * 70}ms">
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
    setTimeout(updateCopy, 150);
  }

  // 6. Holographic 3D Stage Card + Floating Depth Badges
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

  // 7. Sync Dock Active State (without jerking vertical page scroll)
  const dock = document.getElementById('coverDock');
  if (dock) {
    const items = dock.querySelectorAll('.dock-item');
    items.forEach(item => {
      const active = Number(item.dataset.index) === safeIndex;
      item.classList.toggle('is-active', active);
      const fill = item.querySelector('.dock-progress-fill');
      if (fill && !active) fill.style.width = '0%';
      if (active) {
        const targetLeft = item.offsetLeft - (dock.clientWidth / 2) + (item.clientWidth / 2);
        dock.scrollTo({ left: Math.max(0, targetLeft), behavior: fromUser || !immediate ? 'smooth' : 'auto' });
      }
    });
  }
}

function getVisibleIndices() {
  return SCENES
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => state.category === 'all' || s.category === state.category)
    .map(({ i }) => i);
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
    const hide = cat !== 'all' && item.dataset.category !== cat;
    item.classList.toggle('is-filtered-out', hide);
  });

  const visible = getVisibleIndices();
  if (jumpToFirst && visible.length && !visible.includes(state.index)) {
    setScene(visible[0], { fromUser: true });
  }
}

// ── AUTOPLAY STORY LOOP ──────────────────────────────────────
function initAutoPlayLoop() {
  const toggleBtn = document.getElementById('autoPlayToggle');
  const syncToggleUI = () => {
    if (!toggleBtn) return;
    const icon = toggleBtn.querySelector('i');
    if (icon) icon.className = state.autoPlay ? 'fas fa-pause' : 'fas fa-play';
    toggleBtn.setAttribute('aria-pressed', String(state.autoPlay));
  };
  syncToggleUI();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.autoPlay = !state.autoPlay;
      state.autoElapsed = 0;
      syncToggleUI();
    });
  }

  let lastTs = performance.now();
  function tick(ts) {
    const dt = Math.min(ts - lastTs, 100);
    lastTs = ts;

    if (state.autoPlay && !state.isHoveringStage && !document.hidden) {
      state.autoElapsed += dt;
      const pct = Math.min((state.autoElapsed / state.autoDuration) * 100, 100);
      const activeFill = document.querySelector('.dock-item.is-active .dock-progress-fill');
      if (activeFill) activeFill.style.width = `${pct.toFixed(1)}%`;

      if (state.autoElapsed >= state.autoDuration) {
        stepScene(1);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ── LANGUAGE TOGGLE (Synced with all other pages) ────────────
function initLangToggle() {
  const body = document.body;
  const btn = document.getElementById('langToggle');
  if (state.lang === 'en') {
    body.classList.replace('lang-es', 'lang-en');
  }
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isEs = body.classList.contains('lang-es');
    body.classList.replace(isEs ? 'lang-es' : 'lang-en', isEs ? 'lang-en' : 'lang-es');
    state.lang = isEs ? 'en' : 'es';
    localStorage.setItem('init-idea-lang', state.lang);
    setScene(state.index, { immediate: true });
  });
}

// ── SCROLL PROGRESS + NAVBAR + REVEALS + COUNTERS ────────────
function initScrollEffects() {
  const bar = document.getElementById('scrollProgressBar');
  const nav = document.getElementById('studioNav');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (bar) bar.style.width = `${Math.min((y / max) * 100, 100).toFixed(1)}%`;
    if (nav) nav.classList.toggle('is-scrolled', y > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(el => revObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Animated Counters (Cat. 6 #95)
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
        const dur = 1100;
        function step(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cObs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => cObs.observe(c));
  }
}

// ── LAZY FOOTER VIDEO ────────────────────────────────────────
function initLazyVideos() {
  const videos = document.querySelectorAll('.lazy-video');
  if (!videos.length || Device.isLowEnd || Device.prefersReducedMotion) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        if (!v.querySelector('source') && v.dataset.src) {
          const src = document.createElement('source');
          src.src = v.dataset.src;
          src.type = 'video/mp4';
          v.appendChild(src);
          v.load();
        }
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '200px 0px', threshold: 0.01 });

  videos.forEach(v => obs.observe(v));
}

// ── FAST INTRO CURTAIN ───────────────────────────────────────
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
    }, 800);
  };
  const fallback = setTimeout(close, 1150);
  window.addEventListener('load', () => {
    clearTimeout(fallback);
    setTimeout(close, 420);
  }, { once: true });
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

  // Category filter buttons
  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => applyCategoryFilter(btn.dataset.filterCat, true));
  });

  // Prev / Next arrows + keyboard navigation
  const prevBtn = document.getElementById('stagePrev');
  const nextBtn = document.getElementById('stageNext');
  if (prevBtn) prevBtn.addEventListener('click', () => stepScene(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepScene(1));

  window.addEventListener('keydown', e => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight') stepScene(1);
    if (e.key === 'ArrowLeft') stepScene(-1);
  });

  // Ripples on hero buttons
  document.querySelectorAll('.btn-cyber, .btn-glass').forEach(attachRipple);

  // Initialize first cover
  setScene(0, { immediate: true });

  // Interactive motion systems
  initStageInteractions();
  initParticleCanvas();
  initMagneticElements();
  initCustomCursor();
  initAutoPlayLoop();
  initScrollEffects();
  initLazyVideos();
  registerSW();
});
