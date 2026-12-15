import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail, Code2, Zap, Layout, ArrowRight, ArrowDown, ExternalLink, CheckCircle, Server, Database, Plug, Layers, ShieldCheck } from 'lucide-react';
// --- Variáveis de Animação ---
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const projectsData = [
  {
    id: 'lp-mognet',
    title: {
      'pt-BR': 'Landing page Mognet',
      en: 'Mognet landing page',
    },
    description: {
      'pt-BR': 'Landing page para apresentar planos e serviços de uma empresa de internet.',
      en: 'Landing page to present the plans and services of an internet company.',
    },
    techs: ['Vite','React', 'JS', 'Tailwind CSS', 'Scroll Reveal'],
    image: '/lp-mog.png',
    demoUrl: 'https://mognet.com.br/',
    repoUrl: '#',
  },
  {
    id: 'lp-JE',
    title: {
      'pt-BR': 'Landing page JE Internet',
      en: 'JE Internet landing page',
    },
    description: {
      'pt-BR': 'Landing page para apresentar planos e serviços de uma empresa de internet.',
      en: 'Landing page to present the plans and services of an internet company.',
    },
    techs: ['Vite','React', 'JS', 'Tailwind CSS', 'Scroll Reveal'],
    image: '/lp-je.png',
    demoUrl: 'https://site.jeinternet.com.br/',
    repoUrl: '#',
  },
  {
    id: 'cardapio-online',
    title: {
      'pt-BR': 'Cardápio Online',
      en: 'Online Menu',
    },
    description: {
      'pt-BR': 'Sistema web responsivo desenvolvido para restaurantes, lanchonetes e deliverys que desejam digitalizar seu cardápio e aumentar as vendas.',
      en: 'Responsive web system developed for restaurants, snack bars, and delivery services that want to digitize their menu and increase sales.',
    },
    techs: ['HTML', 'CSS', 'JS'],
    image: '/cadarpio.png',
    demoUrl: 'https://cardapio-online-coral.vercel.app/',
    repoUrl: '#',
  },

  {
    id: 'Site Institucional',
    title: {
      'pt-BR': 'Site Institucional',
      en: 'Institutional Site',
    },
    description: {
      'pt-BR': 'Site institucional feito para empresa especializada em limpezas, com intuito de mostrar seus serviços e capturar clientes.',
      en: 'Institutional website created for a company specializing in cleaning services, with the aim of showcasing its services and attracting clients.',
    },
    techs: ['Vite','React', 'JS', 'Tailwind CSS', 'GSAP'],
    image: "/barretos.png",
    demoUrl: 'https://barretoscleaningsolutions.com/',
    repoUrl: '#',
  },

  {
    id: 'lp-pediatra',
    title: {
      'pt-BR': 'Landing page pediatra',
      en: 'Landing page pediatrician',
    },
    description: {
      'pt-BR': 'Projeto de desenvolvimento de Landing Page profissional para clínica de pediatria, com foco em transmitir confiança, acolhimento e cuidado humanizado.',
      en: 'Project to develop a professional landing page for a pediatric clinic, focusing on conveying trust, warmth, and humanized care.',
    },
    techs: ['Vite','React', 'JS', 'Tailwind CSS', 'Frame-Motion'],
    image: "/lp-pediatra.png",
    demoUrl: 'https://lp-pediatra.vercel.app/',
    repoUrl: '#',
  },

  
];

const translations = {
  'pt-BR': {
    nav: { projects: 'Projetos', contact: 'Contato', lang: 'Idioma' },
    hero: {
      badge: 'Disponível para novos projetos',
      role: 'Developer',
      description: 'Do banco de dados à interface: desenvolvo aplicações web completas, com APIs seguras, dados bem estruturados e experiências rápidas e sofisticadas.',
      ctaProjects: 'Ver Projetos',
      ctaContact: 'Entrar em Contato',
    },
    about: {
      titlePrefix: 'Engenharia de',
      titleHighlight: 'Ponta a Ponta',
      description: 'Prazer, me chamo Mizael, desenvolvedor Fullstack especializado em criar aplicações web escaláveis do front-end ao back-end. Construo interfaces que convertem, APIs seguras e bancos de dados bem modelados, sempre com código limpo e foco em performance. De sistemas de gestão a integrações de pagamento, entrego produtos completos e prontos para crescer junto com o seu negócio.',
      expLabel: 'Anos de Experiência',
      projectsLabel: 'Projetos Entregues',
      kicker: 'Sobre mim',
      expDetail: 'desenvolvendo sites e sistemas',
      projectsDetail: 'sites, landing pages e sistemas',
      layers: ['Interface', 'Back-end', 'Dados', 'Integrações'],
      skills: [
        { title: 'React & TypeScript', desc: 'Interfaces robustas' },
        { title: 'Node.js & Express', desc: 'APIs REST seguras' },
        { title: 'PostgreSQL & Prisma', desc: 'Dados bem modelados' },
        { title: 'Integrações & Deploy', desc: 'Pagamentos, filas e deploy' },
      ],
    },
    projects: {
      kicker: 'Meus projetos',
      titlePrefix: 'Projetos que impulsionam',
      titleHighlight: 'negócios.',
      subtitle: 'Conheça alguns dos meus trabalhos e veja como ajudo empresas a crescerem.',
      viewProject: 'Ver projeto',
      allProjects: 'Ver todos os projetos',
      scrollHint: 'Role para ver os projetos',
    },
    differentials: {
      badge: 'Diferenciais',
      titlePrefix: 'Entrega com foco em',
      titleHighlight: 'qualidade real',
      subtitle: 'Mais do que uma interface bonita: eu construo produtos completos, estáveis, seguros e prontos para escalar.',
      items: [
        { title: 'Código Limpo', desc: 'Arquitetura organizada no front e no back, com tipagem, validação e manutenção simplificada.' },
        { title: 'Do Banco à Interface', desc: 'Modelagem de dados, API e interface integradas em uma única entrega, sem ruído entre as camadas.' },
        { title: 'Performance', desc: 'Consultas otimizadas, cache e carregamento rápido para uma experiência fluida de ponta a ponta.' },
        { title: 'Segurança', desc: 'Autenticação com JWT, validação de dados e boas práticas para proteger o seu negócio e os seus usuários.' },
      ],
    },
    contact: {
      titlePrefix: 'Vamos',
      titleHighlight: 'Conversar?',
      subtitle: 'Preencha os dados abaixo e me envie uma mensagem direta no WhatsApp.',
      nameLabel: 'Seu Nome',
      namePlaceholder: 'Como devo te chamar?',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Do que se trata?',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Conte-me sobre o seu site, sistema ou aplicação...',
      submit: 'Enviar',
      whatsappTemplateTitle: 'Novo Contato do Portfólio',
      whatsappName: 'Nome',
      whatsappSubject: 'Assunto',
      whatsappMessage: 'Mensagem',
    },
    footer: { rights: 'Todos os direitos reservados.' },
  },
  en: {
    nav: { projects: 'Projects', contact: 'Contact', lang: 'Language' },
    hero: {
      badge: 'Available for new projects',
      role: 'Developer',
      description: 'From database to interface: I build complete web applications with secure APIs, well-structured data and fast, refined experiences.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in Touch',
    },
    about: {
      titlePrefix: 'End-to-End',
      titleHighlight: 'Engineering',
      description: 'Nice to meet you, my name is Mizael, a full-stack developer specialized in building scalable web applications from front-end to back-end. I build interfaces that convert, secure APIs and well-modeled databases, always with clean code and a focus on performance. From management systems to payment integrations, I deliver complete products ready to grow with your business.',
      expLabel: 'Years of Experience',
      projectsLabel: 'Projects Delivered',
      kicker: 'About me',
      expDetail: 'building websites and systems',
      projectsDetail: 'websites, landing pages and systems',
      layers: ['Interface', 'Back-end', 'Data', 'Integrations'],
      skills: [
        { title: 'React & TypeScript', desc: 'Robust interfaces' },
        { title: 'Node.js & Express', desc: 'Secure REST APIs' },
        { title: 'PostgreSQL & Prisma', desc: 'Well-modeled data' },
        { title: 'Integrations & Deploy', desc: 'Payments, queues and deploy' },
      ],
    },
    projects: {
      kicker: 'My projects',
      titlePrefix: 'Projects that drive',
      titleHighlight: 'business.',
      subtitle: 'Explore some of my work and see how I help companies grow.',
      viewProject: 'View project',
      allProjects: 'View all projects',
      scrollHint: 'Scroll to browse the projects',
    },
    differentials: {
      badge: 'Differentials',
      titlePrefix: 'Delivery focused on',
      titleHighlight: 'real quality',
      subtitle: 'More than a beautiful interface: I build complete products that are stable, secure and ready to scale.',
      items: [
        { title: 'Clean Code', desc: 'Organized architecture on front and back end, with typing, validation and simpler maintenance.' },
        { title: 'Database to Interface', desc: 'Data modeling, API and interface integrated in a single delivery, with no friction between layers.' },
        { title: 'Performance', desc: 'Optimized queries, caching and fast loading for a smooth end-to-end experience.' },
        { title: 'Security', desc: 'JWT authentication, data validation and best practices to protect your business and your users.' },
      ],
    },
    contact: {
      titlePrefix: "Let's",
      titleHighlight: 'Talk?',
      subtitle: 'Fill in the details below and send me a direct message on WhatsApp.',
      nameLabel: 'Your Name',
      namePlaceholder: 'How should I call you?',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'What is it about?',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your website, system or application...',
      submit: 'Send',
      whatsappTemplateTitle: 'New Portfolio Contact',
      whatsappName: 'Name',
      whatsappSubject: 'Subject',
      whatsappMessage: 'Message',
    },
    footer: { rights: 'All rights reserved.' },
  },
};

// --- Sobre: painel de arquitetura com as camadas do stack ---
const stackTechs = [
  ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  ['Node.js', 'Express', 'Zod', 'JWT', 'Socket.io'],
  ['PostgreSQL', 'Prisma', 'Redis'],
  ['Stripe', 'Supabase', 'Docker', 'BullMQ'],
];
const stackIcons = [Layout, Server, Database, Plug];

function StackGrid({ about }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {about.skills.map((skill, i) => {
        const Icon = stackIcons[i];
        return (
          <div
            key={skill.title}
            className="group relative overflow-hidden flex flex-col rounded-2xl border border-neutral-200 dark:border-graphite bg-white/80 dark:bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_40px_-18px_rgba(229,43,14,0.45)]"
          >
            {/* Filete de lava no topo, acende no hover */}
            <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-brand-strip origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            {/* Número apagado no canto */}
            <span className="pointer-events-none select-none absolute top-4 right-5 font-display font-extrabold text-5xl leading-none text-neutral-900/[0.05] dark:text-white/[0.05] group-hover:text-brand/15 transition-colors duration-300">
              {padNumber(i + 1)}
            </span>
            <div className="relative flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors duration-300">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500 dark:text-muted">
                {about.layers[i]}
              </span>
            </div>

            <h3 className="relative text-lg font-bold leading-tight mb-1">{skill.title}</h3>
            <p className="relative text-sm text-neutral-500 dark:text-muted mb-5">{skill.desc}</p>

            <div className="relative mt-auto flex flex-wrap gap-1.5">
              {stackTechs[i].map((tech) => (
                <span key={tech} className="px-2.5 py-1 rounded-full text-xs bg-neutral-100 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AboutStat({ value, label, detail }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-graphite bg-white/70 dark:bg-surface p-5 sm:p-6 hover:border-brand/40 transition-colors">
      <span className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <span className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-brand/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <p className="font-display text-4xl sm:text-5xl font-bold text-gradient-brand leading-none mb-3">{value}</p>
      <p className="font-semibold text-sm">{label}</p>
      <p className="text-xs text-neutral-500 dark:text-muted mt-1">{detail}</p>
    </div>
  );
}

// --- Rio de lava (Diferenciais): a lava serpenteia entre os cards conforme o scroll ---
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Curva suave passando por todos os pontos, com tangente vertical em cada um (formato de "S")
function buildRiverPath(points) {
  if (!points.length) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const p = points[i - 1];
    const q = points[i];
    const dy = (q.y - p.y) / 2;
    d += ` C ${p.x} ${p.y + dy}, ${q.x} ${q.y - dy}, ${q.x} ${q.y}`;
  }
  return d;
}

function LavaStep({ item, idx, progress, threshold, Icon, nodeRef }) {
  const isLeft = idx % 2 === 0;
  // Card surge do desfoque um pouco antes da lava chegar
  const appear = useTransform(progress, [threshold - 0.1, threshold - 0.01], [0, 1]);
  const x = useTransform(appear, [0, 1], [isLeft ? -50 : 50, 0]);
  const y = useTransform(appear, [0, 1], [30, 0]);
  const blur = useTransform(appear, (a) => `blur(${(1 - a) * 8}px)`);
  // Quando a lava encosta: acende, esquenta e depois esfria um pouco
  const ignite = useTransform(progress, [threshold - 0.012, threshold + 0.004], [0, 1]);
  const heat = useTransform(progress, [threshold - 0.012, threshold + 0.02, threshold + 0.16], [0, 1, 0.28]);
  const cardShadow = useTransform(heat, (h) => `0 0 ${12 + 48 * h}px rgba(229,43,14,${0.5 * h}), inset 0 0 ${36 * h}px rgba(255,90,0,${0.16 * h})`);
  const borderColor = useTransform(heat, (h) => `rgba(229,43,14,${0.12 + 0.6 * h})`);
  const ringShadow = useTransform(heat, (h) => `0 0 ${8 + 28 * h}px rgba(255,90,0,${0.75 * h})`);
  const coreScale = useTransform(ignite, [0, 1], [0.2, 1]);

  return (
    <div className="relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[1fr_12rem_1fr] items-center gap-x-4 md:gap-x-0">
      {/* Cratera onde a lava encosta no card */}
      <motion.div
        ref={nodeRef}
        className={`absolute top-1/2 left-5 ${isLeft ? 'md:left-[calc(50%-6rem)]' : 'md:left-[calc(50%+6rem)]'} -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-neutral-300 dark:border-graphite bg-ice dark:bg-dark flex items-center justify-center z-20`}
        style={{ boxShadow: ringShadow }}
      >
        <motion.span
          className="w-4 h-4 rounded-full bg-[radial-gradient(circle,#FFF3D6_0%,#FFC247_30%,#FF5A00_60%,#E52B0E_100%)]"
          style={{ opacity: ignite, scale: coreScale }}
        />
      </motion.div>

      <motion.div
        style={{ opacity: appear, x, y, filter: blur, boxShadow: cardShadow, borderColor }}
        className={`col-start-2 row-start-1 ${isLeft ? 'md:col-start-1 md:justify-self-end md:mr-8' : 'md:col-start-3 md:justify-self-start md:ml-8'} w-full max-w-md group relative text-left p-6 rounded-2xl border bg-white/90 dark:bg-surface/90`}
      >
        {/* Filete de lava na borda virada para o rio */}
        <motion.span
          className={`absolute top-5 bottom-5 w-[3px] rounded-full bg-lava animate-lava-flow left-0 ${isLeft ? 'md:left-auto md:right-0' : ''}`}
          style={{ scaleY: ignite }}
        />
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-12 h-12 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand group-hover:scale-105 transition-transform">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
            {padNumber(idx + 1)}
          </span>
        </div>
        <h3 className="text-lg font-bold mb-2 group-hover:text-brand transition-colors">{item.title}</h3>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-muted">{item.desc}</p>
      </motion.div>
    </div>
  );
}

function LavaPath({ items, icons }) {
  const uid = useId().replace(/:/g, '');
  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const nodeRefs = useRef([]);
  const [geo, setGeo] = useState({ w: 1, h: 1, d: '', thresholds: items.map((_, i) => (i + 0.5) / items.length) });

  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start 65%', 'end 65%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.4 });
  const full = useMotionValue(1);
  const progress = reduceMotion ? full : smooth;
  const headX = useMotionValue(0);
  const headY = useMotionValue(0);
  const headOpacity = useTransform(progress, [0, 0.01, 0.985, 1], [0, 1, 1, 0]);

  // Mede a posição real das crateras e traça o rio passando por elas
  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return undefined;

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const anchors = nodeRefs.current.filter(Boolean).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
      if (!anchors.length) return;

      const axisX = isDesktop ? w / 2 : anchors[0].x;
      const points = [{ x: axisX, y: 0 }];
      const anchorIndex = [];
      anchors.forEach((a, i) => {
        const prev = points[points.length - 1];
        // No mobile o rio é estreito: um meandro entre as crateras para continuar serpenteando
        if (!isDesktop) points.push({ x: a.x + (i % 2 === 0 ? 14 : -10), y: (prev.y + a.y) / 2 });
        anchorIndex.push(points.length);
        points.push(a);
      });
      if (!isDesktop) points.push({ x: axisX + 12, y: (anchors[anchors.length - 1].y + h) / 2 });
      points.push({ x: axisX, y: h });

      const d = buildRiverPath(points);
      const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      svg.appendChild(probe);
      probe.setAttribute('d', d);
      const total = probe.getTotalLength() || 1;
      const thresholds = anchorIndex.map((pi) => {
        probe.setAttribute('d', buildRiverPath(points.slice(0, pi + 1)));
        return probe.getTotalLength() / total;
      });
      probe.remove();
      setGeo({ w, h, d, thresholds });
    };

    // O ResizeObserver já dispara uma vez ao observar, e de novo a cada mudança de tamanho
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [items]);

  const placeHead = (v) => {
    const el = pathRef.current;
    if (!el || !geo.d) return;
    const pt = el.getPointAtLength(clamp01(v) * el.getTotalLength());
    headX.set(pt.x);
    headY.set(pt.y);
  };
  useMotionValueEvent(progress, 'change', placeHead);
  useEffect(() => {
    placeHead(progress.get());
  });

  const gradId = `lava-grad-${uid}`;
  const glowId = `lava-glow-${uid}`;
  const maskId = `lava-mask-${uid}`;

  return (
    <div ref={wrapRef} className="relative py-12">
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
        viewBox={`0 0 ${geo.w} ${geo.h}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Faixas de lava que descem pelo rio */}
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="260" spreadMethod="repeat">
            <stop offset="0%" stopColor="#6B1008" />
            <stop offset="25%" stopColor="#E52B0E" />
            <stop offset="45%" stopColor="#FF5A00" />
            <stop offset="50%" stopColor="#FFC247" />
            <stop offset="55%" stopColor="#FF5A00" />
            <stop offset="75%" stopColor="#E52B0E" />
            <stop offset="100%" stopColor="#6B1008" />
            {!reduceMotion && (
              <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="0 260" dur="2.6s" repeatCount="indefinite" />
            )}
          </linearGradient>
          <filter id={glowId} x="-50%" y="-10%" width="200%" height="120%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          {/* Só mostra a lava até onde o scroll já levou */}
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-200" y="-200" width={geo.w + 400} height={geo.h + 400}>
            <motion.path d={geo.d} fill="none" stroke="white" strokeWidth="90" strokeLinecap="round" style={{ pathLength: progress }} />
          </mask>
        </defs>

        {/* Canal resfriado: a rota que a lava ainda vai percorrer */}
        <path d={geo.d} fill="none" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" className="stroke-neutral-300 dark:stroke-white/10" />

        <g mask={`url(#${maskId})`}>
          <path d={geo.d} fill="none" stroke="#E52B0E" strokeWidth="26" opacity="0.45" filter={`url(#${glowId})`} />
          <path d={geo.d} fill="none" stroke={`url(#${gradId})`} strokeWidth="7" strokeLinecap="round" />
          <path d={geo.d} fill="none" stroke="#FFF3D6" strokeWidth="1.6" strokeDasharray="1 24" strokeLinecap="round" opacity="0.9" className="animate-lava-sparkle motion-reduce:animate-none" />
        </g>

        <path ref={pathRef} d={geo.d} fill="none" stroke="none" />
      </svg>

      {/* Ponta da lava: halo de calor, brasa e faíscas subindo */}
      <motion.div className="absolute left-0 top-0 z-30 pointer-events-none" style={{ x: headX, y: headY, opacity: headOpacity }}>
        <div className="absolute w-72 h-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,90,0,0.22)_0%,rgba(229,43,14,0.08)_40%,transparent_68%)]" />
        <span className="absolute w-5 h-5 rounded-full bg-[radial-gradient(circle,#FFF3D6_0%,#FFC247_30%,#FF5A00_60%,#E52B0E_100%)] shadow-[0_0_18px_6px_rgba(255,90,0,0.55),0_0_44px_12px_rgba(229,43,14,0.35)] animate-ember-pulse" />
        {[-14, 9, -6, 16, -18, 5].map((dx, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-ember shadow-[0_0_6px_2px_rgba(255,194,71,0.7)] animate-ember-rise motion-reduce:hidden"
            style={{ '--dx': `${dx}px`, animationDelay: `${i * 0.22}s` }}
          />
        ))}
      </motion.div>

      <div className="relative space-y-16 md:space-y-12">
        {items.map((item, idx) => (
          <LavaStep
            key={idx}
            item={item}
            idx={idx}
            progress={progress}
            threshold={geo.thresholds[idx] ?? (idx + 0.5) / items.length}
            Icon={icons[idx]}
            nodeRef={(el) => { nodeRefs.current[idx] = el; }}
          />
        ))}
      </div>
    </div>
  );
}

// --- Projetos: fenda de lava no topo + carrossel 3D (coverflow) ---
const padNumber = (n) => String(n).padStart(2, '0');

// Faixa de lava no topo da seção de projetos
function LavaRift() {
  return (
    <div className="absolute inset-x-0 top-0 h-[210px] sm:h-[360px] lg:h-[430px] pointer-events-none select-none" aria-hidden="true">
      <img
        src="/lava-projetos-light.webp"
        alt=""
        className="dark:hidden absolute inset-0 w-full h-full object-cover object-top mix-blend-multiply animate-lava-breathe"
      />
      <img
        src="/lava-projetos.webp"
        alt=""
        className="hidden dark:block absolute inset-0 w-full h-full object-cover object-top animate-lava-breathe"
      />

      {/* Faíscas subindo da lava */}
      {[
        { left: '14%', top: '30%', dx: '-10px', delay: '0s' },
        { left: '29%', top: '24%', dx: '8px', delay: '0.5s' },
        { left: '43%', top: '20%', dx: '-6px', delay: '1.1s' },
        { left: '58%', top: '30%', dx: '12px', delay: '0.3s' },
        { left: '72%', top: '34%', dx: '-12px', delay: '0.8s' },
        { left: '88%', top: '30%', dx: '6px', delay: '1.3s' },
      ].map((spark, i) => (
        <span
          key={i}
          className="absolute w-1 h-1 rounded-full bg-ember shadow-[0_0_8px_2px_rgba(255,157,0,0.8)] animate-ember-rise motion-reduce:hidden"
          style={{ left: spark.left, top: spark.top, '--dx': spark.dx, animationDelay: spark.delay, animationDuration: '2.6s' }}
        />
      ))}

      {/* Funde a imagem com o fundo da seção, em cima e embaixo */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ice dark:from-[#050505] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ice dark:to-[#050505]" />
    </div>
  );
}

// Pose contínua de cada card a partir da distância (em "cards") até o centro
function cardPose(o) {
  const abs = Math.abs(o);
  const sign = o < 0 ? -1 : 1;
  const near = Math.min(abs, 1);
  const far = Math.max(0, Math.min(abs - 1, 1));
  return {
    x: `${sign * (near * 72 + far * 32)}%`,
    scale: 1 - near * 0.2 - far * 0.16,
    rotateY: -sign * (near * 30 + far * 6),
    // À esquerda o card some antes de chegar no texto; à direita fica espiando
    opacity: abs <= 1 ? 1 : abs >= 2 ? 0 : 1 - far * (o < 0 ? 1 : 0.65),
    zIndex: Math.round(30 - Math.min(abs, 3) * 10),
    shade: near * 0.5,
  };
}

function CarouselCard({ project, index, position, isActive, language, viewLabel, onSelect, onEnter, onLeave }) {
  const x = useTransform(position, (p) => cardPose(index - p).x);
  const scale = useTransform(position, (p) => cardPose(index - p).scale);
  const rotateY = useTransform(position, (p) => cardPose(index - p).rotateY);
  const opacity = useTransform(position, (p) => cardPose(index - p).opacity);
  const zIndex = useTransform(position, (p) => cardPose(index - p).zIndex);
  const shade = useTransform(position, (p) => cardPose(index - p).shade);

  return (
    <motion.article
      style={{ x, scale, rotateY, opacity, zIndex }}
      onClick={isActive ? undefined : onSelect}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={!isActive}
      className={`absolute inset-y-0 left-0 right-0 m-auto w-[260px] sm:w-[310px] xl:w-[340px] h-[380px] sm:h-[420px] rounded-2xl overflow-hidden flex flex-col border bg-white/95 dark:bg-transparent dark:bg-gradient-to-b dark:from-[#1c0d09]/95 dark:to-[#0b0b0b]/95 backdrop-blur-md transition-[border-color,box-shadow] duration-500 ${
        isActive
          ? 'border-brand/60 shadow-[0_0_0_1px_rgba(229,43,14,0.2),0_30px_70px_-20px_rgba(229,43,14,0.45)] dark:shadow-[0_0_0_1px_rgba(229,43,14,0.25),0_30px_70px_-20px_rgba(229,43,14,0.6)]'
          : 'border-neutral-200 dark:border-white/10 cursor-pointer shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)] dark:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]'
      }`}
    >
      {/* Filete de lava no topo do card ativo */}
      <span className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-brand-strip z-10 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />

      {/* Imagem inteira, com um fundo desfocado da própria imagem preenchendo as sobras */}
      <div className="relative h-[46%] overflow-hidden border-b border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-black">
        <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-40 dark:opacity-50" loading="lazy" />
        <div className="absolute inset-0 p-3 flex items-center justify-center">
          <img src={project.image} alt={project.title[language]} className="max-w-full max-h-full w-auto h-auto rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.6)]" loading="lazy" />
        </div>
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 border border-white/15 text-[10px] font-semibold tracking-[0.15em] text-white/80">
          {padNumber(index + 1)}
        </span>
      </div>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white leading-tight mb-2">{project.title[language]}</h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-2 mb-4">{project.description[language]}</p>
        <div className="flex flex-wrap gap-1.5 mb-4 max-h-[52px] overflow-hidden">
          {project.techs.map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded-full text-[11px] bg-neutral-100 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-300">{tech}</span>
          ))}
        </div>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isActive ? 0 : -1}
          className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold text-brand dark:text-brand-light hover:text-brand-light dark:hover:text-ember transition-colors ${isActive ? '' : 'pointer-events-none'}`}
        >
          {viewLabel} <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Cards de trás ficam na sombra */}
      <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-white dark:bg-black pointer-events-none" />
    </motion.article>
  );
}

// Seção inteira: fica presa na tela e o scroll vai girando o carrossel
function ProjectsShowcase({ projects, language, p, onEnter, onLeave }) {
  const sectionRef = useRef(null);
  const n = projects.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const raw = useTransform(scrollYProgress, [0.06, 0.94], [0, n - 1], { clamp: true });
  const position = useSpring(raw, { stiffness: 140, damping: 28, mass: 0.6 });

  useMotionValueEvent(position, 'change', (v) => {
    const next = Math.min(n - 1, Math.max(0, Math.round(v)));
    setActive((cur) => (cur === next ? cur : next));
  });

  // Clicar num card de trás (ou num pontinho) rola até ele
  const scrollToProject = (i) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const progress = 0.06 + (i / (n - 1)) * 0.88;
    window.scrollTo({ top: top + progress * travel, behavior: 'smooth' });
  };

  return (
    <section
      id="projetos"
      ref={sectionRef}
      style={{ height: `${(n - 1) * 70 + 100}vh` }}
      className="relative bg-ice dark:bg-[#050505] text-neutral-900 dark:text-white"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center pt-20 pb-6">
        {/* Lava + conteúdo andam juntos, centralizados na tela */}
        <div className="relative w-full pt-[92px] sm:pt-[170px] lg:pt-[200px]">
        <LavaRift />

        <div className="relative max-w-7xl w-full mx-auto px-6 grid lg:grid-cols-[0.8fr_1.7fr] gap-5 sm:gap-8 lg:gap-6 items-center">
          <div className="relative z-40 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 mb-3 lg:mb-5">
              <span className="w-2 h-2 rounded-full bg-brand-light shadow-[0_0_10px_2px_rgba(255,90,0,0.8)]" />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-brand dark:text-brand-light">{p.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] mb-3 lg:mb-5 text-neutral-900 dark:text-white">
              {p.titlePrefix} <span className="text-gradient-brand">{p.titleHighlight}</span>
            </h2>
            <p className="hidden sm:block text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">{p.subtitle}</p>
            <a
              href="https://github.com/mizaeldragon"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand/70 text-neutral-900 dark:text-white hover:text-white text-sm font-semibold shadow-[0_0_24px_-6px_rgba(229,43,14,0.5)] dark:shadow-[0_0_24px_-6px_rgba(229,43,14,0.7)] hover:bg-brand hover:border-brand transition-colors"
            >
              {p.allProjects} <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="min-w-0">
            <div
              style={{ perspective: '1400px' }}
              className="relative h-[380px] sm:h-[420px]"
            >
              {/* Brilho de lava embaixo do card ativo */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-10 w-[70%] h-20 rounded-full bg-brand/20 dark:bg-brand/35 blur-3xl pointer-events-none" />
              {projects.map((project, i) => (
                <CarouselCard
                  key={project.id}
                  project={project}
                  index={i}
                  position={position}
                  isActive={i === active}
                  language={language}
                  viewLabel={p.viewProject}
                  onSelect={() => scrollToProject(i)}
                  onEnter={onEnter}
                  onLeave={onLeave}
                />
              ))}
            </div>

            {/* Progresso: contador + pontinhos */}
            <div className="mt-6 sm:mt-8 lg:mt-12 flex items-center justify-center gap-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-600 dark:text-white/70 tabular-nums">{padNumber(active + 1)}</span>
              <div className="flex items-center gap-2">
                {projects.map((project, i) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToProject(i)}
                    aria-label={`${padNumber(i + 1)} · ${project.title[language]}`}
                    aria-current={i === active}
                    className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gradient-brand-strip' : 'w-2 bg-neutral-300 dark:bg-white/25 hover:bg-neutral-400 dark:hover:bg-white/50'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400 dark:text-white/30 tabular-nums">{padNumber(n)}</span>
            </div>
            <p className="hidden sm:block mt-3 text-center text-[11px] tracking-[0.25em] uppercase text-neutral-400 dark:text-white/35">{p.scrollHint}</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  // --- Estados ---
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState('pt-BR');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [trailPoints, setTrailPoints] = useState(() => Array.from({ length: 12 }, () => ({ x: 0, y: 0 })));
  const mouseRef = useRef({ x: 0, y: 0 });
  const trailRef = useRef(Array.from({ length: 12 }, () => ({ x: 0, y: 0 })));
  const trailRafRef = useRef(null);

  // --- Scroll Progress ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const t = translations[language];
  const differentialIcons = [Code2, Layers, Zap, ShieldCheck];

  const applyTheme = (darkMode) => {
    setIsDark(darkMode);
    document.documentElement.classList.toggle('dark', darkMode);
  };

  // --- Efeitos ---
  useEffect(() => {
    // Define o tema inicial com base na preferência do sistema ou localStorage
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    const themeSource = localStorage.getItem('theme-source');
    
    // Segue o sistema por padrão. Só usa tema salvo quando a troca foi manual.
    if (themeSource === 'manual' && savedTheme === 'dark') {
      applyTheme(true);
    } else if (themeSource === 'manual' && savedTheme === 'light') {
      applyTheme(false);
    } else {
      applyTheme(mediaQuery.matches);
    }

    const handleSystemThemeChange = (event) => {
      // Só segue o sistema quando o usuário não escolheu manualmente um tema
      if (localStorage.getItem('theme-source') !== 'manual') {
        applyTheme(event.matches);
      }
    };

    // Listener para o cursor customizado
    const handleMouseMove = (e) => {
      const nextPos = { x: e.clientX, y: e.clientY };
      setMousePos(nextPos);
      mouseRef.current = nextPos;
    };

    const animateTrail = () => {
      const next = [...trailRef.current];
      next[0] = {
        x: next[0].x + (mouseRef.current.x - next[0].x) * 0.34,
        y: next[0].y + (mouseRef.current.y - next[0].y) * 0.34,
      };

      for (let i = 1; i < next.length; i += 1) {
        next[i] = {
          x: next[i].x + (next[i - 1].x - next[i].x) * 0.34,
          y: next[i].y + (next[i - 1].y - next[i].y) * 0.34,
        };
      }

      trailRef.current = next;
      setTrailPoints(next);
      trailRafRef.current = window.requestAnimationFrame(animateTrail);
    };

    trailRafRef.current = window.requestAnimationFrame(animateTrail);
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
      window.removeEventListener('mousemove', handleMouseMove);
      if (trailRafRef.current) {
        window.cancelAnimationFrame(trailRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage === 'pt-BR' || savedLanguage === 'en') {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Alterna entre Dark e Light Mode
  const toggleTheme = () => {
    if (!isDark) {
      applyTheme(true);
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('theme-source', 'manual');
    } else {
      applyTheme(false);
      localStorage.setItem('theme', 'light');
      localStorage.setItem('theme-source', 'manual');
    }
  };

  const toggleLanguage = () => {
    const nextLanguage = language === 'pt-BR' ? 'en' : 'pt-BR';
    setLanguage(nextLanguage);
    localStorage.setItem('language', nextLanguage);
  };

  // Funções para o cursor customizado
  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    // O contêiner principal define o fundo e a cor do texto para toda a aplicação
    <div className="relative min-h-screen bg-ice text-neutral-900 dark:bg-dark dark:text-neutral-100 transition-colors duration-500">
      
      {/* --- Cursor Customizado (Visível apenas em Desktop) --- */}
      <div className="fixed top-0 left-0 pointer-events-none z-40 hidden lg:block">
        {trailPoints.map((point, idx) => {
          const size = Math.max(5, 14 - idx * 0.65);
          const alpha = Math.max(0.12, 0.62 - idx * 0.045);
          return (
            <span
              key={idx}
              className="absolute rounded-full"
              style={{
                left: point.x,
                top: point.y,
                width: size,
                height: size,
                transform: 'translate(-50%, -50%)',
                opacity: alpha,
                background: 'radial-gradient(circle, #ffd2bd 0%, #FF5A00 40%, #E52B0E 100%)',
                boxShadow: `0 0 ${Math.max(4, 18 - idx)}px rgba(229,43,14,${Math.max(0.1, 0.38 - idx * 0.02)})`,
              }}
            />
          );
        })}
      </div>
      <motion.div 
        className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-50 hidden lg:block"
        animate={{
          x: mousePos.x - 12,
          y: mousePos.y - 12,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.95 : 0.8,
          boxShadow: isHovering ? '0 0 18px rgba(229,43,14,0.28)' : '0 0 0 rgba(0,0,0,0)'
        }}
        transition={{ type: "spring", stiffness: 600, damping: 28, mass: 0.5 }}
        style={{
          backgroundImage: 'linear-gradient(90deg, #6B1008 0%, #E52B0E 45%, #FF5A00 100%)',
          WebkitMaskImage: 'radial-gradient(circle, transparent 52%, black 58%, black 72%, transparent 78%)',
          maskImage: 'radial-gradient(circle, transparent 52%, black 58%, black 72%, transparent 78%)',
        }}
      />

      {/* --- Scroll Progress Bar --- */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-brand-strip z-50 origin-left"
        style={{ scaleX }}
      />

      {/* --- Navbar Fixa com Glassmorphism --- */}
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${isNavScrolled ? 'pt-3 px-4' : ''}`}>
        <div className={`mx-auto flex justify-between items-center px-6 py-4 transition-all duration-500 ${isNavScrolled
          ? 'max-w-6xl rounded-2xl border border-white/15 dark:border-white/10 bg-white/75 dark:bg-[#0a0a0a]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.32)]'
          : 'max-w-7xl bg-transparent border border-transparent shadow-none backdrop-blur-0'}`}>
          <span className="text-xl font-bold tracking-tighter flex items-end gap-0.5">
            <img src="/m-degrade.png" alt="" width={60} height={60} />
            <span className='text-[21px]'>izaelDev</span>
          </span>
          <div className="flex items-center gap-6">
            <a href="#projetos" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="hidden md:block hover:text-brand transition-colors font-medium">{t.nav.projects}</a>
            <a href="#contato" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="hidden md:block hover:text-brand transition-colors font-medium">{t.nav.contact}</a>
            <button
              type="button"
              onClick={toggleLanguage}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="px-3 py-1.5 rounded-full border border-neutral-300 dark:border-white/15 text-xs font-semibold tracking-wide hover:border-brand hover:text-brand transition-colors"
              aria-label={t.nav.lang}
              title={t.nav.lang}
            >
              {language === 'pt-BR' ? 'PT' : 'EN'}
            </button>
            <button 
              onClick={toggleTheme} 
              onMouseEnter={handleMouseEnter} 
              onMouseLeave={handleMouseLeave}
              className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-brand" /> : <Moon className="w-5 h-5 text-neutral-800" />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- 1. Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-brand/[0.08] via-transparent to-transparent dark:from-brand/[0.12]" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_12%_18%,rgba(229,43,14,0.10),transparent_45%),radial-gradient(circle_at_88%_28%,rgba(255,90,0,0.05),transparent_40%)] dark:bg-[radial-gradient(circle_at_10%_15%,rgba(229,43,14,0.16),transparent_42%),radial-gradient(circle_at_92%_30%,rgba(107,16,8,0.32),transparent_45%),radial-gradient(ellipse_at_50%_110%,rgba(25,6,4,0.95),transparent_60%)]" />
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-[0.45] dark:hidden"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(5,5,5,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(5,5,5,0.05) 1px, transparent 1px),
              linear-gradient(to right, rgba(229,43,14,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(229,43,14,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px, 48px 48px, 96px 96px, 96px 96px',
            backgroundPosition: '0 0, 0 0, 24px 24px, 24px 24px',
            maskImage: 'radial-gradient(circle at center, black 35%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 95%)',
          }}
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.60]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
            `,
            backgroundSize: '52px 52px, 52px 52px',
            backgroundPosition: '0 0, 0 0',
            maskImage: 'radial-gradient(circle at center, black 42%, transparent 96%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 42%, transparent 96%)',
          }}
        />
        {/* Background Particles Sutil (CSS Grid) */}
        <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#E52B0E 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl w-full mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-2 rounded-full border badge-gradient-brand text-sm font-medium tracking-wide mb-6 inline-block">
              {t.hero.badge}
            </span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight mb-4">
              Fullstack <br />
              <span className="text-gradient-brand">{t.hero.role}</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-neutral-600 dark:text-muted max-w-2xl mx-auto lg:mx-0 font-light">
              {t.hero.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#projetos" 
                 onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
                 className="px-8 py-4 btn-lava text-white font-semibold rounded-lg hover:brightness-110 hover:shadow-[0_0_22px_rgba(229,43,14,0.42)] transition-all duration-300 flex items-center justify-center gap-2">
                {t.hero.ctaProjects} <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#contato"
                 onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
                 className="px-8 py-4 border border-neutral-300 dark:border-neutral-700 font-semibold rounded-lg hover:border-brand hover:text-brand transition-all duration-300 flex items-center justify-center">
                {t.hero.ctaContact}
              </a>
            </div>

            <div className="mt-12 flex justify-center lg:justify-start gap-6">
              {[
                { icon: Github, href: "https://github.com/mizaeldragon", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/mizael-costa-santos/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:mizaeelsantos056@gmail.com", label: "E-mail" },
              ].map(({ icon: Icon, href, label }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="p-3 bg-neutral-100 dark:bg-surface rounded-full hover-gradient-brand transition-all duration-300"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Avatar com luz vulcânica por trás */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[85%] aspect-square rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(229,43,14,0.28)_0%,rgba(107,16,8,0.18)_40%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(229,43,14,0.38)_0%,rgba(107,16,8,0.35)_40%,transparent_70%)] blur-2xl" />
            <img
              src="/mizael-avatar.webp"
              alt="Mizael Santos"
              width={1182}
              height={1330}
              fetchPriority="high"
              className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[520px] h-auto select-none"
              style={{
                maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              }}
              draggable={false}
            />
          </motion.div>
        </div>
      </section>

      {/* --- 2 & 3. Sobre Mim e Habilidades --- */}
      <section id="sobre" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid lg:grid-cols-[1fr_1.05fr] gap-12 xl:gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-1.5 w-12 rounded-full bg-gradient-brand-strip" />
                <span className="text-xs font-semibold tracking-[0.3em] uppercase text-neutral-500 dark:text-muted">{t.about.kicker}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] mb-6">
                {t.about.titlePrefix} <br className="hidden sm:block" />
                <span className="text-gradient-brand">{t.about.titleHighlight}</span>
              </h2>
              <p className="text-neutral-600 dark:text-muted leading-relaxed mb-10 text-lg">
                {t.about.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <AboutStat value="+4" label={t.about.expLabel} detail={t.about.expDetail} />
                <AboutStat value="+30" label={t.about.projectsLabel} detail={t.about.projectsDetail} />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <StackGrid about={t.about} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- 4. Projetos Principais --- */}
      <ProjectsShowcase projects={projectsData} language={language} p={t.projects} onEnter={handleMouseEnter} onLeave={handleMouseLeave} />

      {/* --- 5. Diferenciais --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-100/40 to-neutral-100/70 dark:via-white/[0.015] dark:to-white/[0.03] -z-20" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-brand/10 blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-brand/5 dark:bg-brand-dark/25 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border badge-gradient-brand text-sm font-medium mb-5">
              <CheckCircle className="w-4 h-4" />
              {t.differentials.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              {t.differentials.titlePrefix} <span className="text-gradient-brand">{t.differentials.titleHighlight}</span>
            </h2>
            <p className="text-neutral-600 dark:text-muted max-w-2xl mx-auto text-base md:text-lg">
              {t.differentials.subtitle}
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <LavaPath items={t.differentials.items} icons={differentialIcons} />
          </div>
        </div>
      </section>

      {/* --- 7. Contato via WhatsApp --- */}
      <section id="contato" className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.contact.titlePrefix} <span className="text-gradient-brand">{t.contact.titleHighlight}</span></h2>
            <p className="text-neutral-600 dark:text-muted text-lg">
              {t.contact.subtitle}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-surface p-8 rounded-2xl border border-neutral-200 dark:border-graphite shadow-xl transition-all"
          >
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const numeroWhatsApp = "5599984735063";
                const nome = e.target.nome.value;
                const assunto = e.target.assunto.value;
                const mensagem = e.target.mensagem.value;
                const textoFormatado = `*${t.contact.whatsappTemplateTitle}*%0A%0A*${t.contact.whatsappName}:* ${nome}%0A*${t.contact.whatsappSubject}:* ${assunto}%0A*${t.contact.whatsappMessage}:* ${mensagem}`;
                window.open(`https://wa.me/${numeroWhatsApp}?text=${textoFormatado}`, '_blank');
              }}
              className="flex flex-col gap-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium mb-2 text-neutral-700 dark:text-neutral-300">{t.contact.nameLabel}</label>
                  <input type="text" id="nome" name="nome" required placeholder={t.contact.namePlaceholder} 
                         className="w-full px-4 py-3 rounded-lg bg-neutral-100 dark:bg-white/10 border border-transparent focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all dark:text-white placeholder-neutral-400" />
                </div>
                <div>
                  <label htmlFor="assunto" className="block text-sm font-medium mb-2 text-neutral-700 dark:text-neutral-300">{t.contact.subjectLabel}</label>
                  <input type="text" id="assunto" name="assunto" required placeholder={t.contact.subjectPlaceholder} 
                         className="w-full px-4 py-3 rounded-lg bg-neutral-100 dark:bg-white/10 border border-transparent focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all dark:text-white placeholder-neutral-400" />
                </div>
              </div>
              <div>
                <label htmlFor="mensagem" className="block text-sm font-medium mb-2 text-neutral-700 dark:text-neutral-300">{t.contact.messageLabel}</label>
                <textarea id="mensagem" name="mensagem" required rows="4" placeholder={t.contact.messagePlaceholder} 
                          className="w-full px-4 py-3 rounded-lg bg-neutral-100 dark:bg-white/10 border border-transparent focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all dark:text-white resize-none placeholder-neutral-400"></textarea>
              </div>
              <button type="submit" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
                      className="mt-2 flex items-center justify-center gap-2 w-full md:w-auto md:self-end px-8 py-4 btn-lava text-white font-bold rounded-lg hover:brightness-110 hover:shadow-[0_0_22px_rgba(229,43,14,0.42)] transition-all duration-300">
                {t.contact.submit}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* --- 8. Rodapé --- */}
      <footer className="bg-white/50 dark:bg-surface py-8 border-t border-neutral-200 dark:border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-neutral-500 dark:text-muted">
          <p>&copy; {new Date().getFullYear()} Mizael Costa Santos — CNPJ 63.679.770/0001-22 {t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}


























