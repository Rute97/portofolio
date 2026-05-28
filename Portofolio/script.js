// Theme Toggle
const html = document.documentElement;
const toggleBtn = document.querySelector('.theme-toggle');
const icon = toggleBtn.querySelector('i');
const langToggle = document.getElementById('language-toggle');

function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

// Load saved theme or prefer system preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
}

toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', e => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// Translation Data
const translations = {
    'pt': {
        'nav-home': 'Inicio',
        'nav-about': 'Sobre',
        'nav-stack': 'Especialidades',
        'nav-projects': 'Projetos',
        'nav-contact': 'Contato',
        'hero-title': 'Desenvolvedora Web',
        'hero-desc': 'Transformo ideias em sistemas web reais e escaláveis, com foco em PHP Laravel, React e Node.js.',
        'hero-cta': 'Vamos trabalhar juntos?',
        'about-title': 'Sobre mim',
        'about-p1': 'Minha paixão pela tecnologia nasce da capacidade de transformar ideias complexas em soluções práticas e elegantes.',
        'about-p2': 'Como desenvolvedora web com mais de 2 anos de experiência, tenho me dedicado a criar sistemas robustos e escaláveis, utilizando principalmente PHP Laravel para o back-end e React para o front-end. Minha jornada inclui a entrega de mais de 15 projetos, onde cada um deles me proporcionou aprendizados valiosos e a oportunidade de aprimorar minhas habilidades técnicas e de comunicação.',
         'stat-exp': 'Anos de Experiência',
        'stat-proj': 'Projetos Entregues',
        'deliver-title': 'O que entrego:',
        'deliver-1': 'Sistemas escaláveis e manuteníveis',
        'deliver-2': 'Interfaces modernas e responsivas',
        'deliver-3': 'APIs seguras e de alta performance',
        'deliver-4': 'Soluções alinhadas ao negócio',
        'stack-title': 'Stack Tecnológica',
        'spec-fe': 'Front-end',
        'spec-fe-desc': 'React, Next.js, TypeScript, Tailwind, animações fluidas e interfaces responsivas.',
        'spec-be': 'Back-end PHP/Laravel',
        'spec-be-desc': 'Laravel, APIs RESTful, autenticação JWT, queues e arquitetura limpa.',
        'spec-node': 'Node.js',
        'spec-node-desc': 'Express, microsserviços, WebSockets e aplicações em tempo real.',
        'spec-devops': 'DevOps',
        'spec-devops-desc': 'Docker, CI/CD, deploy em ambientes cloud e consistência entre dev/prod.',
        'spec-db': 'Bancos de Dados',
        'spec-db-desc': 'MySQL, PostgreSQL, MongoDB – modelagem, índices e queries otimizadas.',
        'spec-sec': 'Segurança',
        'spec-sec-desc': 'OWASP Top 10, autenticação segura, validação de dados e proteção contra ataques comuns.',
        'projects-title': 'Projetos Recentes',
        'proj-lib-title': 'Biblioteca Online de Livros',
        'proj-lib-desc': 'Plataforma completa desenvolvida com PHP + MySQL. Inclui busca avançada, reserva de livros e painel administrativo.',
        'proj-api-title': 'API de E-commerce',
        'proj-api-desc': 'API RESTful construída com Laravel, autenticação JWT e integração com WhatsApp Business API.',
        'proj-delivery-title': 'Aplicação de Delivery de Comida',
        'proj-delivery-desc': 'Sistema completo de delivery feito em PHP Laravel. Inclui cadastro de restaurantes, cardápio dinâmico, carrinho de compras, integração de pagamentos e rastreio em tempo real.',
        'proj-school-title': 'Plataforma de Gestão Escolar',
        'proj-school-desc': 'Plataforma educacional desenvolvida com Laravel para gestão de alunos, professores e notas. Inclui geração de boletins e área para responsáveis.',
        'proj-view': 'Ver Projeto',
        'contact-title': 'Vamos Trabalhar Juntos?',
        'contact-desc': 'Estou aberta a projetos desafiadores, parcerias e novas oportunidades.',
        'contact-fast-msg': 'Prefere enviar uma mensagem rápida?',
        'contact-wa-desc': 'Chat rápido e direto',
        'contact-li-desc': 'Veja meu perfil profissional',
        'contact-gh-desc': 'Explore meus projetos',
        'contact-send': 'Enviar Mensagem'
    },
    'en': {
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-stack': 'Specialties',
        'nav-projects': 'Projects',
        'nav-contact': 'Contact',
        'hero-title': 'Web Developer',
        'hero-desc': 'I transform ideas into real and scalable web systems, focusing on PHP Laravel, React, and Node.js.',
        'hero-cta': 'Let\'s work together?',
        'about-title': 'About me',
        'about-p1': 'My passion for technology stems from the ability to transform complex ideas into practical and elegant solutions.',
        'about-p2': 'As a web developer with over 2 years of experience, I have been dedicated to creating robust and scalable systems, primarily using PHP Laravel for the back-end and React for the front-end. My journey includes delivering over 15 projects, each providing valuable learning experiences and opportunities to enhance my technical and communication skills.',
        'stat-exp': 'Years of Experience',
        'stat-proj': 'Projects Completed',
        'deliver-title': 'What I deliver:',
        'deliver-1': 'Scalable and maintainable systems',
        'deliver-2': 'Modern and responsive interfaces',
        'deliver-3': 'Secure and high-performance APIs',
        'deliver-4': 'Business-aligned solutions',
        'stack-title': 'Tech Stack',
        'spec-fe': 'Front-end',
        'spec-fe-desc': 'React, Next.js, TypeScript, Tailwind, fluid animations and responsive interfaces.',
        'spec-be': 'Back-end PHP',
        'spec-be-desc': 'Laravel, RESTful APIs, JWT authentication, queues and clean architecture.',
        'projects-title': 'Recent Projects',
        'proj-lib-title': 'Online Library System',
        'proj-lib-desc': 'Full platform developed with PHP + MySQL. Includes advanced search, book reservations, and admin panel.',
        'proj-api-title': 'E-commerce API',
        'proj-api-desc': 'RESTful API built with Laravel, JWT authentication, and WhatsApp Business API integration.',  
        'proj-delivery-title': 'Food Delivery App',
        'proj-delivery-desc': 'Complete delivery system built with PHP Laravel. Includes restaurant registration, dynamic menu, shopping cart, payment integration, and real-time tracking.',
        'proj-school-title': 'School Management Platform',
        'proj-school-desc': 'Educational platform developed with Laravel for managing students, teachers, and grades. Includes report card generation and area for guardians.',

        'proj-view': 'View Project',
        'contact-title': 'Let\'s Work Together?',
        'contact-desc': 'I am open to challenging projects, partnerships, and new opportunities.',
        'contact-fast-msg': 'Prefer to send a quick message?',
        'contact-wa-desc': 'Quick and direct chat',
        'contact-li-desc': 'View my professional profile',
        'contact-gh-desc': 'Explore my projects',
        'contact-send': 'Send Message'
    }
};

function setLanguage(lang) {
    localStorage.setItem('language', lang);
    html.setAttribute('data-lang', lang);
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.innerText = translations[lang][key];
        }
    });

    // Update toggle button text
    langToggle.innerHTML = lang === 'pt' ? '<i class="fas fa-language"></i> EN' : '<i class="fas fa-language"></i> PT';
}

// Language Toggle
langToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const currentLang = html.getAttribute('data-lang');
    const newLang = currentLang === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
});

// Initialize Language
const savedLang = localStorage.getItem('language') || 'pt';
setLanguage(savedLang);
