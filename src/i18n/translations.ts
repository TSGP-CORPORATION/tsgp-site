export const languages = {
  en: 'English',
  fr: 'Français',
} as const

export type Language = keyof typeof languages

export const defaultLanguage: Language = 'en'

export const translations = {
  en: {
    site: {
      title: 'TSGP Corporation - Digital Solutions, Software Development & Tech Services',
    },
    nav: {
      menuLabel: 'Toggle mobile menu',
      links: {
        home: 'Homepage',
        services: 'What we do',
        industries: 'Industries',
        projects: 'Our work',
        insights: 'Insights',
        about: 'About us',
        contact: 'Contact us',
      },
      quote: 'Get a Quote',
      languageLabel: 'Language',
    },
    home: {
      "intro": {
        "title": "Who we are",
        "text": "TSGP General Solutions Corporation is a software company based in Yaoundé. We help businesses turn everyday problems into secure tools that people find easy to use.",
        "link": "Learn more about us"
      },
      "whatWeDo": {
        "title": "What we do",
        "link": "Read more",
        "branches": [
          {
            "name": "Consulting",
            "headline": "We build for your business",
            "text": "For organizations that need a problem solved. You bring the challenge, and we design and deliver the solution.",
            "services": [
              "Custom software development",
              "Digital transformation",
              "Data and analytics",
              "System integration",
              "IT strategy and consulting",
              "Support and maintenance"
            ]
          },
          {
            "name": "Ventures",
            "headline": "We build new businesses",
            "text": "For ideas that can become products of their own. We take them from a first concept to the market.",
            "services": [
              "Idea validation",
              "Prototypes and MVPs",
              "Product design",
              "Our own digital products",
              "Launch support",
              "Product growth"
            ]
          }
        ]
      },
      "industries": {
        "title": "Industries we serve",
        "intro": "Every sector works differently. We start with how yours runs.",
        "link": "Explore industries",
        "items": [
          {
            "key": "retail",
            "name": "Retail and distribution"
          },
          {
            "key": "hospitality",
            "name": "Hospitality and restaurants"
          },
          {
            "key": "education",
            "name": "Education"
          },
          {
            "key": "construction",
            "name": "Construction"
          },
          {
            "key": "media",
            "name": "Media"
          }
        ],
        "other": {
          "name": "Other sectors"
        }
      },
      "work": {
        "title": "Selected work",
        "count": "Projects",
        "link": "See our work",
        "items": [
          {
            "title": "YamoVite",
            "category": "Restaurant platform · TSGP product",
            "description": "Customers scan a QR code at their table to order or call a waiter. The restaurant keeps taking orders when the internet is down.",
            "outcome": "In development"
          },
          {
            "title": "Retail and inventory system",
            "category": "Retail · Offline first",
            "description": "One view of stock, sales, transfers and customer credit across a warehouse and three stores.",
            "outcome": "In development"
          },
          {
            "title": "Auto parts e-commerce platform",
            "category": "E-commerce · Automotive",
            "description": "An online catalogue for new and used car parts and engines, with ordering, workshop appointments and WhatsApp alerts.",
            "outcome": "In development"
          }
        ]
      },
      "why": {
        "title": "Why TSGP",
        "items": [
          {
            "title": "Reliability",
            "text": "We test our software before you depend on it."
          },
          {
            "title": "Security",
            "text": "Protecting your data is part of the design from the first day."
          },
          {
            "title": "Offline first",
            "text": "We can build tools that keep working when the internet does not."
          },
          {
            "title": "Local relevance",
            "text": "We build for the way businesses work in Cameroon."
          }
        ]
      },
      "contact": {
        "title": "Bring us a problem. Let's work out what solving it is worth.",
        "button": "Get in touch"
      }
    },
    whatWeDoPage: {
      "title": "Two ways we create value",
      "intro": "We solve problems for organizations, and we build products of our own.",
      "included": "What’s included",
      "example": "One of our ventures",
      "process": {
        "title": "How we work",
        "steps": [
          {
            "title": "Understand",
            "text": "We listen and study how your work is done today."
          },
          {
            "title": "Design",
            "text": "We agree on the solution, scope and budget before building."
          },
          {
            "title": "Build",
            "text": "We deliver in stages, so you can check progress and react early."
          },
          {
            "title": "Support",
            "text": "We help you launch, then keep the solution working."
          }
        ]
      }
    },
    industriesPage: {
      "title": "Built around how your sector works",
      "intro": "Pick your industry to see how we can help.",
      "seeWork": "See our work",
      "discuss": "Discuss your project",
      "texts": {
        "retail": "Shops and distributors need to know what is in stock, what was sold and who still owes money. We build tools that show this across every location, even when the internet is down.",
        "hospitality": "Restaurants need orders to reach the team quickly and correctly. We build ordering and service tools that keep working during an outage.",
        "education": "Schools and training centres need to be found and to share information clearly. We build websites and digital tools for enrolment and administration.",
        "construction": "Construction teams need to follow projects, materials and people. We build tools that keep this information in one place.",
        "media": "Media organizations need to publish reliably and reach readers on their phones. We build publishing platforms that are simple to manage."
      }
    },
    ourWorkPage: {
      "heading": "Your problems, solved.",
      "text": "Each project starts with a real need. Here is what we have delivered and what we are building now.",
      "button": "Our services",
      "label": "See all projects",
      "title": "Discover our projects",
      "note": "Delivered work and products in progress, across the sectors we serve.",
      "filters": {
        "all": "All",
        "education": "Education",
        "hospitality": "Hospitality",
        "retail": "Retail",
        "automotive": "Automotive"
      },
      "discuss": "Discuss a similar project"
    },
    insightsPage: {
      "title": "Ideas on how business technology should work",
      "intro": "Articles and technical perspectives from our engineering work.",
      "series": "Engineering insights",
      "read": "Read the article",
      "back": "All insights"
    },
    aboutPage: {
      "side": "Yaoundé, Cameroon",
      "hello": "Hello",
      "subtitle": "— We are TSGP, a team that builds technology for real business needs.",
      "scroll": "Scroll down",
      "statProjects": "Projects delivered or in progress",
      "statBranches": "Branches: Consulting and Ventures",
      "title": "About us",
      "text": "TSGP General Solutions Corporation turns everyday business problems into software that is secure, reliable and simple to use.",
      "cardLabel": "Projects, each starting from a real need",
      "points": [
        "We study how you work before we propose a solution.",
        "We design for local realities, including unstable internet."
      ],
      "mission": {
        "title": "Our mission",
        "text": "To give organizations reliable technology that helps them work better and grow with confidence."
      },
      "vision": {
        "title": "Our vision",
        "text": "A Cameroon, and an Africa, where businesses run on dependable technology built for their reality."
      },
      "valuesTitle": "Our values",
      "values": [
        {
          "title": "Reliability",
          "text": "We build things people can depend on."
        },
        {
          "title": "Security",
          "text": "We protect the data entrusted to us."
        },
        {
          "title": "Simplicity",
          "text": "Good tools are easy to understand."
        },
        {
          "title": "Honesty",
          "text": "We say what we can do, and what we cannot."
        }
      ],
      "teamTitle": "Our team",
      "teamText": "The people behind the work.",
      "leadersTitle": "Leadership"
    },
    contactPage: {
      "title": "Let’s talk about your project",
      "intro": "Choose the kind of inquiry, then tell us a little about you.",
      "choose": "What is your inquiry about?",
      "types": {
        "consulting": {
          "name": "Consulting",
          "text": "A problem you want solved for your organization."
        },
        "product": {
          "name": "Product",
          "text": "Questions about one of our products."
        },
        "partnership": {
          "name": "Partnership",
          "text": "Working or building something together."
        },
        "general": {
          "name": "General",
          "text": "Anything else."
        }
      },
      "organization": "Organization",
      "optional": "optional",
      "name": "Full name",
      "sendEmail": "Send by email",
      "sendWhatsapp": "Send on WhatsApp",
      "hint": "Your email app or WhatsApp opens with your message ready. Press send there.",
      "interests": {
        "product": [
          "YamoVite",
          "Retail and inventory system",
          "Another product"
        ],
        "partnership": [
          "Technology partnership",
          "Business partnership",
          "Venture idea",
          "Other"
        ],
        "general": [
          "Question about TSGP",
          "Careers",
          "Other"
        ]
      }
    },
    hero: {
      title: 'Engineering technology for the way businesses should operate.',
      subtitle: 'CONSULTING · VENTURES · TECHNOLOGY',
      description: 'We design and deliver reliable software, digital systems and technology solutions that help organizations operate better, adapt faster and grow with confidence.',
      primaryCta: 'Explore what we do',
      secondaryCta: 'Discuss a project',
    },
    about: {
      label: 'About Us',
      title: 'Focused On Excellence In Every Project',
      text:
        'We are a passionate tech company dedicated to building modern digital solutions. From concept to deployment, we craft products that are fast, beautiful, and built to scale, driven by quality and innovation.',
      founders: 'Founders',
      cta: 'Contact Us',
      imageAlt: 'Tech team collaborating',
      stats: [
        'Client Satisfaction',
        'Successful Projects',
        'Expert Developers',
        'Years of Experience',
      ],
      teamLabel: 'The Team',
      teamTitle: 'The Minds Behind The Work',
      teamSubtitle: 'Two builders, one vision, crafting digital experiences that matter.',
      roles: {
        ceo: 'Chief Executive Officer',
        cto: 'Chief Technology Officer',
      },
    },
    services: {
      label: 'Our Services',
      title: 'Comprehensive Tech Solutions',
      subtitle:
        'We find and deploy secure software solutions to streamline work and improve the performance of businesses for a better Cameroon.',
      cards: [
        {
          title: 'Secure Software Solutions',
          description:
            'We develop and deploy robust, secure software tailored to protect your business data and streamline your operations for maximum efficiency.',
        },
        {
          title: 'Digital Transformation',
          description:
            'End-to-end support for SMEs stepping into the digital era, from process automation to full modernization of existing systems.',
        },
        {
          title: 'Performance & Analytics',
          description:
            'Smart dashboards and analytical tools to measure, track, and continuously improve your services and production in real time.',
        },
        {
          title: 'Support & Maintenance',
          description:
            'Ongoing technical assistance, regular updates, and responsive support to guarantee the availability and reliability of your solutions.',
        },
      ],
    },
    solutions: {
      title: 'Solutions We Provide',
      subtitle:
        'Secure, innovative software solutions tailored to improve the performance of SMEs in production and services for a better Cameroon.',
      readMore: 'Read More',
      menu: {
        software: 'Software Solutions',
        digital: 'Digital Transformation',
        analytics: 'Analytics',
        integration: 'Integration',
        support: 'Support',
        consulting: 'IT Consulting',
      },
      details: {
        software: {
          title: 'Secure Software Solutions',
          description:
            'We develop and deploy robust, secure software systems tailored to your business needs. Our solutions are built with security-first architecture to protect your data, streamline workflows, and help your teams operate at peak performance.',
          services: [
            'Custom Software Development',
            'Security Auditing',
            'API Development & Integration',
            'Cloud-Based Applications',
            'Database Architecture',
            'Software Testing & QA',
          ],
        },
        digital: {
          title: 'Digital Transformation',
          description:
            'We guide SMEs through every step of their digital journey, from strategy and planning to full deployment. We automate manual processes, modernize legacy systems, and equip your teams with digital tools.',
          services: [
            'Process Automation',
            'Legacy System Modernization',
            'Workflow Digitization',
            'ERP & CRM Deployment',
            'Change Management Support',
            'Employee Digital Training',
          ],
        },
        analytics: {
          title: 'Performance & Analytics',
          description:
            'Turn your raw data into actionable intelligence. We build dashboards and reports that give you real-time visibility into production, sales, and service metrics.',
          services: [
            'KPI Dashboard Design',
            'Real-Time Reporting',
            'Data Pipeline Setup',
            'Business Intelligence Tools',
            'Predictive Analytics',
            'Excel & BI Integration',
          ],
        },
        integration: {
          title: 'System Integration',
          description:
            'We connect your existing tools, platforms, and software into one seamless ecosystem so your information moves clearly across the business.',
          services: [
            'API & Third-Party Integrations',
            'ERP & CRM Linking',
            'Cross-Platform Sync',
            'Data Migration',
            'Multi-System Orchestration',
            'Integration Testing',
          ],
        },
        support: {
          title: 'Support & Maintenance',
          description:
            'Our support team keeps your software available, secure, and up to date through proactive monitoring, rapid incident response, and regular maintenance.',
          services: [
            '24/7 Technical Support',
            'Bug Fixes & Patches',
            'System Health Monitoring',
            'Software Updates',
            'User Support & Helpdesk',
            'Incident Management',
          ],
        },
        consulting: {
          title: 'IT Strategy & Consulting',
          description:
            'Our experts help you assess your current IT landscape and build a clear technology roadmap that fits your goals and budget.',
          services: [
            'IT Needs Assessment',
            'Technology Roadmapping',
            'Budget Optimization',
            'Vendor Selection',
            'Risk & Compliance Review',
            'Digital Strategy Planning',
          ],
        },
      },
    },
    features: {
      label: 'Why Choose Us',
      title: 'Innovation serving every organization.',
      items: [
        {
          title: 'Quality Guaranteed',
          description:
            'We engineer every product with precision, backed by testing, code reviews, and careful QA. Our commitment to reliability means software that performs at scale.',
        },
        {
          title: 'On-Time Delivery',
          description:
            'We run lean, agile sprints with transparent milestones so you always know where your product stands. Deadlines are a commitment.',
        },
        {
          title: 'Expert Team',
          description:
            'Our engineers, designers, and product strategists bring modern technical expertise focused on building solutions that drive real impact.',
        },
      ],
    },
    projects: {
      label: 'Our Work',
      title: 'Discover Our Projects',
      subtitle:
        "From concept to deployment, we build digital products that make an impact. Here's a look at what we've shipped so far.",
      items: [
        {
          title: 'New World Technology',
          category: 'Web Development',
          description:
            'A full-featured school website for a vocational training institution specializing in tech, electrical, and solar training.',
          outcome: 'Delivered on schedule.',
        },
      ],
    },
    testimonials: {
      heading: 'What clients are saying',
      label: 'Testimonials',
      titleLine1: 'Built On Trust, Proven',
      titleLine2: 'By Results',
      description:
        'Hear from satisfied clients who have experienced the quality and professionalism that defines our work.',
      cta: 'Work With Us',
      imageAlt: 'Professionals collaborating',
      previous: 'Previous testimonial',
      next: 'Next testimonial',
      items: [
        {
          text:
            'Working with this team was a great experience from start to finish. They delivered our school website on time, exactly as promised, and the quality of the work exceeded what we had in mind.',
          authorName: 'Founder',
          authorRole: 'Founder, New World Technology Vocational Training',
        },
      ],
    },
    faq: {
      title: "Got Questions? We've Got You Covered",
      subtitle:
        'From project planning to final touches, we have answered the most common questions to help you make informed decisions.',
      items: [
        {
          question: 'How long does a software project usually take?',
          answer:
            'The timeline depends on size and complexity. A simple website can take a few weeks, while larger platforms may take several months. We provide a clear schedule during planning.',
        },
        {
          question: 'Do you help businesses define their project needs?',
          answer:
            'Yes. We can help you clarify your goals, choose the right technology, and prepare a practical roadmap before development starts.',
        },
        {
          question: 'What technologies do you use?',
          answer:
            'We choose technologies based on the project requirements, with a focus on security, performance, maintainability, and long-term value.',
        },
        {
          question: 'Can I request changes after development starts?',
          answer:
            'Yes. We review each change with you and explain its impact on timeline, budget, and technical scope before moving forward.',
        },
        {
          question: 'How much will my project cost?',
          answer:
            'Cost depends on features, complexity, integrations, and timeline. We provide a transparent quote after understanding your needs.',
        },
      ],
    },
    contact: {
      title: 'Contact Us',
      subtitle:
        'Get more information about our services. We are here to support you in developing your project.',
      formTitle: 'Project Request',
      fields: {
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email',
        phone: 'Phone',
        interest: 'Area of Interest',
        message: 'Message',
      },
      placeholders: {
        firstName: 'Your first name',
        lastName: 'Your last name',
        email: 'your@email.com',
        phone: '+237 XXX XXX XXX',
        interest: 'Select an area',
        message: 'Tell us about your project ...',
      },
      options: {
        software: 'Software Development',
        stock: 'Stock Management',
        education: 'Education',
        construction: 'Construction',
        all: 'All areas',
      },
      submit: 'Send Request',
      infoTitle: 'Contact Information',
      address: 'Address',
      addressLines: ['Yaounde, Centre Region', 'Cameroon'],
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hours: 'Opening Hours',
      hoursLines: ['Mon - Fri: 8:00 - 17:00', 'Sat: 8:00 - 13:00'],
      ctaTitle: 'Ready to work with us?',
      ctaText:
        'Tell us about your idea and benefit from our expertise, shared resources, and support network.',
      ctaButton: 'Learn More',
    },
    cta: {
      title: 'Ready to Build Your Digital Project?',
      description:
        'Let us transform your vision into reality. Our team is ready to discuss your needs and provide a complete solution.',
      button: 'Get Your Free Quote',
    },
    footer: {
      description:
        'We transform visions into reality through secure digital solutions and a strong commitment to quality.',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact Info',
      followUs: 'Follow Us',
      rights: 'All rights reserved.',
    },
  },
  fr: {
    site: {
      title: 'TSGP Corporation - Solutions numériques, logiciels et services tech',
    },
    nav: {
      menuLabel: 'Ouvrir le menu mobile',
      links: {
        home: 'Accueil',
        services: 'Nos services',
        industries: 'Secteurs',
        projects: 'Réalisations',
        insights: 'Actualités',
        about: 'À propos',
        contact: 'Contact',
      },
      quote: 'Demander un devis',
      languageLabel: 'Langue',
    },
    home: {
      "intro": {
        "title": "Qui sommes-nous",
        "text": "TSGP General Solutions Corporation est une entreprise de logiciels basée à Yaoundé. Nous aidons les entreprises à transformer leurs problèmes quotidiens en outils sécurisés et faciles à utiliser.",
        "link": "En savoir plus sur nous"
      },
      "whatWeDo": {
        "title": "Ce que nous faisons",
        "link": "En savoir plus",
        "branches": [
          {
            "name": "Conseil",
            "headline": "Nous développons pour votre entreprise",
            "text": "Pour les organisations qui ont un problème à résoudre. Vous apportez le défi, nous concevons et livrons la solution.",
            "services": [
              "Développement logiciel sur mesure",
              "Transformation digitale",
              "Données et analyses",
              "Intégration de systèmes",
              "Stratégie et conseil IT",
              "Support et maintenance"
            ]
          },
          {
            "name": "Ventures",
            "headline": "Nous créons de nouvelles activités",
            "text": "Pour les idées qui peuvent devenir des produits à part entière. Nous les menons du premier concept jusqu’au marché.",
            "services": [
              "Validation d’idées",
              "Prototypes et MVP",
              "Conception de produits",
              "Nos propres produits numériques",
              "Accompagnement au lancement",
              "Croissance des produits"
            ]
          }
        ]
      },
      "industries": {
        "title": "Les secteurs que nous servons",
        "intro": "Chaque secteur travaille à sa façon. Nous partons de la vôtre.",
        "link": "Voir les secteurs",
        "items": [
          {
            "key": "retail",
            "name": "Commerce et distribution"
          },
          {
            "key": "hospitality",
            "name": "Hôtellerie et restauration"
          },
          {
            "key": "education",
            "name": "Éducation"
          },
          {
            "key": "construction",
            "name": "Construction"
          },
          {
            "key": "media",
            "name": "Médias"
          }
        ],
        "other": {
          "name": "Autres secteurs"
        }
      },
      "work": {
        "title": "Réalisations choisies",
        "count": "Projets",
        "link": "Voir nos réalisations",
        "items": [
          {
            "title": "YamoVite",
            "category": "Plateforme de restauration · produit TSGP",
            "description": "Les clients scannent un code QR à leur table pour commander ou appeler un serveur. Le restaurant continue de prendre les commandes sans internet.",
            "outcome": "En cours de développement"
          },
          {
            "title": "Système de vente et de stock",
            "category": "Commerce · Hors ligne d’abord",
            "description": "Une vue unique du stock, des ventes, des transferts et du crédit client entre un entrepôt et trois boutiques.",
            "outcome": "En cours de développement"
          },
          {
            "title": "Boutique en ligne de pièces auto",
            "category": "E-commerce · Automobile",
            "description": "Un catalogue en ligne de pièces et moteurs neufs et d’occasion, avec commandes, rendez-vous à l’atelier et alertes WhatsApp.",
            "outcome": "En cours de développement"
          }
        ]
      },
      "why": {
        "title": "Pourquoi TSGP",
        "items": [
          {
            "title": "Fiabilité",
            "text": "Nous testons nos logiciels avant que vous en dépendiez."
          },
          {
            "title": "Sécurité",
            "text": "La protection de vos données fait partie de la conception dès le premier jour."
          },
          {
            "title": "Hors ligne d’abord",
            "text": "Nous pouvons créer des outils qui continuent de fonctionner sans internet."
          },
          {
            "title": "Ancrage local",
            "text": "Nous concevons pour la manière dont les entreprises travaillent au Cameroun."
          }
        ]
      },
      "contact": {
        "title": "Apportez-nous un problème. Voyons ensemble ce que vaut sa résolution.",
        "button": "Contactez-nous"
      }
    },
    whatWeDoPage: {
      "title": "Deux façons de créer de la valeur",
      "intro": "Nous résolvons les problèmes des organisations et nous créons nos propres produits.",
      "included": "Ce qui est inclus",
      "example": "L’une de nos ventures",
      "process": {
        "title": "Notre méthode",
        "steps": [
          {
            "title": "Comprendre",
            "text": "Nous écoutons et étudions votre façon de travailler."
          },
          {
            "title": "Concevoir",
            "text": "Nous convenons de la solution, du périmètre et du budget avant de développer."
          },
          {
            "title": "Développer",
            "text": "Nous livrons par étapes, pour que vous puissiez suivre et réagir tôt."
          },
          {
            "title": "Accompagner",
            "text": "Nous vous aidons au lancement, puis maintenons la solution."
          }
        ]
      }
    },
    industriesPage: {
      "title": "Pensé pour la façon dont votre secteur travaille",
      "intro": "Choisissez votre secteur pour voir comment nous pouvons vous aider.",
      "seeWork": "Voir nos réalisations",
      "discuss": "Parler de votre projet",
      "texts": {
        "retail": "Les commerces et distributeurs doivent savoir ce qui est en stock, ce qui a été vendu et qui doit encore de l’argent. Nous créons des outils qui le montrent sur tous les sites, même sans internet.",
        "hospitality": "Les restaurants ont besoin que les commandes arrivent vite et sans erreur à l’équipe. Nous créons des outils de commande et de service qui fonctionnent pendant les coupures.",
        "education": "Les écoles et centres de formation doivent être trouvés et informer clairement. Nous créons des sites et des outils numériques pour les inscriptions et l’administration.",
        "construction": "Les équipes du bâtiment doivent suivre les chantiers, les matériaux et les personnes. Nous créons des outils qui réunissent ces informations.",
        "media": "Les médias doivent publier de façon fiable et toucher leurs lecteurs sur téléphone. Nous créons des plateformes de publication simples à gérer."
      }
    },
    ourWorkPage: {
      "heading": "Vos problèmes, résolus.",
      "text": "Chaque projet part d’un besoin réel. Voici ce que nous avons livré et ce que nous construisons.",
      "button": "Nos services",
      "label": "Tous les projets",
      "title": "Découvrez nos projets",
      "note": "Des projets livrés et des produits en cours, dans les secteurs que nous servons.",
      "filters": {
        "all": "Tous",
        "education": "Éducation",
        "hospitality": "Restauration",
        "retail": "Commerce",
        "automotive": "Automobile"
      },
      "discuss": "Parler d’un projet similaire"
    },
    insightsPage: {
      "title": "Nos idées sur la technologie d’entreprise",
      "intro": "Articles et analyses techniques issus de notre travail d’ingénierie.",
      "series": "Cahiers d’ingénierie",
      "read": "Lire l’article",
      "back": "Tous les articles"
    },
    aboutPage: {
      "side": "Yaoundé, Cameroun",
      "hello": "Bonjour",
      "subtitle": "— Nous sommes TSGP, une équipe qui crée des technologies pour les vrais besoins des entreprises.",
      "scroll": "Défiler",
      "statProjects": "Projets livrés ou en cours",
      "statBranches": "Branches : Conseil et Ventures",
      "title": "À propos",
      "text": "TSGP General Solutions Corporation transforme les problèmes quotidiens des entreprises en logiciels sécurisés, fiables et simples à utiliser.",
      "cardLabel": "Projets, chacun né d’un besoin réel",
      "points": [
        "Nous étudions votre façon de travailler avant de proposer une solution.",
        "Nous concevons pour les réalités locales, y compris un internet instable."
      ],
      "mission": {
        "title": "Notre mission",
        "text": "Donner aux organisations une technologie fiable qui les aide à mieux travailler et à grandir en confiance."
      },
      "vision": {
        "title": "Notre vision",
        "text": "Un Cameroun, et une Afrique, où les entreprises s’appuient sur une technologie solide, pensée pour leur réalité."
      },
      "valuesTitle": "Nos valeurs",
      "values": [
        {
          "title": "Fiabilité",
          "text": "Nous créons des outils sur lesquels on peut compter."
        },
        {
          "title": "Sécurité",
          "text": "Nous protégeons les données qu’on nous confie."
        },
        {
          "title": "Simplicité",
          "text": "Un bon outil se comprend facilement."
        },
        {
          "title": "Honnêteté",
          "text": "Nous disons ce que nous pouvons faire, et ce que nous ne pouvons pas."
        }
      ],
      "teamTitle": "Notre équipe",
      "teamText": "Les personnes derrière le travail.",
      "leadersTitle": "Direction"
    },
    contactPage: {
      "title": "Parlons de votre projet",
      "intro": "Choisissez le type de demande, puis présentez-vous en quelques mots.",
      "choose": "Quel est l’objet de votre demande ?",
      "types": {
        "consulting": {
          "name": "Conseil",
          "text": "Un problème à résoudre pour votre organisation."
        },
        "product": {
          "name": "Produit",
          "text": "Des questions sur l’un de nos produits."
        },
        "partnership": {
          "name": "Partenariat",
          "text": "Travailler ou construire ensemble."
        },
        "general": {
          "name": "Général",
          "text": "Tout autre sujet."
        }
      },
      "organization": "Organisation",
      "optional": "facultatif",
      "name": "Nom complet",
      "sendEmail": "Envoyer par email",
      "sendWhatsapp": "Envoyer sur WhatsApp",
      "hint": "Votre messagerie ou WhatsApp s’ouvre avec votre message prêt. Appuyez sur envoyer.",
      "interests": {
        "product": [
          "YamoVite",
          "Système de vente et de stock",
          "Un autre produit"
        ],
        "partnership": [
          "Partenariat technologique",
          "Partenariat commercial",
          "Idée de venture",
          "Autre"
        ],
        "general": [
          "Question sur TSGP",
          "Carrières",
          "Autre"
        ]
      }
    },
    hero: {
      title: 'Une technologie conçue pour la manière dont les entreprises devraient fonctionner.',
      subtitle: 'CONSEIL · VENTURES · TECHNOLOGIE',
      description: 'Nous concevons et livrons des logiciels fiables, des systèmes numériques et des solutions technologiques qui aident les organisations à mieux fonctionner, à s’adapter plus vite et à grandir en toute confiance.',
      primaryCta: 'Découvrir notre offre',
      secondaryCta: 'Parler d’un projet',
    },
    about: {
      label: 'À propos de nous',
      title: 'L’excellence au cœur de chaque projet',
      text:
        'Nous sommes une entreprise technologique passionnée par la création de solutions numériques modernes. De l’idée au déploiement, nous concevons des produits rapides, élégants et évolutifs, guidés par la qualité et l’innovation.',
      founders: 'Fondateurs',
      cta: 'Nous contacter',
      imageAlt: 'Équipe tech en collaboration',
      stats: [
        'Satisfaction client',
        'Projets réussis',
        'Développeurs experts',
        'Années d’expérience',
      ],
      teamLabel: 'L’équipe',
      teamTitle: 'Les esprits derrière le travail',
      teamSubtitle: 'Deux bâtisseurs, une vision, créer des expériences numériques utiles.',
      roles: {
        ceo: 'Directeur général',
        cto: 'Directeur technique',
      },
    },
    services: {
      label: 'Nos services',
      title: 'Solutions technologiques complètes',
      subtitle:
        'Nous trouvons et déployons des solutions logicielles sécurisées pour simplifier le travail et améliorer la performance des entreprises, pour un Cameroun meilleur.',
      cards: [
        {
          title: 'Solutions logicielles sécurisées',
          description:
            'Nous développons et déployons des logiciels robustes et sécurisés pour protéger vos données et rendre vos opérations plus efficaces.',
        },
        {
          title: 'Transformation digitale',
          description:
            'Un accompagnement complet des PME vers le numérique, de l’automatisation des processus à la modernisation des systèmes existants.',
        },
        {
          title: 'Performance et analyse',
          description:
            'Des tableaux de bord et outils d’analyse pour mesurer, suivre et améliorer vos services et votre production en temps réel.',
        },
        {
          title: 'Support et maintenance',
          description:
            'Une assistance technique continue, des mises à jour régulières et un support réactif pour garantir la disponibilité de vos solutions.',
        },
      ],
    },
    solutions: {
      title: 'Solutions que nous proposons',
      subtitle:
        'Des solutions logicielles sécurisées et innovantes pour améliorer la performance des PME dans la production et les services.',
      readMore: 'Lire plus',
      menu: {
        software: 'Solutions logicielles',
        digital: 'Transformation digitale',
        analytics: 'Analyse',
        integration: 'Intégration',
        support: 'Support',
        consulting: 'Conseil IT',
      },
      details: {
        software: {
          title: 'Solutions logicielles sécurisées',
          description:
            'Nous développons et déployons des systèmes logiciels sécurisés adaptés à vos besoins. Nos solutions protègent vos données, simplifient vos flux de travail et aident vos équipes à être plus performantes.',
          services: [
            'Développement logiciel sur mesure',
            'Audit de sécurité',
            'Développement et intégration API',
            'Applications cloud',
            'Architecture de base de données',
            'Tests logiciels et assurance qualité',
          ],
        },
        digital: {
          title: 'Transformation digitale',
          description:
            'Nous accompagnons les PME à chaque étape de leur parcours numérique, de la stratégie au déploiement complet.',
          services: [
            'Automatisation des processus',
            'Modernisation des systèmes existants',
            'Digitalisation des flux de travail',
            'Déploiement ERP et CRM',
            'Accompagnement au changement',
            'Formation numérique des employés',
          ],
        },
        analytics: {
          title: 'Performance et analyse',
          description:
            'Transformez vos données en informations utiles grâce à des tableaux de bord et rapports en temps réel.',
          services: [
            'Conception de tableaux de bord KPI',
            'Rapports en temps réel',
            'Mise en place de pipelines de données',
            'Outils de business intelligence',
            'Analyse prédictive',
            'Intégration Excel et BI',
          ],
        },
        integration: {
          title: 'Intégration de systèmes',
          description:
            'Nous connectons vos outils, plateformes et logiciels existants dans un écosystème cohérent.',
          services: [
            'Intégrations API et services tiers',
            'Connexion ERP et CRM',
            'Synchronisation multiplateforme',
            'Migration de données',
            'Orchestration de systèmes',
            'Tests d’intégration',
          ],
        },
        support: {
          title: 'Support et maintenance',
          description:
            'Notre équipe garde vos logiciels disponibles, sécurisés et à jour grâce au suivi, à l’assistance rapide et à la maintenance régulière.',
          services: [
            'Support technique 24/7',
            'Correction de bugs et patchs',
            'Surveillance de l’état du système',
            'Mises à jour logicielles',
            'Support utilisateur',
            'Gestion des incidents',
          ],
        },
        consulting: {
          title: 'Stratégie et conseil IT',
          description:
            'Nos experts vous aident à analyser votre environnement IT et à construire une feuille de route adaptée à vos objectifs et à votre budget.',
          services: [
            'Analyse des besoins IT',
            'Feuille de route technologique',
            'Optimisation du budget',
            'Choix des fournisseurs',
            'Revue des risques et conformité',
            'Planification de stratégie digitale',
          ],
        },
      },
    },
    features: {
      label: 'Pourquoi nous choisir',
      title: 'L’innovation au service de chaque structure.',
      items: [
        {
          title: 'Qualité garantie',
          description:
            'Nous concevons chaque produit avec précision, avec des tests, des revues de code et un contrôle qualité attentif.',
        },
        {
          title: 'Livraison à temps',
          description:
            'Nous travaillons avec des étapes claires afin que vous sachiez toujours où en est votre produit.',
        },
        {
          title: 'Équipe experte',
          description:
            'Nos ingénieurs, designers et stratèges produit apportent une expertise moderne pour créer des solutions à fort impact.',
        },
      ],
    },
    projects: {
      label: 'Nos réalisations',
      title: 'Découvrez nos projets',
      subtitle:
        'De l’idée au déploiement, nous construisons des produits numériques utiles. Voici ce que nous avons déjà livré.',
      items: [
        {
          title: 'New World Technology',
          category: 'Développement web',
          description:
            'Un site web complet pour un centre de formation professionnelle spécialisé en technologies, électricité et solaire.',
          outcome: 'Livré dans les délais.',
        },
      ],
    },
    testimonials: {
      heading: 'La parole à nos clients',
      label: 'Témoignages',
      titleLine1: 'Fondé sur la confiance, prouvé',
      titleLine2: 'par les résultats',
      description:
        'Découvrez l’avis de clients satisfaits qui ont bénéficié de la qualité et du professionnalisme de notre travail.',
      cta: 'Travailler avec nous',
      imageAlt: 'Professionnels en collaboration',
      previous: 'Témoignage précédent',
      next: 'Témoignage suivant',
      items: [
        {
          text:
            'Travailler avec cette équipe a été une excellente expérience du début à la fin. Le site web de notre école a été livré à temps, comme promis, avec une qualité supérieure à nos attentes.',
          authorName: 'Fondateur',
          authorRole: 'Fondateur, New World Technology Vocational Training',
        },
      ],
    },
    faq: {
      title: 'Des questions ? Nous avons les réponses',
      subtitle:
        'De la planification au déploiement, nous répondons aux questions les plus fréquentes pour vous aider à décider.',
      items: [
        {
          question: 'Combien de temps dure généralement un projet logiciel ?',
          answer:
            'La durée dépend de la taille et de la complexité. Un site simple peut prendre quelques semaines, tandis qu’une plateforme plus large peut prendre plusieurs mois.',
        },
        {
          question: 'Aidez-vous les entreprises à définir leurs besoins ?',
          answer:
            'Oui. Nous vous aidons à clarifier vos objectifs, choisir la bonne technologie et préparer une feuille de route pratique.',
        },
        {
          question: 'Quelles technologies utilisez-vous ?',
          answer:
            'Nous choisissons les technologies selon les besoins du projet, avec priorité à la sécurité, la performance et la maintenance.',
        },
        {
          question: 'Puis-je demander des changements après le début du développement ?',
          answer:
            'Oui. Nous analysons chaque changement avec vous et expliquons son impact sur le délai, le budget et le périmètre technique.',
        },
        {
          question: 'Combien coûtera mon projet ?',
          answer:
            'Le coût dépend des fonctionnalités, de la complexité, des intégrations et du délai. Nous proposons un devis transparent après analyse.',
        },
      ],
    },
    contact: {
      title: 'Contactez-nous',
      subtitle:
        'Obtenez plus d’informations sur nos services. Nous sommes là pour vous accompagner dans le développement de votre projet.',
      formTitle: 'Demande de projet',
      fields: {
        firstName: 'Prénom',
        lastName: 'Nom',
        email: 'Email',
        phone: 'Téléphone',
        interest: 'Domaine d’intérêt',
        message: 'Message',
      },
      placeholders: {
        firstName: 'Votre prénom',
        lastName: 'Votre nom',
        email: 'votre@email.com',
        phone: '+237 XXX XXX XXX',
        interest: 'Sélectionnez un domaine',
        message: 'Parlez-nous de votre projet ...',
      },
      options: {
        software: 'Développement logiciel',
        stock: 'Gestion de stock',
        education: 'Éducation',
        construction: 'Construction',
        all: 'Tous les domaines',
      },
      submit: 'Envoyer la demande',
      infoTitle: 'Informations de contact',
      address: 'Adresse',
      addressLines: ['Yaoundé, Région du Centre', 'Cameroun'],
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      hours: 'Heures d’ouverture',
      hoursLines: ['Lun - Ven : 8h00 - 17h00', 'Sam : 8h00 - 13h00'],
      ctaTitle: 'Prêt à travailler avec nous ?',
      ctaText:
        'Présentez-nous votre idée et bénéficiez de notre expertise, de nos ressources et de notre réseau de soutien.',
      ctaButton: 'En savoir plus',
    },
    cta: {
      title: 'Prêt à construire votre projet numérique ?',
      description:
        'Transformons votre vision en réalité. Notre équipe est prête à discuter de vos besoins et à proposer une solution complète.',
      button: 'Obtenir un devis gratuit',
    },
    footer: {
      description:
        'Nous transformons les idées en réalité grâce à des solutions numériques sécurisées et un engagement fort pour la qualité.',
      quickLinks: 'Liens rapides',
      contactInfo: 'Contact',
      followUs: 'Suivez-nous',
      rights: 'Tous droits réservés.',
    },
  },
} as const

export type Translations = typeof translations[Language]