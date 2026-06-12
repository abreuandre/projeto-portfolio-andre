export type Lang = 'pt' | 'en'

export const content = {
  pt: {
    nav: {
      about: 'Sobre',
      skills: 'Skills',
      projects: 'Projetos',
      experience: 'Experiência',
      contact: 'Contato',
    },
    hero: {
      role: 'Desenvolvedor de Software',
      tagline: 'Construindo experiências web do front-end ao back-end.',
      available: 'Disponível para projetos',
      cta: 'Ver projetos',
      ctaContact: 'Entrar em contato',
    },
    about: {
      label: 'Sobre mim',
      title: 'Quem está por trás do código',
      p1: 'Sou desenvolvedor de software full-stack, apaixonado por transformar ideias em produtos digitais rápidos, acessíveis e bem construídos.',
      p2: 'No front-end, trabalho com React, Next.js, TypeScript e Tailwind CSS para criar interfaces precisas e performáticas. No back-end, construo APIs robustas com Node.js, Express e bancos de dados SQL e NoSQL.',
      p3: 'Meu foco está em entregar software de qualidade, com atenção aos detalhes e à experiência de quem usa.',
      stats: [
        { value: '5+', label: 'Anos de código' },
        { value: '20+', label: 'Projetos entregues' },
        { value: '10+', label: 'Tecnologias' },
      ],
    },
    skills: {
      label: 'Stack técnica',
      title: 'Tecnologias que domino',
      frontend: 'Front-end',
      backend: 'Back-end',
    },
    projects: {
      label: 'Trabalhos selecionados',
      title: 'Projetos em destaque',
      viewProject: 'Ver projeto',
      items: [
        {
          title: 'Dashboard de Analytics',
          description:
            'Painel de métricas em tempo real com gráficos interativos e relatórios customizáveis.',
          tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
          image: '/images/project-dashboard.png',
        },
        {
          title: 'Plataforma E-commerce',
          description:
            'Loja online completa com carrinho, checkout e painel administrativo.',
          tags: ['React', 'Node.js', 'MongoDB'],
          image: '/images/project-ecommerce.png',
        },
        {
          title: 'API REST Escalável',
          description:
            'Arquitetura de back-end com autenticação, cache e documentação automatizada.',
          tags: ['Express', 'PostgreSQL', 'Node.js'],
          image: '/images/project-api.png',
        },
      ],
    },
    experience: {
      label: 'Trajetória',
      title: 'Experiência profissional',
      present: 'Atual',
      items: [
        {
          period: '2023 — Atual',
          role: 'Desenvolvedor Full-Stack',
          company: 'Empresa / Freelance',
          description:
            'Desenvolvimento de aplicações web completas, do design de interface à arquitetura de back-end e banco de dados.',
          tags: ['Next.js', 'TypeScript', 'Node.js'],
        },
        {
          period: '2021 — 2023',
          role: 'Desenvolvedor Front-end',
          company: 'Empresa',
          description:
            'Criação de interfaces responsivas e acessíveis com React e TypeScript, focando em performance e usabilidade.',
          tags: ['React', 'Tailwind CSS', 'JavaScript'],
        },
        {
          period: '2020 — 2021',
          role: 'Desenvolvedor Júnior',
          company: 'Empresa',
          description:
            'Primeiros passos no desenvolvimento web, construindo features e corrigindo bugs em aplicações em produção.',
          tags: ['HTML', 'CSS', 'JavaScript'],
        },
      ],
    },
    contact: {
      label: 'Vamos conversar',
      title: 'Pronto para o próximo projeto',
      description:
        'Se você quer discutir um projeto ou apenas trocar uma ideia, fico feliz em conversar.',
      email: 'Email',
      social: 'Redes',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      built: 'Construído com Next.js e Tailwind CSS.',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      role: 'Software Developer',
      tagline: 'Building web experiences from front-end to back-end.',
      available: 'Available for projects',
      cta: 'View projects',
      ctaContact: 'Get in touch',
    },
    about: {
      label: 'About me',
      title: 'The person behind the code',
      p1: 'I am a full-stack software developer, passionate about turning ideas into fast, accessible, and well-crafted digital products.',
      p2: 'On the front-end, I work with React, Next.js, TypeScript, and Tailwind CSS to build precise, performant interfaces. On the back-end, I build robust APIs with Node.js, Express, and both SQL and NoSQL databases.',
      p3: 'My focus is on shipping quality software, with attention to detail and to the people who use it.',
      stats: [
        { value: '5+', label: 'Years coding' },
        { value: '20+', label: 'Projects shipped' },
        { value: '10+', label: 'Technologies' },
      ],
    },
    skills: {
      label: 'Tech stack',
      title: 'Technologies I work with',
      frontend: 'Front-end',
      backend: 'Back-end',
    },
    projects: {
      label: 'Selected work',
      title: 'Featured projects',
      viewProject: 'View project',
      items: [
        {
          title: 'Analytics Dashboard',
          description:
            'Real-time metrics panel with interactive charts and customizable reports.',
          tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
          image: '/images/project-dashboard.png',
        },
        {
          title: 'E-commerce Platform',
          description:
            'Complete online store with cart, checkout, and admin dashboard.',
          tags: ['React', 'Node.js', 'MongoDB'],
          image: '/images/project-ecommerce.png',
        },
        {
          title: 'Scalable REST API',
          description:
            'Back-end architecture with authentication, caching, and automated documentation.',
          tags: ['Express', 'PostgreSQL', 'Node.js'],
          image: '/images/project-api.png',
        },
      ],
    },
    experience: {
      label: 'Journey',
      title: 'Professional experience',
      present: 'Present',
      items: [
        {
          period: '2023 — Present',
          role: 'Full-Stack Developer',
          company: 'Company / Freelance',
          description:
            'Building complete web applications, from interface design to back-end architecture and databases.',
          tags: ['Next.js', 'TypeScript', 'Node.js'],
        },
        {
          period: '2021 — 2023',
          role: 'Front-end Developer',
          company: 'Company',
          description:
            'Building responsive, accessible interfaces with React and TypeScript, focused on performance and usability.',
          tags: ['React', 'Tailwind CSS', 'JavaScript'],
        },
        {
          period: '2020 — 2021',
          role: 'Junior Developer',
          company: 'Company',
          description:
            'First steps in web development, building features and fixing bugs in production applications.',
          tags: ['HTML', 'CSS', 'JavaScript'],
        },
      ],
    },
    contact: {
      label: "Let's talk",
      title: 'Ready for the next project',
      description:
        "If you'd like to discuss a project or just say hi, I'm always happy to chat.",
      email: 'Email',
      social: 'Social',
    },
    footer: {
      rights: 'All rights reserved.',
      built: 'Built with Next.js and Tailwind CSS.',
    },
  },
} as const

export const skillGroups = {
  frontend: [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'shadcn/ui',
  ],
  backend: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
}

export const socials = {
  email: 'andreluismachadoabreu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andre-abreu-software-developer/',
  github: 'https://github.com/abreuandre',
}
