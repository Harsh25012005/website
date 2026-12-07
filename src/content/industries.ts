import { localized } from './types'
import type { IndustryPage } from './types'

/**
 * Industry-specific landing pages (/industries/[slug]).
 *
 * Each page targets a commercial keyword cluster (SaaS, Healthcare, eCommerce, EdTech)
 * positioned for a solo specialist. The copy references real delivered workflows
 * (including Harsh's OPD Management System and SaaS dashboards) and links
 * to concrete case studies and services.
 */
export const industries: IndustryPage[] = [
  {
    slug: 'saas-ui-ux-design-india',
    title: localized({
      en: 'SaaS UI/UX design India',
      es: 'Diseño UI/UX SaaS en India',
      fr: 'Design UI/UX SaaS en Inde',
    }),
    metaTitle: 'SaaS UI/UX Design in India | Harsh Vaghela',
    metaDescription:
      'Freelance SaaS UI/UX design in India. I design intuitive workflows, subscription dashboards, and user onboarding for B2B SaaS apps. Email me your project.',
    keywords: [
      'SaaS UI/UX design India',
      'SaaS product designer India',
      'B2B SaaS dashboard design',
      'software interface designer',
      'SaaS UX consultant India',
    ],
    heading: localized({
      en: 'SaaS UI/UX design in India for scalable software products',
      es: 'Diseño UI/UX de SaaS en India para productos de software escalables',
      fr: 'Design UI/UX SaaS en Inde pour produits logiciels évolutifs',
    }),
    intro: localized({
      en: 'I design intuitive SaaS dashboards, multi-tenant workflows, and conversion-tested user onboarding for software companies. Based in Ahmedabad, India, I collaborate directly with founders and product teams worldwide to turn complex B2B applications into clean, habit-forming software.',
      es: 'Diseño paneles SaaS intuitivos, flujos multiinquilino y onboarding optimizado para empresas de software. Desde Ahmedabad, India, colaboro directamente con fundadores de todo el mundo para transformar aplicaciones B2B complejas en interfaces limpias.',
      fr: 'Je conçois des tableaux de bord SaaS intuitifs, des flux multi-locataires et des parcours d’onboarding éprouvés. Basé à Ahmedabad, en Inde, je collabore directement avec des fondateurs du monde entier pour transformer des applications B2B complexes en interfaces claires.',
    }),
    sections: [
      {
        heading: localized({
          en: 'Who this is for: founders building high-retention software',
          es: 'Para quién es: fundadores que crean software de alta retención',
          fr: 'À qui s’adresse cette offre : fondateurs créant des logiciels à forte rétention',
        }),
        paragraphs: localized({
          en: [
            'This service is built for early-stage and scaling SaaS founders who have validated their core logic but suffer from user drop-off, complex configuration screens, or an interface that looks like an internal developer tool.',
            'Working with an independent designer means you bypass agency account managers. You speak directly to the person thinking through your user permissions, subscription tiers, and dashboard density.',
          ],
          es: [
            'Este servicio está pensado para fundadores de SaaS en fase inicial o crecimiento que han validado su lógica de negocio pero sufren abandono de usuarios o interfaces poco intuitivas.',
            'Trabajar con un diseñador independiente te permite evitar intermediarios de agencia y hablar directamente con quien diseña tus permisos, niveles de suscripción y densidad de datos.',
          ],
          fr: [
            'Ce service s’adresse aux fondateurs de SaaS en phase de lancement ou de croissance ayant validé leur proposition mais subissant des abandons d’utilisateurs ou des interfaces confuses.',
            'Travailler avec un designer indépendant évite les intermédiaires d’agence pour échanger directement avec la personne qui structure vos droits d’accès et vos tableaux de bord.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'What I deliver: production-ready SaaS architectures in Figma',
          es: 'Qué entrego: arquitecturas SaaS listas para producción en Figma',
          fr: 'Ce que je livre : architectures SaaS prêtes pour la production dans Figma',
        }),
        paragraphs: localized({
          en: [
            'I deliver comprehensive Figma design files containing your end-to-end user flows: signup, invite team members, role-based dashboards, settings, billing, and transactional email templates.',
            'Every screen is constructed with reusable components, autolayout, dark/light token modes, and documented states (loading skeletons, empty states, validation errors, and permission barriers) so your developers can build without guesswork.',
          ],
          es: [
            'Entrego archivos completos de Figma con flujos integrales: registro, invitación de equipos, paneles por roles, configuración, facturación y plantillas.',
            'Cada pantalla se construye con componentes reutilizables, autolayout, tokens y estados documentados (esqueletos de carga, estados vacíos, errores) para facilitar el desarrollo.',
          ],
          fr: [
            'Je livre des fichiers Figma complets couvrant l’ensemble de vos parcours : inscription, invitation de collaborateurs, tableaux de bord par rôle, facturation et réglages.',
            'Chaque écran est conçu avec des composants réutilisables, autolayout, tokens et états documentés (chargement, états vides, erreurs) pour un développement sans incertitude.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'My 4-step SaaS design process',
          es: 'Mi proceso de diseño SaaS en 4 pasos',
          fr: 'Mon processus de design SaaS en 4 étapes',
        }),
        paragraphs: localized({
          en: [
            '1. Discovery & Information Architecture: We map user personas, feature hierarchies, and core task completions to eliminate bloat before drawing a single screen.',
            '2. Wireframing & Task Flows: Rapid gray-box flows to test navigation patterns and dense data tables against real-world user scenarios.',
            '3. High-Fidelity UI & Component Library: Polished interface design with responsive layouts and atomic components tied to semantic design tokens.',
            '4. Interactive Prototype & Handoff: Clickable walkthroughs demonstrating filter interactions and modal states, paired with clear developer specs.',
          ],
          es: [
            '1. Descubrimiento y arquitectura de información: mapeamos usuarios y jerarquía de funciones para eliminar fricción antes de dibujar pantallas.',
            '2. Wireframing y flujos de tareas: flujos esquemáticos rápidos para probar navegación y tablas de datos en escenarios reales.',
            '3. UI de alta fidelidad y librería de componentes: interfaz pulida con layouts responsive y componentes atómicos basados en tokens.',
            '4. Prototipo interactivo y entrega: prototipos clicables que demuestran filtros y modales junto con especificaciones para desarrollo.',
          ],
          fr: [
            '1. Découverte et architecture de l’information : cartographie des parcours et hiérarchie des fonctionnalités pour supprimer toute friction.',
            '2. Wireframes et parcours de tâches : schémas rapides pour éprouver la navigation et les tables de données sur des cas réels.',
            '3. UI haute fidélité et bibliothèque de composants : interface soignée, responsive et composants atomiques reliés à des tokens sémantiques.',
            '4. Prototype interactif et livraison : démonstrations cliquables des interactions et spécifications claires pour les développeurs.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Tools and technical foundation',
          es: 'Herramientas y base técnica',
          fr: 'Outils et fondations techniques',
        }),
        paragraphs: localized({
          en: [
            'I design primarily in Figma using auto-layout, modern component properties, and variable tokens. Because I also write front-end code (Next.js, React, Tailwind CSS), my designs respect real CSS flexbox, grid, and container query constraints.',
          ],
          es: [
            'Diseño principalmente en Figma usando auto-layout, propiedades de componentes y variables. Como también desarrollo en front-end (Next.js, React, Tailwind CSS), mis diseños respetan la lógica real de CSS.',
          ],
          fr: [
            'Je conçois principalement dans Figma avec auto-layout, propriétés de composants et variables. Développant également le front-end (Next.js, React, Tailwind CSS), mes maquettes respectent les contraintes réelles du CSS.',
          ],
        }),
      },
    ],
    faqs: [
      {
        question: localized({
          en: 'Why hire a solo SaaS designer in India over an agency?',
          es: '¿Por qué contratar a un diseñador SaaS en India en vez de una agencia?',
          fr: 'Pourquoi faire appel à un designer SaaS indépendant en Inde plutôt qu’à une agence ?',
        }),
        answer: localized({
          en: 'You get senior-level attention on every screen without agency markups or junior handoffs. Communication is direct, agile, and aligned with your release sprints.',
          es: 'Obtienes dedicación sénior en cada pantalla sin sobrecostes de agencia ni intermediarios. La comunicación es directa y ágil con tus ciclos de desarrollo.',
          fr: 'Vous bénéficiez d’une attention senior sur chaque écran sans frais de structure d’agence. Les échanges sont directs et calés sur vos cycles de développement.',
        }),
      },
      {
        question: localized({
          en: 'How do you handle dense analytics and data visualization?',
          es: '¿Cómo abordas las analíticas densas y la visualización de datos?',
          fr: 'Comment traitez-vous les visualisations de données et métriques denses ?',
        }),
        answer: localized({
          en: 'I prioritize scannability: key metrics stay pinned above the fold, while data tables feature customizable column widths, sortable headers, search drawers, and explicit filter chips.',
          es: 'Priorizo la legibilidad: las métricas clave quedan visibles y las tablas de datos incluyen columnas ajustables, filtros claros y búsqueda accesible.',
          fr: 'Je privilégie la lisibilité : les indicateurs clés restent visibles en haut et les tables de données intègrent colonnes modulables, tri et filtres clairs.',
        }),
      },
      {
        question: localized({
          en: 'Can you implement the dashboard in React or Next.js?',
          es: '¿Puedes implementar el dashboard en React o Next.js?',
          fr: 'Pouvez-vous intégrer le tableau de bord en React ou Next.js ?',
        }),
        answer: localized({
          en: 'Yes. In addition to Figma design, I offer front-end builds in Next.js and Tailwind CSS, delivering accessible, modular React components ready to plug into your REST or GraphQL APIs.',
          es: 'Sí. Además de Figma, ofrezco maquetación front-end en Next.js y Tailwind CSS con componentes modulares listos para conectar a tus APIs.',
          fr: 'Oui. En plus de Figma, je propose l’intégration front-end en Next.js et Tailwind CSS avec des composants prêts à être reliés à vos API.',
        }),
      },
      {
        question: localized({
          en: 'What is the typical turnaround for a SaaS interface project?',
          es: '¿Cuál es el plazo habitual para un proyecto de interfaz SaaS?',
          fr: 'Quel est le délai habituel pour un projet d’interface SaaS ?',
        }),
        answer: localized({
          en: 'A standard multi-screen SaaS MVP or major dashboard overhaul typically takes 3 to 5 weeks from kickoff to final handoff, structured in weekly review milestones.',
          es: 'Un MVP SaaS estándar o un rediseño de panel suele requerir de 3 a 5 semanas desde el inicio hasta la entrega final, organizado en revisiones semanales.',
          fr: 'Un MVP SaaS multi-écrans ou une refonte majeure prend généralement 3 à 5 semaines du démarrage à la livraison, avec revues hebdomadaires.',
        }),
      },
      {
        question: localized({
          en: 'How do you manage timezone differences for remote international clients?',
          es: '¿Cómo gestionas la diferencia horaria con clientes internacionales?',
          fr: 'Comment gérez-vous le décalage horaire avec vos clients internationaux ?',
        }),
        answer: localized({
          en: 'Operating in IST provides direct working-hours overlap with Europe, the Middle East, and Asia-Pacific, alongside scheduled morning or evening sync windows for US founders.',
          es: 'El horario IST ofrece solapamiento con Europa, Oriente Medio y Asia, además de ventanas programadas para reuniones con clientes en Estados Unidos.',
          fr: 'Travailler sur le fuseau IST permet un chevauchement avec l’Europe, le Moyen-Orient et l’Asie, avec des créneaux planifiés pour les clients américains.',
        }),
      },
    ],
    relatedProjects: ['truefit', 'zenith', 'expenza'],
    relatedServices: ['saas-product-design', 'dashboard-ux-design', 'design-systems'],
  },
  {
    slug: 'healthcare-ux-design',
    title: localized({
      en: 'Healthcare UX design',
      es: 'Diseño UX para salud',
      fr: 'Design UX pour la santé',
    }),
    metaTitle: 'Healthcare UX Design & Clinic UI | Harsh Vaghela',
    metaDescription:
      'Human-centered healthcare UX design. Drawing from OPD Management System experience, I design accessible patient and doctor portals. Email me your project.',
    keywords: [
      'healthcare UX design',
      'clinic management UI',
      'OPD management system UI',
      'telehealth interface design',
      'medical software UX',
    ],
    heading: localized({
      en: 'Healthcare UX design for clinical workflows and patient care',
      es: 'Diseño UX para salud enfocado en flujos clínicos y atención al paciente',
      fr: 'Design UX de santé pour les flux cliniques et le parcours patient',
    }),
    intro: localized({
      en: 'Healthcare interfaces require extreme clarity and zero cognitive ambiguity. Drawing directly from hands-on work designing an Outpatient Department (OPD) Management System, I create interfaces that streamline doctor queues, simplify appointment triage, and make patient portals accessible to all.',
      es: 'Las interfaces médicas exigen máxima claridad y cero ambigüedad. Apoyándome en mi experiencia diseñando un sistema de gestión para consultas externas (OPD), creo interfaces que agilizan las colas médicas y facilitan el acceso al paciente.',
      fr: 'Les interfaces de santé exigent une clarté absolue et zéro ambiguïté. Fort de mon expérience sur la conception d’un système de gestion de consultations externes (OPD), je conçois des interfaces qui fluidifient le travail médical et simplifient l’accès patient.',
    }),
    sections: [
      {
        heading: localized({
          en: 'Lessons from building an OPD Management System',
          es: 'Aprendizajes del diseño de un sistema de gestión de consultas externas (OPD)',
          fr: 'Enseignements tirés de la conception d’un système de gestion OPD',
        }),
        paragraphs: localized({
          en: [
            'In clinical environments, every extra click or ambiguous icon slows down patient intake. My work on an OPD Management System focused on high-pressure touchpoints: rapid patient registration, token-based queue monitoring, prescription summaries, and doctor consultation notes.',
            'I bring those practical lessons into every healthcare project: high-contrast visual cues, keyboard-driven navigation for nurses and receptionists, and simple, calming layouts for patients viewing diagnostics.',
          ],
          es: [
            'En entornos clínicos, cada clic innecesario retrasa la atención. Mi trabajo en sistemas OPD se centró en registros rápidos de pacientes, colas con tokens y notas de consulta médica.',
            'Aplico estas lecciones prácticas en cada proyecto médico: contraste visual óptimo, atajos de teclado para el personal y pantallas tranquilizadoras para los pacientes.',
          ],
          fr: [
            'En milieu médical, chaque clic superflu ralentit la prise en charge. Mon travail sur un système OPD a ciblé les points critiques : enregistrement rapide, gestion de file par ticket et saisie d’ordonnance.',
            'J’applique ces enseignements concrets à chaque projet de santé : contrastes rigoureux, navigation au clavier pour le personnel et interface apaisante pour les patients.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'What I deliver for healthcare and health-tech teams',
          es: 'Qué entrego para equipos de salud y health-tech',
          fr: 'Ce que je livre pour les équipes de santé et health-tech',
        }),
        paragraphs: localized({
          en: [
            'Doctor & Staff Portals: Rapid patient search, visual appointment calendars, queue management, and Electronic Health Record (EHR) screens structured for scannability.',
            'Patient Apps: Accessible mobile and web flows for booking appointments, downloading lab reports, and tracking medication reminders.',
            'Design Systems: WCAG AA compliant color palettes (contrast ratio > 4.5:1), large touch targets, and typography tested for low-vision and elderly users.',
          ],
          es: [
            'Portales para personal médico: búsqueda rápida de historias, calendarios de citas, gestión de colas y pantallas estructuradas de historial médico.',
            'Apps para pacientes: flujos accesibles para reserva de citas, consulta de informes y recordatorios de medicación.',
            'Sistemas de diseño: paletas con contraste WCAG AA, áreas táctiles amplias y tipografía optimizada para lectura rápida.',
          ],
          fr: [
            'Portails pour le personnel médical : recherche rapide de dossiers, agendas de rendez-vous, gestion de files d’attente et fiches patients lisibles.',
            'Applications patients : parcours accessibles pour la prise de rendez-vous, le téléchargement de résultats et le suivi de traitement.',
            'Systèmes de design : contrastes conformes WCAG AA, zones tactiles généreuses et typographie adaptée à tous les profils.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'My 4-step healthcare UX workflow',
          es: 'Mi metodología de UX para salud en 4 fases',
          fr: 'Ma méthodologie UX pour la santé en 4 phases',
        }),
        paragraphs: localized({
          en: [
            '1. Clinical Workflow Mapping: Analyzing the operational journey between receptionist, nurse, physician, and patient.',
            '2. Low-Fidelity Wireframing: Validating data field priorities and error prevention mechanisms in low-fidelity layout blocks.',
            '3. Accessible Visual Design: Creating clear visual hierarchies with WCAG AA compliance and purposeful color semantics (urgent alerts vs. routine updates).',
            '4. Interactive Prototyping & Validation: Testing task completion speed and clarity with realistic clinical dummy data.',
          ],
          es: [
            '1. Mapeo de flujos clínicos: análisis del circuito entre recepción, enfermería, médicos y pacientes.',
            '2. Wireframes de baja fidelidad: validación de campos prioritarios y prevención de errores antes del diseño final.',
            '3. Diseño visual accesible: jerarquía nítida con contraste WCAG AA y semántica de color cuidada.',
            '4. Prototipado y validación: pruebas de velocidad y claridad con datos clínicos de prueba realistas.',
          ],
          fr: [
            '1. Cartographie des flux cliniques : analyse des interactions entre accueil, personnel soignant, médecins et patients.',
            '2. Wireframes basse fidélité : validation de la priorité des champs et de la prévention des erreurs.',
            '3. Design visuel accessible : hiérarchie limpide, conformité WCAG AA et sémantique visuelle maîtrisée.',
            '4. Prototypage et validation : vérification de la rapidité d’exécution sur des cas d’usage réalistes.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Tools and accessibility standards',
          es: 'Herramientas y normas de accesibilidad',
          fr: 'Outils et normes d’accessibilité',
        }),
        paragraphs: localized({
          en: [
            'All healthcare interfaces are designed in Figma with comprehensive design token variables. I strictly verify color contrast via Stark/WCAG plugins and structure layouts to facilitate screen-reader compatibility.',
          ],
          es: [
            'Todas las interfaces sanitarias se diseñan en Figma con variables de tokens. Valido estrictamente el contraste de color y facilito la compatibilidad con lectores de pantalla.',
          ],
          fr: [
            'Toutes les interfaces médicales sont conçues dans Figma avec des variables de tokens. Je valide rigoureusement les contrastes et structure les écrans pour les lecteurs d’écran.',
          ],
        }),
      },
    ],
    faqs: [
      {
        question: localized({
          en: 'How does your OPD Management System work apply to other clinical tools?',
          es: '¿Cómo se aplica tu experiencia en sistemas OPD a otras herramientas clínicas?',
          fr: 'Comment votre expérience sur le système OPD s’applique-t-elle à d’autres outils cliniques ?',
        }),
        answer: localized({
          en: 'It directly established how to design under time-critical constraints: fast keyboard entry, obvious confirmation dialogs for destructive actions, and clear patient queue states.',
          es: 'Aportó pautas claras para diseñar bajo presión: entrada rápida por teclado, confirmaciones claras para acciones críticas y visibilidad de colas.',
          fr: 'Elle a permis d’éprouver la conception sous contrainte de temps : saisie clavier rapide, confirmations explicites pour les actions sensibles et suivi limpide des files.',
        }),
      },
      {
        question: localized({
          en: 'Do you ensure medical accessibility and WCAG standards?',
          es: '¿Garantizas la accesibilidad médica y los estándares WCAG?',
          fr: 'Garantissez-vous l’accessibilité et les normes WCAG pour le médical ?',
        }),
        answer: localized({
          en: 'Yes. Every screen complies with WCAG 2.1 AA standards: minimum 4.5:1 text contrast, distinct interactive focus rings, legible type scales, and non-color-reliant error feedback.',
          es: 'Sí. Cada pantalla cumple las normas WCAG 2.1 AA: contraste mínimo 4.5:1, áreas interactivas claras y avisos de error independientes del color.',
          fr: 'Oui. Chaque écran respecte les critères WCAG 2.1 AA : contraste supérieur à 4.5:1, repères de focus visibles et alertes d’erreur non dépendantes de la couleur.',
        }),
      },
      {
        question: localized({
          en: 'Can you design for both desktop clinical workstations and mobile patient apps?',
          es: '¿Puedes diseñar tanto para puestos clínicos de escritorio como para apps móviles de pacientes?',
          fr: 'Pouvez-vous concevoir à la fois pour postes cliniques et applications mobiles patients ?',
        }),
        answer: localized({
          en: 'Yes. I design high-density multi-column desktop layouts for doctor consults, alongside thumb-friendly mobile responsive screens for patient portals.',
          es: 'Sí. Diseño pantallas de escritorio densas para consultas médicas y versiones móviles intuitivas para portales de pacientes.',
          fr: 'Oui. Je conçois des interfaces de bureau denses pour les médecins et des parcours mobiles adaptés au pouce pour les patients.',
        }),
      },
      {
        question: localized({
          en: 'Do you provide backend implementation or handle regulatory compliance?',
          es: '¿Realizas desarrollo back-end o gestión de cumplimiento normativo?',
          fr: 'Assurez-vous l’intégration back-end ou la conformité réglementaire ?',
        }),
        answer: localized({
          en: 'No. I focus purely on UI/UX product design and front-end interface engineering, collaborating closely with your medical compliance officers and backend engineers.',
          es: 'No. Me concentro en diseño de producto UI/UX y front-end, coordinándome con vuestros especialistas en cumplimiento y equipo técnico.',
          fr: 'Non. Je me concentre sur le design UI/UX et l’ingénierie front-end, en coordination avec vos responsables conformité et vos développeurs back-end.',
        }),
      },
      {
        question: localized({
          en: 'How do you handle patient data privacy in design prototypes?',
          es: '¿Cómo manejas la privacidad de datos de pacientes en los prototipos?',
          fr: 'Comment gérez-vous la confidentialité des données patients dans les maquettes ?',
        }),
        answer: localized({
          en: 'All design deliverables use strictly synthetic, anonymized dummy data, incorporating UI patterns for session timeouts, sensitive data masking, and granular access controls.',
          es: 'Todos los entregables emplean datos simulados y anonimizados, incorporando patrones para cierres de sesión y ocultación de datos sensibles.',
          fr: 'Tous les livrables utilisent exclusivement des données fictives et anonymisées, avec intégration des masquages d’informations sensibles.',
        }),
      },
    ],
    relatedProjects: ['zenith', 'cleaning-services-app'],
    relatedServices: ['saas-product-design', 'dashboard-ux-design', 'ux-audit'],
  },
  {
    slug: 'ecommerce-ux-design',
    title: localized({
      en: 'eCommerce UX design',
      es: 'Diseño UX para eCommerce',
      fr: 'Design UX pour le e-commerce',
    }),
    metaTitle: 'eCommerce UX Design & Checkout Flow | Harsh Vaghela',
    metaDescription:
      'Conversion-driven eCommerce UX design for web and mobile stores. I design clear navigation, catalog browsing, and seamless checkout. Email me your project.',
    keywords: [
      'ecommerce UX design',
      'checkout UX optimization',
      'product page UI design',
      'mobile commerce UX',
      'cart abandonment design',
    ],
    heading: localized({
      en: 'eCommerce UX design that reduces cart abandonment',
      es: 'Diseño UX para eCommerce que reduce el abandono del carrito',
      fr: 'Design UX e-commerce pour réduire l’abandon de panier',
    }),
    intro: localized({
      en: 'In online retail, small moments of hesitation cause abandoned carts. I design eCommerce user experiences that make product discovery intuitive, product details persuasive, and checkout frictionless across desktop and mobile devices.',
      es: 'En el comercio electrónico, cualquier duda provoca carritos abandonados. Diseño experiencias de eCommerce que facilitan descubrir productos y convierten el pago en un proceso fluido.',
      fr: 'Dans le commerce en ligne, la moindre hésitation entraîne l’abandon de panier. Je conçois des expériences e-commerce rendant la découverte fluide et le paiement sans friction sur tous les écrans.',
    }),
    sections: [
      {
        heading: localized({
          en: 'Solving the mobile conversion gap',
          es: 'Reduciendo la brecha de conversión en móviles',
          fr: 'Combler le décalage de conversion sur mobile',
        }),
        paragraphs: localized({
          en: [
            'Over 70% of retail visits happen on mobile devices, yet mobile conversion rates routinely lag behind desktop. The cause is usually cramped filters, hidden shipping estimates, and clunky checkout forms.',
            'I design mobile-first shopping experiences with sticky add-to-cart CTAs, bottom-sheet filter drawers, and one-tap payment integrations that allow shoppers to purchase without frustration.',
          ],
          es: [
            'Más del 70% del tráfico retail es móvil, pero sus tasas de conversión suelen ser inferiores por filtros incómodos y formularios complejos.',
            'Diseño tiendas mobile-first con botones de compra fijos, filtros accesibles y procesos de pago en un clic.',
          ],
          fr: [
            'Plus de 70% du trafic e-commerce provient du mobile, où les conversions restent souvent faibles à cause de filtres étroits et de formulaires laborieux.',
            'Je conçois des boutiques mobile-first avec bouton d’achat flottant, filtres ergonomiques et paiement simplifié.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Key deliverables for online stores',
          es: 'Entregables clave para tiendas online',
          fr: 'Livrables clés pour boutiques en ligne',
        }),
        paragraphs: localized({
          en: [
            'Category & Product Listing Pages (PLP): Faceted multi-tag filtering, sort options, and fast visual preview cards with clear price and discount tags.',
            'Product Detail Pages (PDP): High-res gallery sliders, size/variant selectors with real-time stock feedback, and prominent customer review blocks.',
            'Single-Page or Accordion Checkout: Distraction-free payment flows with auto-complete address fields, guest checkout, and transparent order summaries.',
          ],
          es: [
            'Páginas de catálogo (PLP): filtros multifaceta, ordenación rápida y tarjetas de producto con precios claros.',
            'Páginas de producto (PDP): galerías dinámicas, selectores de variantes con stock en tiempo real y opiniones destacadas.',
            'Proceso de pago optimizado: flujos sin distracciones con autocompletado de direcciones y resumen transparente.',
          ],
          fr: [
            'Pages catégories (PLP) : filtres par critères, options de tri et fiches produits avec affichage clair des prix.',
            'Fiches produits (PDP) : galeries soignées, sélecteurs de variantes avec état des stocks en direct et avis clients.',
            'Tunnel d’achat épuré : paiement sans distraction avec auto-complétion d’adresse et récapitulatif transparent.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'My 4-step eCommerce design methodology',
          es: 'Mi metodología de diseño eCommerce en 4 pasos',
          fr: 'Ma méthodologie de design e-commerce en 4 étapes',
        }),
        paragraphs: localized({
          en: [
            '1. Funnel Friction Audit: Analyzing where prospective buyers drop off during product discovery, cart review, and checkout.',
            '2. Wireframing & Checkout Architecture: Structuring intuitive navigation and step-by-step payment flows.',
            '3. Brand-Aligned High-Fidelity UI: Creating elegant product cards, micro-interactions, and clear typography in Figma.',
            '4. Token & Asset Handoff: Preparing responsive design specs for Shopify, Webflow, or custom Next.js builds.',
          ],
          es: [
            '1. Auditoría del embudo: análisis de puntos de fuga en catálogo, carrito y pasarela de pago.',
            '2. Wireframes de navegación y checkout: estructuración de pasos claros de compra.',
            '3. Diseño visual alineado con la marca: fichas elegantes y microinteracciones en Figma.',
            '4. Entrega de componentes y tokens: especificaciones preparadas para Shopify, Webflow o Next.js.',
          ],
          fr: [
            '1. Audit des frictions du tunnel : analyse des points d’abandon entre catalogue, panier et paiement.',
            '2. Wireframes de navigation et tunnel d’achat : structuration d’un parcours d’achat fluide.',
            '3. Design visuel aligné avec la marque : fiches soignées et micro-interactions dans Figma.',
            '4. Livraison des composants et tokens : spécifications prêtes pour Shopify, Webflow ou Next.js.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Tools and development alignment',
          es: 'Herramientas y alineación con desarrollo',
          fr: 'Outils et intégration avec le développement',
        }),
        paragraphs: localized({
          en: [
            'I use Figma to build reusable atomic design systems. When needed, I also code custom front ends using Next.js and Tailwind CSS for lightning-fast headless eCommerce storefronts.',
          ],
          es: [
            'Utilizo Figma para construir sistemas atómicos reutilizables. Cuando se requiere, maqueto front-ends a medida en Next.js y Tailwind CSS para tiendas headless ultrarrápidas.',
          ],
          fr: [
            'J’utilise Figma pour concevoir des composants atomiques réutilisables. Au besoin, j’intègre des front-ends sur mesure en Next.js et Tailwind CSS pour des boutiques headless ultra-rapides.',
          ],
        }),
      },
    ],
    faqs: [
      {
        question: localized({
          en: 'How do you design checkouts to reduce cart abandonment?',
          es: '¿Cómo diseñas el proceso de pago para reducir abandonos?',
          fr: 'Comment concevez-vous le paiement pour réduire les abandons ?',
        }),
        answer: localized({
          en: 'By stripping away primary navigation headers, making guest checkout default, validating form inputs inline, and displaying shipping and tax totals upfront.',
          es: 'Eliminando menús de distracción, habilitando compra como invitado por defecto y mostrando costes totales de forma transparente.',
          fr: 'En retirant le menu principal, en proposant l’achat invité par défaut et en affichant clairement les frais de livraison dès le départ.',
        }),
      },
      {
        question: localized({
          en: 'Can you work with existing Shopify or Webflow stores?',
          es: '¿Puedes trabajar con tiendas existentes de Shopify o Webflow?',
          fr: 'Pouvez-vous intervenir sur des boutiques Shopify ou Webflow existantes ?',
        }),
        answer: localized({
          en: 'Yes. I design component systems in Figma that match Shopify theme architecture or Webflow CMS collections for straightforward implementation by your developers.',
          es: 'Sí. Diseño componentes en Figma que encajan con la arquitectura de temas de Shopify o colecciones de Webflow para facilitar la implementación.',
          fr: 'Oui. Je conçois des composants dans Figma qui s’adaptent aux thèmes Shopify ou aux collections Webflow pour une intégration directe.',
        }),
      },
      {
        question: localized({
          en: 'How do you approach product page (PDP) conversion optimization?',
          es: '¿Cómo optimizas la conversión en las fichas de producto (PDP)?',
          fr: 'Comment optimisez-vous la conversion sur les fiches produit (PDP) ?',
        }),
        answer: localized({
          en: 'I structure visual hierarchy so pricing, variant availability, and the primary "Add to Cart" button stay prominent, backed by trust badges and real customer photos.',
          es: 'Estructuro la jerarquía para que precio, variantes y el botón de compra queden destacados, respaldados por opiniones reales y garantías.',
          fr: 'Je structure la hiérarchie pour valoriser le prix, les variantes et le bouton d’ajout au panier, appuyés par des avis vérifiés et des garanties.',
        }),
      },
      {
        question: localized({
          en: 'Do you design eCommerce apps for iOS and Android as well?',
          es: '¿También diseñas apps de eCommerce para iOS y Android?',
          fr: 'Concevez-vous également des applications e-commerce pour iOS et Android ?',
        }),
        answer: localized({
          en: 'Yes. I design native-feeling mobile shopping apps adhering to Apple Human Interface Guidelines and Google Material Design touch conventions.',
          es: 'Sí. Diseño aplicaciones de compra móviles adaptadas a los estándares de iOS y Material Design de Android.',
          fr: 'Oui. Je conçois des applications mobiles marchandes respectant les conventions tactiles d’iOS et de Material Design.',
        }),
      },
      {
        question: localized({
          en: 'Can you build custom headless eCommerce front ends?',
          es: '¿Puedes desarrollar front-ends a medida para eCommerce headless?',
          fr: 'Pouvez-vous développer des front-ends e-commerce headless sur mesure ?',
        }),
        answer: localized({
          en: 'Yes. I build fast, SEO-optimized front-end stores in Next.js and Tailwind CSS that connect to headless backends like Medusa, Shopify Storefront API, or Commerce Layer.',
          es: 'Sí. Desarrollo tiendas front-end en Next.js y Tailwind CSS preparadas para conectar a backends headless como Shopify o Medusa.',
          fr: 'Oui. Je développe des boutiques front-end performantes en Next.js et Tailwind CSS connectées aux API headless comme Shopify ou Medusa.',
        }),
      },
    ],
    relatedProjects: ['crave', 'stayease'],
    relatedServices: ['ui-design-for-conversion', 'web-ui-design', 'landing-page-development'],
  },
  {
    slug: 'edtech-ux-design',
    title: localized({
      en: 'EdTech UX design',
      es: 'Diseño UX para EdTech',
      fr: 'Design UX pour l’EdTech',
    }),
    metaTitle: 'EdTech UX Design & LMS Interfaces | Harsh Vaghela',
    metaDescription:
      'Engaging EdTech UX design for student dashboards, course navigation, and learning platforms. I design intuitive learning workflows. Email me your project.',
    keywords: [
      'EdTech UX design',
      'LMS UI design',
      'learning platform UX',
      'student dashboard design',
      'course player interface',
    ],
    heading: localized({
      en: 'EdTech UX design for engaging learning experiences',
      es: 'Diseño UX para EdTech que impulsa el aprendizaje activo',
      fr: 'Design UX EdTech pour des expériences d’apprentissage engageantes',
    }),
    intro: localized({
      en: 'Education software must encourage progress, not create cognitive barriers. I design modern Learning Management Systems (LMS), distraction-free course interfaces, and student achievement dashboards that keep course completion rates high.',
      es: 'El software educativo debe motivar a los estudiantes, no abrumarlos. Diseño plataformas LMS modernas, reproductores de cursos sin distracciones y paneles de progreso que aumentan la finalización.',
      fr: 'Les logiciels éducatifs doivent stimuler l’apprentissage sans surcharge cognitive. Je conçois des plateformes LMS modernes, des espaces de cours épurés et des tableaux de bord de progression.',
    }),
    sections: [
      {
        heading: localized({
          en: 'Designing for student focus and motivation',
          es: 'Diseño centrado en la concentración y motivación del alumno',
          fr: 'Concevoir pour la concentration et la motivation de l’apprenant',
        }),
        paragraphs: localized({
          en: [
            'Low completion rates plague digital education when interfaces are cluttered with confusing navigation and buried progress markers.',
            'I design focused learning environments with collapsible lesson outlines, visual milestones, and celebration moments that reward student momentum.',
          ],
          es: [
            'Las bajas tasas de finalización ocurren cuando la interfaz está sobrecargada y el progreso del alumno queda oculto.',
            'Diseño entornos de estudio con índices plegables, metas visuales y microinteracciones de logro que motivan la continuidad.',
          ],
          fr: [
            'Les faibles taux de complétion résultent souvent d’interfaces encombrées où la progression de l’étudiant est peu visible.',
            'Je conçois des espaces d’apprentissage épurés avec sommaires rétractables et indicateurs d’avancement motivants.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Core deliverables for educational platforms',
          es: 'Entregables principales para plataformas educativas',
          fr: 'Livrables clés pour plateformes éducatives',
        }),
        paragraphs: localized({
          en: [
            'Course Player Interface: Distraction-free video, audio, and reading layouts with intuitive note-taking and resource download drawers.',
            'Student & Teacher Dashboards: Clear visual gradebooks, assignment submission drawers, deadline timelines, and certificate generators.',
            'Interactive Quiz & Assessment Screens: Frictionless question formats (multiple choice, drag-and-drop, code blocks) with immediate constructive feedback.',
          ],
          es: [
            'Reproductor de cursos: visualización de vídeo y lectura sin distracciones con toma de notas y descargas accesibles.',
            'Paneles para estudiantes y docentes: seguimiento de calificaciones, entregas de tareas y calendarios de plazos.',
            'Evaluaciones interactivas: formatos de preguntas claros con feedback constructivo instantáneo.',
          ],
          fr: [
            'Espace de cours : affichage vidéo et lecture optimisé avec prise de notes intégrée et ressources téléchargeables.',
            'Tableaux de bord apprenants et formateurs : suivi des notes, remise des devoirs et frise des échéances.',
            'Évaluations interactives : formats de questions fluides avec retours pédagogiques immédiats.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'My 4-step EdTech product design process',
          es: 'Mi proceso de diseño para productos EdTech en 4 etapas',
          fr: 'Mon processus de design produit EdTech en 4 étapes',
        }),
        paragraphs: localized({
          en: [
            '1. Curriculum & Persona Research: Mapping how students consume content and how instructors manage cohorts.',
            '2. Wireframing & Progression Architecture: Structuring lesson hierarchies, progress bars, and quiz mechanics.',
            '3. Accessible & Clean UI: Crafting pleasant color palettes, readable typography scales, and subtle gamification elements.',
            '4. Interactive Prototype & Handoff: Preparing interactive click-throughs and design token documentation in Figma.',
          ],
          es: [
            '1. Investigación de contenido y usuarios: estudio de cómo estudian los alumnos y cómo gestionan los instructores.',
            '2. Wireframes de progresión: estructuración de jerarquías de lecciones y barras de avance.',
            '3. UI accesible y limpia: escalas tipográficas cómodas y elementos de gamificación sutiles.',
            '4. Prototipo interactivo y entrega: prototipos clicables y especificaciones de diseño en Figma.',
          ],
          fr: [
            '1. Recherche pédagogique et profils : analyse des habitudes d’étude et des besoins des formateurs.',
            '2. Wireframes et progression : organisation de la hiérarchie des cours et barres d’avancement.',
            '3. UI accessible et lisible : typographie confortable et éléments discrets de gamification.',
            '4. Prototype interactif et livraison : maquettes cliquables et documentation de tokens dans Figma.',
          ],
        }),
      },
      {
        heading: localized({
          en: 'Tools and accessibility commitment',
          es: 'Herramientas y compromiso con la accesibilidad',
          fr: 'Outils et engagement d’accessibilité',
        }),
        paragraphs: localized({
          en: [
            'I design learning platforms in Figma using comprehensive token libraries. I ensure all fonts and contrast ratios comply with accessibility guidelines so students of all abilities can learn without strain.',
          ],
          es: [
            'Diseño plataformas en Figma con librerías completas de tokens. Aseguro contraste y tipografía conformes a directrices de accesibilidad.',
          ],
          fr: [
            'Je conçois les plateformes dans Figma avec des bibliothèques complètes de tokens, en veillant à l’accessibilité pour tous les profils.',
          ],
        }),
      },
    ],
    faqs: [
      {
        question: localized({
          en: 'How do you increase course completion rates through UI design?',
          es: '¿Cómo aumentas las tasas de finalización mediante el diseño UI?',
          fr: 'Comment améliorez-vous les taux de complétion par le design UI ?',
        }),
        answer: localized({
          en: 'By chunking lessons into digestible steps, displaying constant micro-progress indicators, and minimizing UI chrome during active study.',
          es: 'Dividiendo el contenido en pasos manejables, mostrando indicadores continuos de avance y eliminando elementos superfluos.',
          fr: 'En segmentant les leçons, en affichant des indicateurs d’avancement clairs et en épurant l’espace de travail.',
        }),
      },
      {
        question: localized({
          en: 'Can you design both web and mobile learning experiences?',
          es: '¿Puedes diseñar experiencias de estudio tanto web como móviles?',
          fr: 'Pouvez-vous concevoir des expériences web et mobiles d’apprentissage ?',
        }),
        answer: localized({
          en: 'Yes. I design desktop portals optimized for deep study sessions and mobile responsive versions designed for on-the-go review.',
          es: 'Sí. Diseño portales de escritorio para estudio profundo y versiones móviles optimizadas para repaso rápido.',
          fr: 'Oui. Je conçois des portails de bureau pour les sessions approfondies et des versions mobiles adaptées aux révisions.',
        }),
      },
      {
        question: localized({
          en: 'Do you design gamification features (badges, streaks, points)?',
          es: '¿Diseñas elementos de gamificación (insignias, rachas, puntos)?',
          fr: 'Concevez-vous des éléments de gamification (badges, séries, points) ?',
        }),
        answer: localized({
          en: 'Yes. I design elegant, non-gimmicky milestone badges, daily streaks, and completion certificates that motivate adult and student learners alike.',
          es: 'Sí. Diseño medallas de logro, rachas de estudio y certificados elegantes que motivan sin resultar infantiles.',
          fr: 'Oui. Je conçois des badges d’étape élégants, des séries de jours d’étude et des certificats valorisants.',
        }),
      },
      {
        question: localized({
          en: 'Can you design instructor grading and curriculum management consoles?',
          es: '¿Puedes diseñar paneles de corrección y gestión para instructores?',
          fr: 'Pouvez-vous concevoir des consoles de notation et de gestion pour enseignants ?',
        }),
        answer: localized({
          en: 'Yes. I create administrative back-office tools for teachers to grade submissions, monitor cohort analytics, and upload video or lesson materials.',
          es: 'Sí. Creo herramientas de gestión para que los formadores corrijan tareas, analicen cohortes y suban lecciones.',
          fr: 'Oui. Je crée des outils de gestion permettant aux enseignants de noter les devoirs, suivre leurs cohortes et ajouter des cours.',
        }),
      },
      {
        question: localized({
          en: 'Can you build the front end in Next.js and Tailwind CSS?',
          es: '¿Puedes maquetar el front-end en Next.js y Tailwind CSS?',
          fr: 'Pouvez-vous intégrer le front-end en Next.js et Tailwind CSS ?',
        }),
        answer: localized({
          en: 'Yes. I deliver production front-end code with clean, accessible React components ready to integrate with your backend LMS database.',
          es: 'Sí. Entrego código front-end limpio y accesible en React listo para conectar con la base de datos de vuestro LMS.',
          fr: 'Oui. Je livre un code front-end propre et accessible en React prêt à être connecté à la base de données de votre LMS.',
        }),
      },
    ],
    relatedProjects: ['zenith', 'expenza'],
    relatedServices: ['saas-product-design', 'dashboard-ux-design', 'web-ui-design'],
  },
]

export function getIndustry(slug: string): IndustryPage | undefined {
  return industries.find((industry) => industry.slug === slug)
}
