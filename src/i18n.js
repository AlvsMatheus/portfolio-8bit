import i18n from "i18next"
import { initReactI18next } from "react-i18next"

i18n.on("languageChanged", (language) => {
    if (typeof document !== "undefined") {
        document.documentElement.lang = language
    }
})

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                navbar: {
                    navigation: "Main navigation",
                    home: "Home",
                    projects: "Projects",
                    skills: "Skills",
                    about: "About",
                    contact: "Contact",
                    footer: "Thanks",
                    retroFooter: "Footer"
                },
                header: {
                    title: "Hi, I'm Matheus",
                    button: "View Projects",
                    toggle: "Retro Theme",
                    mainTheme: "Main Theme",
                    language: "Language",
                },
                retro: {
                    hero: {
                        intro: "<accent>I'm</accent> <accent>M</accent>a<accent>th</accent>eu<accent>s</accent>",
                        developer: "<accent>I'm</accent> a <accent>D</accent>eve<accent>l</accent>ope<accent>r</accent>",
                        portfolio: "<accent>It</accent>'s my <accent>P</accent>ortfo<accent>l</accent>i<accent>o</accent>",
                        welcome: "en<accent>j</accent>oy <accent>y</accent>our<accent>s</accent>e<accent>l</accent>f!"
                    },
                    start: "Start",
                    startHover: "Click Here",
                    backHome: "Back Again?",
                    backHomeHover: "Let's Go!",
                    titles: {
                        projects: "<accent>Pr</accent>o<accent>j</accent>ec<accent>t</accent>s",
                        skills: "<accent>S</accent>k<accent>i</accent>ll<accent>s</accent>",
                        contact: "<accent>C</accent>on<accent>t</accent>a<accent>ct</accent> <accent>M</accent>e"
                    }
                },
                professionalword: {
                    hi: "Hi",
                    matheus: "I'm Matheus Alves",
                    dev: "Web Developer",
                    welcome: "Welcome to my portfolio"
                },
                titles: {
                    projects: "Projects",
                    skills: "Skills",
                    contact: "Contact"
                },
                footer: {
                    button: "Back to home",
                    thanks: "Thanks for your interest.",
                    rights: "All rights reserved",
                    end: "The end"
                },
                contact: {
                    button: "Talk to me"
                },
                contactform: {
                    title: "Let's get in touch!",
                    name: "Name",
                    email: "Email",
                    message: "Message",
                    error: "Your message could not be sent. Please try again.",
                    emailplaceholder: "example@gmail.com",
                    messageplaceholder: "Type your message here..."
                },
                contactbutton: {
                    send: "Send Message",
                    sending: "Sending...",
                    sent: "Message Sent!"
                },
                arrows: {
                    next: "Next",
                    back: "Back"
                },
                about: {
                    position: "Full Stack Developer",
                    text: "I build responsive web apps and online stores with React, integrate APIs and databases, and debug and maintain existing storefronts.",
                    education: "Technical Diploma in Information Technology at IFPB (in progress)",
                    journey: "Journey",
                    experience: {
                        title: "Professional experience",
                        avanti: {
                            name: "Avanti Digital Commerce",
                            role: "Web Developer Intern",
                            period: "Aug 2026 – Present",
                            description: "I build reusable React and TypeScript components for product pages, carts, navigation, and search with VTEX IO and FastStore. I implemented a redirect for a legacy storefront route and contribute to B2B implementations and development estimates."
                        },
                        freelance: {
                            name: "Freelance Web Developer",
                            role: "Self-employed",
                            period: "Jun 2025 – May 2026",
                            description: "I delivered three client projects, building responsive sites and custom interfaces with multilingual support, SVG animations, and external API integrations."
                        }
                    }
                },
                skills: {
                    inPractice: "Skills in practice",
                    areas: {
                        commerce: {
                            title: "E-commerce",
                            example: "At Avanti, I build components for product pages, carts, navigation, and search and contribute to B2B implementations."
                        },
                        frontend: {
                            title: "Frontend",
                            example: "I built Patrick’s multilingual portfolio with next-intl and custom SVG animations in GSAP."
                        },
                        backend: {
                            title: "Backend and APIs",
                            example: "I implemented product and raw material CRUD in the Autoflex inventory system with Node.js and Express."
                        },
                        data: {
                            title: "Databases",
                            example: "I used MongoDB for inventory records in Autoflex and Firestore for the product catalog in LaClothes."
                        },
                        tools: {
                            title: "Tools",
                            example: "I use Git for version control and code review workflows at Avanti."
                        }
                    },
                    howilearn: "How did I learn this technology?",
                    tailwind: {
                        description: "I learned Tailwind CSS through the JavaScript Mastery course on YouTube. Since then, I’ve been applying those skills to develop responsive websites, focusing on embracing modern standards and accelerating my styling workflow."
                    },
                    react: {
                        description: "To push my development skills further, I moved beyond standard JavaScript and embraced React. Through dedicated courses at Net Ninja and Alura, I learned to create dynamic interfaces that are much faster and more user-friendly than traditional websites."
                    },
                    gsap: {
                        description: "I discovered GSAP through the JavaScript Mastery course and immediately fell in love with how it brings websites to life. By building independent projects, I mastered the art of creating high-performance animations that enhance user engagement and provide a premium feel to the interface."
                    },
                    html: {
                        description: "I began my journey into software development by mastering HTML and CSS through the 'Curso em Vídeo' program by Gustavo Guanabara. I built numerous projects to practice semantic HTML, SEO best practices, and modern CSS layouts like Flexbox and Grid."
                    },
                    javascript: {
                        description: "JavaScript was the first programming language I mastered. Through Gustavo Guanabara’s 'Curso em Vídeo,' I learned the fundamentals of logic with the specific goal of bringing interactivity and dynamic behavior to my HTML and CSS projects."
                    },
                    bootstrap: {
                        description: "Bootstrap was my first introduction to CSS frameworks. I taught myself how to use its grid system and components through documentation and AI-guided practice. This experience gave me a solid foundation in responsive design and accelerated my ability to build clean, functional user interfaces."
                    }
                },
                projectcard: {
                    about: "About",
                    visit: "Visit website",
                    projects: {
                        laclothes: "An complete ecommerce made using Next and Firebase Api",
                        panelmanagement: "A management panel built for a technical test, featuring a modular React architecture, state management, and simulated API interactions using Node.js.",
                        mensch: "The front end of an ecommerce with functional filter system integrated with shopify that I made for MENSCH company",
                        patrickportfolio: "That project is a Portfolio that I made for a youtuber client",
                        portfolio3d: "A modern portfolio with 3D animations, based on a JavaScript Mastery tutorial.",
                        recipebook: "That website is a blog with a recipe book theme and the first site that I made using React.",
                        invent: "Full-stack inventory management system developed for a technical assessment, featuring multiple CRUD operations. Built using Next.js, Node.js, Express, and MongoDB",
                        music: "Interactive music explorer application built with React and TypeScript, consuming external APIs to display dynamic content. Implemented debounced search to optimize performance."

                    }

                }
            }
        },
        pt: {
            translation: {
                navbar: {
                    navigation: "Navegação principal",
                    home: "Início",
                    projects: "Projetos",
                    skills: "Habilidades",
                    about: "Sobre",
                    contact: "Contato",
                    footer: "Obrigado",
                    retroFooter: "Rodapé"
                },
                header: {
                    title: "Olá, eu sou o Matheus",
                    button: "Ver Projetos",
                    toggle: "Tema Retrô",
                    mainTheme: "Tema Principal",
                    language: "Idioma",
                },
                retro: {
                    hero: {
                        intro: "<accent>Sou</accent> <accent>M</accent>a<accent>th</accent>eu<accent>s</accent>",
                        developer: "<accent>Sou</accent> <accent>D</accent>esen<accent>v</accent>olve<accent>d</accent>or",
                        portfolio: "Meu <accent>P</accent>ort<accent>f</accent>ó<accent>l</accent>io",
                        welcome: "<accent>D</accent>ivirta-<accent>s</accent>e!"
                    },
                    start: "Iniciar",
                    startHover: "Clique Aqui",
                    backHome: "De Volta?",
                    backHomeHover: "Vamos Lá!",
                    titles: {
                        projects: "<accent>Pr</accent>o<accent>j</accent>e<accent>t</accent>os",
                        skills: "<accent>H</accent>ab<accent>i</accent>li<accent>d</accent>ade<accent>s</accent>",
                        contact: "<accent>F</accent>ale <accent>c</accent>omi<accent>g</accent>o"
                    }
                },
                professionalword: {
                    hi: "Olá",
                    matheus: "Sou Matheus Alves",
                    dev: "Desenvolvedor Web",
                    welcome: "Bem vindo ao meu portfólio"
                },
                titles: {
                    projects: "Projetos",
                    skills: "habilidades",
                    contact: "contato"          
                },
                footer: {
                    button: "Ir para o home",
                    thanks: "Obrigado pelo interesse.",
                    rights: "Todos os direitos reservados",
                    end: "Fim"
                },
                contact: {
                    button: "Fale comigo"
                },
                contactform: {
                    title: "Vamos conversar!",
                    name: "Nome",
                    email: "E-mail",
                    message: "Mensagem",
                    error: "Não foi possível enviar a mensagem. Tente novamente.",
                    emailplaceholder: "exemplo@gmail.com",
                    messageplaceholder: "Escreva sua mensagem aqui..."
                },
                contactbutton: {
                    send: "Enviar Mensagem",
                    sending: "Enviando...",
                    sent: "Mensagem Enviada!"
                },
                arrows: {
                    next: "Avançar",
                    back: "Voltar"
                },
                about: {
                    position: "Desenvolvedor Full Stack",
                    text: "Desenvolvo aplicações web responsivas e lojas virtuais com React, integro APIs e bancos de dados e atuo na depuração e manutenção de lojas existentes.",
                    education: "Curso Técnico em Informática no IFPB (em andamento)",
                    journey: "Jornada",
                    experience: {
                        title: "Experiência profissional",
                        avanti: {
                            name: "Avanti Digital Commerce",
                            role: "Estagiário de Desenvolvimento Web",
                            period: "Ago 2026 – Atual",
                            description: "Desenvolvo componentes reutilizáveis em React e TypeScript para páginas de produto, carrinhos, navegação e busca com VTEX IO e FastStore. Implementei um redirecionamento para uma rota legada da loja e contribuo com implantações B2B e estimativas de desenvolvimento."
                        },
                        freelance: {
                            name: "Desenvolvedor Web Freelancer",
                            role: "Autônomo",
                            period: "Jun 2025 – Mai 2026",
                            description: "Entreguei três projetos para clientes, criando sites responsivos e interfaces personalizadas com suporte a múltiplos idiomas, animações SVG e integrações com APIs externas."
                        }
                    }
                },
                skills: {
                    inPractice: "Competências na prática",
                    areas: {
                        commerce: {
                            title: "E-commerce",
                            example: "Na Avanti, desenvolvo componentes para páginas de produto, carrinho, navegação e busca e contribuo com implantações B2B."
                        },
                        frontend: {
                            title: "Frontend",
                            example: "Desenvolvi o portfólio do Patrick com suporte a idiomas via next-intl e animações SVG personalizadas com GSAP."
                        },
                        backend: {
                            title: "Backend e APIs",
                            example: "Implementei o CRUD de produtos e matérias-primas no sistema de estoque Autoflex com Node.js e Express."
                        },
                        data: {
                            title: "Bancos de dados",
                            example: "Usei MongoDB para os registros de estoque no Autoflex e Firestore para o catálogo de produtos da LaClothes."
                        },
                        tools: {
                            title: "Ferramentas",
                            example: "Uso Git para versionamento e em fluxos de revisão de código na Avanti."
                        }
                    },
                    howilearn: "Como eu aprendi essa tecnologia?",
                    tailwind: {
                        description:
                            "Aprendi Tailwind CSS por meio do curso JavaScript Mastery no YouTube. Desde então, venho aplicando esse conhecimento no desenvolvimento de sites responsivos, focando em padrões modernos e em acelerar meu fluxo de estilização."
                        },
                        react: {
                        description:
                            "Para levar minhas habilidades de desenvolvimento mais longe, fui além do JavaScript padrão e abracei o React. Por meio de cursos dedicados no Net Ninja e na Alura, aprendi a criar interfaces dinâmicas, muito mais rápidas e amigáveis do que sites tradicionais."
                        },
                        gsap: {
                        description:
                            "Conheci o GSAP através do curso JavaScript Mastery e imediatamente me apaixonei pela forma como ele dá vida às interfaces. Ao desenvolver projetos independentes, dominei a criação de animações de alta performance que aumentam o engajamento e trazem uma sensação premium à experiência do usuário."
                        },
                        html: {
                        description:
                            "Iniciei minha jornada no desenvolvimento de software dominando HTML e CSS através do programa 'Curso em Vídeo', de Gustavo Guanabara. Desenvolvi diversos projetos para praticar HTML semântico, boas práticas de SEO e layouts modernos em CSS, como Flexbox e Grid."
                        },
                        javascript: {
                        description:
                            "JavaScript foi a primeira linguagem de programação que dominei. Por meio do 'Curso em Vídeo', de Gustavo Guanabara, aprendi os fundamentos da lógica com o objetivo específico de adicionar interatividade e comportamento dinâmico aos meus projetos em HTML e CSS."
                        },
                        bootstrap: {
                        description:
                            "Bootstrap foi meu primeiro contato com frameworks CSS. Aprendi a utilizá-lo de forma autodidata através da documentação e de práticas guiadas por IA. Essa experiência me deu uma base sólida em design responsivo e acelerou minha capacidade de construir interfaces limpas e funcionais."
                        }

                },
                projectcard: {
                    about: "Sobre",
                    visit: "Visitar site",
                    projects: {
                        laclothes: "Um ecommerce completo desenvolvido com Next.js e Firebase API.",
                        panelmanagement:
                            "Um painel de gerenciamento desenvolvido para um teste técnico, com arquitetura React modular, gerenciamento de estado e interações com API simuladas utilizando Node.js.",
                        mensch:
                            "O front-end de um ecommerce com sistema de filtros funcional integrado ao Shopify, desenvolvido para a empresa MENSCH.",
                        patrickportfolio:
                            "Projeto de portfólio desenvolvido para um cliente YouTuber.",
                        portfolio3d:
                            "Um portfólio moderno com animações 3D, baseado em um tutorial do JavaScript Mastery.",
                        recipebook:
                            "Um blog com tema de livro de receitas e o primeiro site que desenvolvi utilizando React.",
                        invent:
                            "Sistema de gerenciamento de estoque full-stack desenvolvido para um teste técnico, com múltiplas operações CRUD para produtos e matérias-primas. Desenvolvido com Next.js, Node.js,Express e MongoDB, com foco em arquitetura escalável e manipulação eficiente de dados.",
                        music:
                            "Aplicação interativa de exploração musical desenvolvida com React e TypeScript, consumindo APIs externas para exibição de conteúdo dinâmico. Implementação de busca com debounce para otimizar performance e reduzir requisições desnecessárias."
                        }


                }
            }
        },
        
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
    escapeValue: false
  }
})
