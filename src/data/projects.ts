export interface Project {
    slug: string
    title: string
    shortDescription: string
    longDescription: string
    role: string
    stack: string[]
    images: string[]
    video?: string
    github?: string
    link?: string
    date?: string
    status?: "Terminé" | "En cours" | "En pause"
    duration?: string
    contributors?: { name: string; github: string }[]
    technicalDetails?: string
    featured?: boolean
    carouselScale?: number
    carouselAspectRatio?: string
}

export const projects: Project[] = [
    {
        slug: "synk",
        title: "SYNK",
        shortDescription: "Écosystème Fullstack : Application mobile & Infrastructure SaaS pour studios.",
        longDescription: "SYNK est une plateforme bilatérale connectant artistes et studios de musique. L'écosystème intègre une application mobile 'Dual-Experience' (Artiste/Studio) et un backend robuste automatisé. Le mode studio fonctionne comme un véritable outil SaaS pour piloter le planning, les revenus et les réservations en temps réel. L'infrastructure assure une gestion fluide des paiements et une automatisation complète des tâches administratives via un moteur de cron dédié.",
        role: "Lead Fullstack Developer",
        stack: ["React Native", "Expo", "Node.js", "Express", "TypeScript", "Supabase", "Stripe Connect", "Docker", "node-cron", "Resend", "Google Maps SDK"],
        images: ["/images/synk-1.png", "/images/synk-2.svg", "/images/synk-3.svg", "/images/synk-4.svg", "/images/synk-5.svg", "/images/synk-6.svg", "/images/synk-7.svg"],
        github: "https://github.com/Walson-A",
        link: "https://synk-app.com",
        date: "2025-12",
        duration: "3 mois",
        status: "Terminé",
        featured: true,
        carouselScale: 1.4,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
        ],
        technicalDetails: "1. **Architecture Dual-App** : Gestion des interfaces Artiste et Studio via des groupes de routes Expo au sein d'un seul binaire.\n2. **Moteur d'Automatisation (Cron)** : Système backend gérant le nettoyage des réservations fantômes, la libération des slots expirés et l'envoi de rappels push prédictifs.\n3. **Fintech & Stripe Connect** : Onboarding financier intégré et gestion des flux de reversements automatisés avec vérification de signature via webhooks.\n4. **Moteur de Recherche Maps** : Carte interactive haute performance avec clustering pour une navigation fluide sur des centaines de marqueurs.\n5. **Infrastructure Docker** : Déploiement containerisé sur VPS personnel avec pipeline multi-stage pour une performance optimale.",
    },
    {
        slug: "atlas",
        title: "Atlas",
        shortDescription: "Assistant vocal IA hybride local/cloud avec moteur de mémoire Rust et streaming audio natif.",
        longDescription: "Atlas est un assistant vocal IA, conçu avec une architecture hybride. Il combine la réactivité du local pour la détection de mots-clés et le traitement de la mémoire sémantique/épisodique (via un moteur performant en Rust), avec la puissance de Gemini Live pour une expérience conversationnelle fluide en streaming audio natif.\n\nS'affranchissant des écosystèmes fermés, il orchestre un pipeline audio complexe via le protocole MCP, permettant une interaction naturelle (barge-in, contexte) et une extensibilité infinie grâce aux function tools. Atlas agit comme une véritable intelligence ambiante, connectée à la domotique et aux fonctionnalités système du PC.",
        role: "Architecte Système & Développeur Fullstack",
        stack: ["Python", "Rust", "IA", "MCP", "LLMs", "Gemini Live", "WebSockets"],
        images: ["/images/atlas-1.png"], // Placeholder
        github: "https://github.com/Walson-A",
        date: "2025-07",
        duration: "Projet long terme",
        status: "En cours",
        featured: true,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
        ],
        technicalDetails: "1. **Architecture Hybride** : Orchestration Python pilotant un moteur de mémoire Rust et un client Gemini Live pour le streaming audio natif.\n2. **Moteur Rust & MCP** : Gestion de la mémoire long terme (vectorielle et relationnelle) et exposition des capacités via le protocole Model Context Protocol (MCP).\n3. **Native Audio Streaming** : Utilisation des capacités multimodales de Gemini pour réduire la latence et permettre des interruptions naturelles (Barge-in).\n4. **Pipeline Audio Local** : Détection de hotword (Porcupine) et VAD traités en local avant l'activation de la session LLM.\n5. **Tool Orchestration** : Système extensible d'outils (function calling) permettant à Atlas d'interagir avec le système de fichiers, le navigateur et la domotique.",
    },
    {
        slug: "passer",
        title: "Passer",
        shortDescription: "Pont fluide entre iPhone et PC pour le partage de presse-papiers et de fichiers.",
        longDescription: "Passer est un utilitaire ultra-rapide conçu pour combler le fossé entre Windows et iOS. Il permet une synchronisation instantanée du flux de travail à travers les appareils, sans passer par le cloud.\n\nL'application tire parti des Raccourcis iOS pour offrir une expérience profondément intégrée : envoi de presse-papiers, de fichiers ou de photos d'un simple geste. Elle inclut également 'Passer Space', un serveur WebDAV local transformant le PC en un lecteur partagé sans fil pour l'iPhone.",
        role: "Créateur & Développeur Principal",
        stack: ["Rust", "Tauri", "React", "TypeScript", "TailwindCSS"],
        images: ["/images/passer-1.png", "/images/passer-2.png"],
        github: "https://github.com/Walson-A/Passer",
        date: "2025-11",
        duration: "En cours",
        status: "En cours",
        featured: true,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
        ],
        technicalDetails: "Développé avec Tauri v2 pour une performance native et une empreinte mémoire minime. Le backend en Rust gère les interactions système bas niveau et le serveur WebDAV (Axum), tandis que le frontend en React offre une interface 'Glassmorphism' moderne. L'intégration iOS repose sur des Raccourcis personnalisés communiquant via une API REST locale.",
    },
    {
        slug: "synk-web",
        title: "SYNK Website",
        shortDescription: "Landing page premium et interface d'administration SaaS pour l'écosystème SYNK.",
        longDescription: "Plateforme web complète assurant la présence digitale de SYNK et la gestion opérationnelle de l'écosystème. Elle combine une landing page orientée conversion avec un CRM administratif puissant permettant le pilotage des studios, le suivi commercial (prospecting) et la modération des contenus. Le système intègre un wizard d'onboarding studio complexe orchestrant les vérifications de conformité et l'enrôlement Stripe Connect.",
        role: "Lead Fullstack Developer",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Stripe Connect", "Next-Intl"],
        images: ["/images/synkweb-1.png", "/images/synkweb-2.png", "/images/synkweb-3.png", "/images/synkweb-4.png", "/images/synkweb-5.png"],
        github: "https://github.com/Walson-A",
        link: "https://synk-app.com",
        date: "2026-02",
        duration: "1 mois",
        status: "Terminé",
        featured: true,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
        ],
        technicalDetails: "Architecture Next.js 'App Router' utilisant les serveurs components pour l'optimisation SEO de la landing page et le mode 'Client Side' pour l'interactivité du CRM. Le module de prospection inclut un système de gestion de pipeline commercial avec relances automatisées. L'onboarding studio gère la compression d'images côté client (WebP) et une intégration profonde avec l'API Stripe pour la gestion des comptes Treasury et Connect."
    },
    {
        slug: "stickhunt",
        title: "StickHunt",
        shortDescription: "Jeu multijoueur 3D type 'Prop Hunt' développé sous Unity.",
        longDescription: "StickHunt est un jeu multijoueur compétitif en 3D reprenant le concept populaire du 'Prop Hunt'. Les joueurs sont divisés en deux équipes : les 'Props', qui doivent se fondre dans le décor en imitant des objets physiques, et les 'Hunters', chargés de les débusquer avant la fin du temps imparti.\n\nInspiré par la physique décalée de Human Fall Flat et la tension de Dead by Daylight, le jeu propose une direction artistique unique et un gameplay émergent riche. Ce projet d'envergure a nécessité une gestion complexe du réseau pour synchroniser les états des joueurs et des objets en temps réel, tout en assurant une expérience fluide et immersive.",
        role: "Gameplay Developer & Sound Designer",
        stack: ["Unity", "C#"],
        images: ["/images/stickhunt-1.png", "/images/stickhunt-2.png", "/images/stickhunt-3.png", "/images/stickhunt-4.png", "/images/stickhunt-5.png", "/images/stickhunt-6.png", "/images/stickhunt-7.png"],  // Placeholder
        video: "https://www.youtube.com/watch?v=8nj42coQlKY",
        github: "https://github.com/Triple-III/StickHunt",
        link: "https://triple-iii.github.io/website/",
        date: "2023",
        duration: "10 mois",
        status: "Terminé",
        featured: true,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
            { name: "Mathéo Chahwan", github: "https://github.com/capritkt" },
            { name: "Nicolas Lefevre Pontalis", github: "https://github.com/NicoLP04" },
            { name: "Lucas Peres", github: "https://github.com/xNarius" },
        ],
        technicalDetails: "Le développement multijoueur sous Unity a imposé un changement de paradigme complet par rapport au développement solo. La gestion de la réplication réseau, de la latence et de la synchronisation des objets physiques a été au cœur des défis techniques. L'architecture repose sur une séparation stricte entre la logique client (UI, sons, input) et la logique serveur (état du jeu, validation).",
    },
    {
        slug: "ocr-wss",
        title: "OCR Word Search Solver",
        shortDescription: "Pipeline OCR complet pour résoudre des mots cachés depuis une image.",
        longDescription: "OCR WSS est un logiciel capable de résoudre automatiquement des grilles de mots cachés à partir d'une simple photo. Développé en C, il intègre une interface graphique GTK+ 3 et un réseau de neurones (MLP) fait maison pour la reconnaissance optique.\n\nLe logiciel guide l'utilisateur à travers un pipeline de traitement complet : du prétraitement de l'image (niveaux de gris, réduction de bruit) à la résolution algorithmique, en passant par la segmentation précise de la grille via détection de blobs et projections d'histogrammes.",
        role: "Développeur C & Computer Vision",
        stack: ["C", "GTK+ 3", "SDL2", "Neural Networks", "Image Processing"],
        images: [
            "/images/ocr-wss-1.png",
            "/images/ocr-wss-2.png",
            "/images/ocr-wss-3.png",
            "/images/ocr-wss-4.png",
            "/images/ocr-wss-5.png",
            "/images/ocr-wss-6.png",
            "/images/ocr-wss-7.png"
        ],
        github: "https://github.com/Walson-A",
        date: "2024",
        duration: "4 mois",
        status: "Terminé",
        featured: true,
        contributors: [
            { name: "Walson Argan René", github: "https://github.com/Walson-A" },
            { name: "Baptiste De Sousa", github: "" },
        ],
        technicalDetails: "L'implémentation repose sur un pipeline strict : \n1. Prétraitement (Greyscale, Binarisation, RLSA). \n2. Segmentation de la grille par détection de blobs et filtrage médian. \n3. Extraction des lettres par profils de projection. \n4. OCR via un MLP (48x48 input) entraîné from scratch. \n5. Résolution par Backtracking.",
    },
    {
        slug: "portfolio",
        title: "Portfolio Personnel",
        shortDescription: "Vitrine interactive moderne présentant mon parcours et mes projets.",
        longDescription: "Ce portfolio est une application web moderne conçue pour offrir une expérience utilisateur immersive et fluide. Il met en avant mes compétences techniques et créatives à travers une interface soignée, des animations subtiles et une navigation intuitive. \n\nAu-delà de la simple présentation, ce projet sert de terrain d'expérimentation pour les dernières technologies du web moderne (Next.js 14, Server Components, Framer Motion). Il intègre un système de gestion de contenu dynamique pour les projets, une optimisation poussée pour le référencement et les performances et un chatbot IA avec un RAG et un contexte personnalisé pour fournir des réponses pertinentes et engageantes.",
        role: "Développeur Fullstack & UI/UX Designer",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
        images: [
            "/images/portfolio-1.png",
            "/images/portfolio-2.png",
            "/images/portfolio-3.png",
            "/images/portfolio-4.png",
            "/images/portfolio-5.png",
            "/images/portfolio-6.png"
        ],
        github: "https://github.com/Walson-A/portfolio",
        link: "https://portfoliodeploy-iota.vercel.app/",
        contributors: [
            { name: "Walson René", github: "https://github.com/Walson-A" }
        ],
        date: "2025",
        duration: "1 mois",
        status: "Terminé",
        featured: true,
        technicalDetails: "L'architecture est basée sur Next.js App Router pour tirer parti du rendu serveur (RSC) et optimiser le First Contentful Paint. L'utilisation intensive de Framer Motion permet des transitions fluides entre les pages et des micro-interactions engageantes sans compromettre les performances (Core Web Vitals).",
    }
]
