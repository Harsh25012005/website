import type { ContentSection, Faq, Localized } from './types'
import { localized } from './types'

/**
 * Copy for location & intent pages:
 * 1. `/ui-ux-designer-in-ahmedabad`
 * 2. `/freelance-ui-ux-designer-india`
 * 3. `/hire-ui-ux-designer-for-startups`
 *
 * Each page targets specific commercial search intent while staying grounded
 * in real working reality: remote collaboration across IST timezones, direct
 * communication in English, and senior-level design and code execution.
 */

/* ────────────────────────────────────────────────────────────────────────────
 * 1. AHMEDABAD LOCAL PAGE (/ui-ux-designer-in-ahmedabad)
 * ──────────────────────────────────────────────────────────────────────────── */
export const localIntro: Localized<string> = localized({
  en: 'I’m Harsh Vaghela, a freelance UI/UX designer and product developer based in Ahmedabad, Gujarat. I design mobile apps, web UI, and SaaS dashboards in Figma and build responsive front ends in Next.js for founders locally and worldwide. Local projects get the option of in-person kickoff meetings; everything else runs smoothly remote.',
  es: 'Soy Harsh Vaghela, diseñador UI/UX freelance y desarrollador de producto en Ahmedabad, Gujarat. Diseño apps móviles, web UI y paneles SaaS en Figma y desarrollo front-end en Next.js para clientes locales y globales.',
  fr: 'Je suis Harsh Vaghela, designer UI/UX indépendant et développeur produit basé à Ahmedabad, Gujarat. Je conçois des applications mobiles, du web UI et des tableaux de bord SaaS dans Figma et développe le front-end en Next.js.',
})

export const localSections: ContentSection[] = [
  {
    heading: localized({
      en: 'Working with a designer in Ahmedabad',
      es: 'Trabajar con un diseñador en Ahmedabad',
      fr: 'Travailler avec un designer à Ahmedabad',
    }),
    paragraphs: localized({
      en: [
        'Most of my work is remote, but for founders and product teams in and around Ahmedabad (SG Highway, Prahlad Nagar, GIFT City, and Gandhinagar), an in-person kickoff or sprint review can save days of back-and-forth messages.',
        'We can sit together at your office or a café to hash out your product vision, sketch initial user flows, and align on scope. Once the initial direction is locked, the project continues seamlessly through shared Figma files and scheduled async check-ins.',
      ],
      es: [
        'La mayor parte de mi trabajo es en remoto, pero para fundadores y equipos en Ahmedabad (SG Highway, Prahlad Nagar, GIFT City), una reunión presencial acelera la definición del proyecto.',
        'Podemos revisar en persona la visión del producto y los primeros bocetos. Tras definir el alcance, el trabajo continúa en Figma con seguimiento regular.',
      ],
      fr: [
        'La majeure partie de mon travail se fait à distance, mais pour les équipes situées à Ahmedabad (SG Highway, Prahlad Nagar, GIFT City), un lancement en personne fait gagner un temps précieux.',
        'Nous pouvons caler ensemble la vision produit et les premiers schémas avant de poursuivre la collaboration via Figma avec des points planifiés.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'Built around Gujarat’s tech and services ecosystem',
      es: 'Adaptado al ecosistema tecnológico de Gujarat',
      fr: 'Adapté à l’écosystème technologique du Gujarat',
    }),
    paragraphs: localized({
      en: [
        'Ahmedabad has evolved rapidly from traditional manufacturing into a vibrant hub of SaaS startups, IT services firms, and export-driven enterprises. Each demands a distinct design approach.',
        'A SaaS product needs frictionless onboarding and clean dashboard information architecture. An IT services company needs high-trust client case studies and landing pages that convert inbound leads. My work is tailored to what your specific business model requires.',
      ],
      es: [
        'Ahmedabad cuenta con una comunidad creciente de startups SaaS, empresas de servicios de IT y negocios consolidados.',
        'Un SaaS exige un onboarding sin fricciones y un panel claro; una firma de servicios requiere una web creíble que convierta visitas en reuniones.',
      ],
      fr: [
        'Ahmedabad regroupe de nombreuses startups SaaS, entreprises de services IT et sociétés industrielles en plein développement.',
        'Un SaaS requiert un onboarding fluide et un tableau de bord lisible, tandis qu’une société de services a besoin d’un site inspirant confiance.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'IST working hours with clean English documentation',
      es: 'Horario IST y documentación clara en inglés',
      fr: 'Horaires IST et documentation rigoureuse en anglais',
    }),
    paragraphs: localized({
      en: [
        'Operating from Ahmedabad means convenient IST hours, overlapping seamlessly with clients across India, Dubai, Singapore, and European business mornings.',
        'While verbal brainstorming in Gujarati or Hindi is completely welcome, all design specs, user stories, component names, and client agreements are formally documented in English to ensure clear handoff for any development team.',
      ],
      es: [
        'Trabajar en horario IST permite coincidir fácilmente con clientes en India, Oriente Medio y Europa.',
        'Aunque las conversaciones puedan ser en gujarati o hindi, todas las decisiones y especificaciones se documentan formalmente en inglés.',
      ],
      fr: [
        'Le fuseau IST permet de collaborer facilement avec des clients en Inde, au Moyen-Orient et durant les matinées européennes.',
        'Les échanges oraux peuvent se tenir en plusieurs langues, mais toutes les spécifications et décisions sont rédigées en anglais.',
      ],
    }),
  },
]

export const localFaqs: Faq[] = [
  {
    question: localized({
      en: 'Can we meet in person in Ahmedabad for the project kickoff?',
      es: '¿Podemos vernos en persona en Ahmedabad para el inicio del proyecto?',
      fr: 'Pouvons-nous nous rencontrer en personne à Ahmedabad pour lancer le projet ?',
    }),
    answer: localized({
      en: 'Yes. For teams based in Ahmedabad or Gandhinagar, I welcome in-person kickoff meetings to define requirements, review competitors, and align on timeline before diving into Figma.',
      es: 'Sí. Para equipos en Ahmedabad o Gandhinagar, podemos reunirnos en persona para cerrar el brief y los objetivos del proyecto antes de diseñar en Figma.',
      fr: 'Oui. Pour les équipes basées à Ahmedabad ou Gandhinagar, nous pouvons organiser une réunion de lancement en personne pour caler le cadrage.',
    }),
  },
  {
    question: localized({
      en: 'Do you only work with clients in Gujarat?',
      es: '¿Solo trabajas con clientes de Gujarat?',
      fr: 'Travaillez-vous uniquement avec des clients au Gujarat ?',
    }),
    answer: localized({
      en: 'No. Ahmedabad is my home base, but the majority of my clients are located across India (Bangalore, Mumbai, Delhi) and internationally (US, UK, Middle East). The workflow is fully optimized for remote delivery.',
      es: 'No. Tengo mi base en Ahmedabad, pero la mayoría de mis clientes están en Bangalore, Mumbai o en el extranjero (EE.UU., Reino Unido, Golfo). El proceso es completamente remoto.',
      fr: 'Non. Ahmedabad est ma base, mais la plupart de mes clients sont situés à Bangalore, Mumbai ou à l’international (États-Unis, Europe, Moyen-Orient).',
    }),
  },
  {
    question: localized({
      en: 'Do you collaborate with local agencies and software houses?',
      es: '¿Colaboras con agencias locales y empresas de software?',
      fr: 'Collaborez-vous avec des agences et des éditeurs locaux ?',
    }),
    answer: localized({
      en: 'Yes. I regularly provide specialized UI/UX design support for software development companies that need dedicated product design expertise without hiring full-time in-house designers.',
      es: 'Sí. Apoyo habitualmente a empresas de desarrollo de software que necesitan diseño de producto UI/UX especializado para proyectos de clientes.',
      fr: 'Oui. J’interviens régulièrement en renfort UI/UX pour des agences et sociétés de développement souhaitant déléguer la partie design.',
    }),
  },
  {
    question: localized({
      en: 'What tools do you use for handoff?',
      es: '¿Qué herramientas utilizas para la entrega a desarrollo?',
      fr: 'Quels outils utilisez-vous pour la livraison aux développeurs ?',
    }),
    answer: localized({
      en: 'Figma for interface design, variables, and clickable prototypes, with optional clean front-end builds delivered in Next.js, React, and Tailwind CSS.',
      es: 'Figma para diseño, variables y prototipos, con opción de entrega de código front-end limpio en Next.js y Tailwind CSS.',
      fr: 'Figma pour les maquettes, variables et prototypes, avec option d’intégration front-end en Next.js et Tailwind CSS.',
    }),
  },
]

/* ────────────────────────────────────────────────────────────────────────────
 * 2. FREELANCE UI/UX DESIGNER INDIA (/freelance-ui-ux-designer-india)
 * ──────────────────────────────────────────────────────────────────────────── */
export const indiaFreelanceIntro: Localized<string> = localized({
  en: 'I’m Harsh Vaghela, a senior freelance UI/UX designer and product developer based in India. I partner with founders, venture-backed startups, and growing teams worldwide to design intuitive SaaS dashboards, mobile applications, and high-converting marketing sites in Figma and Next.js.',
  es: 'Soy Harsh Vaghela, diseñador UI/UX freelance sénior en India. Ayudo a fundadores y startups de todo el mundo a diseñar paneles SaaS, aplicaciones móviles y sitios web de alta conversión en Figma y Next.js.',
  fr: 'Je suis Harsh Vaghela, designer UI/UX indépendant en Inde. J’accompagne les fondadores et startups du monde entier dans la conception d’interfaces SaaS, d’applications mobiles et de sites à forte conversion.',
})

export const indiaFreelanceSections: ContentSection[] = [
  {
    heading: localized({
      en: 'Senior design craftsmanship without agency overhead',
      es: 'Calidad de diseño sénior sin la burocracia de una agencia',
      fr: 'Qualité de design senior sans les lourdeurs d’une agence',
    }),
    paragraphs: localized({
      en: [
        'Hiring a traditional agency often means paying for account executives, project managers, and junior designers learning on your dime. When you hire me as your freelance UI/UX designer, you get direct, founder-to-designer collaboration on every screen.',
        'With a formal academic background in Computer Applications (BCA, MCA in progress) and years of active product design practice, I bridge the gap between creative visual aesthetics and strict front-end engineering feasibility.',
      ],
      es: [
        'Contratar una agencia tradicional a menudo implica pagar por intermediarios y gestores de cuentas. Conmigo obtienes colaboración directa y dedicación sénior en cada pantalla.',
        'Con formación en informática (BCA y MCA en curso) y experiencia en diseño de producto, conecto la estética visual con la viabilidad técnica real.',
      ],
      fr: [
        'Faire appel à une agence traditionnelle implique souvent de payer des intermédiaires. Avec moi, vous collaborez directement avec le designer sur chaque écran.',
        'Issu d’une formation en informatique (BCA, MCA en cours) et expérimenté en design de produit, je relie recherche esthétique et faisabilité technique.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'Global timezone compatibility from India (IST)',
      es: 'Compatibilidad horaria global desde India (IST)',
      fr: 'Compatibilité horaire internationale depuis l’Inde (IST)',
    }),
    paragraphs: localized({
      en: [
        'Based in India (UTC+5:30), my working hours provide natural overlap with startup hubs worldwide. European and UK clients get full afternoon overlap; Singapore and UAE clients share common business hours; US clients benefit from overnight turnaround cycles with dedicated morning review windows.',
        'All client communication, sprint boards, and documentation are conducted in clear, fluent English. You receive Loom walkthroughs, Slack/Discord async updates, and scheduled Google Meet reviews that respect your schedule.',
      ],
      es: [
        'Desde India (UTC+5:30), mi horario permite colaborar con Europa en las tardes, compartir horario con Oriente Medio y ofrecer entregas nocturnas para clientes en EE.UU.',
        'Toda la comunicación y documentación se realiza en inglés fluido con vídeos explicativos en Loom y revisiones programadas por videollamada.',
      ],
      fr: [
        'Basé en Inde (UTC+5:30), mes horaires s’accordent avec l’Europe l’après-midi, partagent la journée avec le Moyen-Orient et permettent des livraisons de nuit pour les États-Unis.',
        'La communication et la documentation se font en anglais courant, avec démonstrations Loom et points réguliers en visioconférence.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'What I deliver: end-to-end design & code',
      es: 'Qué entrego: diseño integral y código front-end',
      fr: 'Ce que je livre : design de bout en bout et code front-end',
    }),
    paragraphs: localized({
      en: [
        '1. UX Research & Wireframing: User journey maps, competitive benchmarks, and interactive wireframes that validate product logic before visual styling.',
        '2. UI Design & Design Systems: Scalable Figma component libraries using auto-layout, design tokens, light/dark modes, and comprehensive state handling.',
        '3. Front-End Development: Clean, modular React and Next.js front ends styled with Tailwind CSS, ensuring 100% fidelity to the approved design.',
      ],
      es: [
        '1. Investigación UX y wireframes: mapas de recorrido y prototipos para validar la lógica del producto antes del diseño visual.',
        '2. Diseño UI y design systems: librerías escalables en Figma con tokens, modos claro/oscuro y todos los estados de interfaz.',
        '3. Desarrollo front-end: integración fiel en React, Next.js y Tailwind CSS garantizando que lo aprobado sea lo que se publica.',
      ],
      fr: [
        '1. Recherche UX et wireframes : parcours utilisateurs et prototypes pour valider la logique avant l’habillage graphique.',
        '2. Design UI et design systems : composants réutilisables dans Figma avec tokens et gestion de tous les états d’écran.',
        '3. Développement front-end : intégration fidèle en React, Next.js et Tailwind CSS pour un rendu conforme aux maquettes.',
      ],
    }),
  },
]

export const indiaFreelanceFaqs: Faq[] = [
  {
    question: localized({
      en: 'Why should international founders hire a freelance UI/UX designer in India?',
      es: '¿Por qué contratar a un diseñador UI/UX freelance en India?',
      fr: 'Pourquoi des fondateurs internationaux font-ils appel à un designer indépendant en Inde ?',
    }),
    answer: localized({
      en: 'You get world-class design standards, rigorous technical understanding, and responsive communication at competitive fixed project rates without agency markups.',
      es: 'Obtienes un estándar de diseño de primer nivel, sólida comprensión técnica y comunicación ágil a presupuestos competitivos sin sobrecostes de agencia.',
      fr: 'Vous bénéficiez d’un niveau de conception de premier plan, d’une expertise technique solide et d’une grande réactivité à des tarifs forfaitaires compétitifs.',
    }),
  },
  {
    question: localized({
      en: 'How do you handle contracts, billing, and payments internationally?',
      es: '¿Cómo gestionas contratos y pagos internacionales?',
      fr: 'Comment gérez-vous la facturation et les paiements internationaux ?',
    }),
    answer: localized({
      en: 'Engagements run on clear milestone-based contracts with signed NDAs. Payments are accepted via international bank wire (SWIFT), Wise, or Stripe in USD, EUR, or GBP.',
      es: 'Los proyectos se estructuran por hitos con contratos claros y acuerdo de confidencialidad (NDA). Acepto transferencias bancarias internacionales, Wise o Stripe en USD o EUR.',
      fr: 'Les missions sont encadrées par des contrats par jalons et des accords de confidentialité (NDA). Règlements acceptés par virement international, Wise ou Stripe.',
    }),
  },
  {
    question: localized({
      en: 'What is your typical availability for new projects?',
      es: '¿Cuál es tu disponibilidad habitual para nuevos proyectos?',
      fr: 'Quelle est votre disponibilité habituelle pour de nouveaux projets ?',
    }),
    answer: localized({
      en: 'I take on a limited number of freelance client engagements at any one time to ensure focused attention. Standard kickoff begins within 3 to 7 business days following scope approval.',
      es: 'Acepto un número limitado de proyectos simultáneos para garantizar la máxima atención. El inicio habitual se realiza entre 3 y 7 días tras acordar el alcance.',
      fr: 'Je limite le nombre de projets en parallèle pour garantir une attention totale. Le démarrage intervient sous 3 à 7 jours ouvrés après validation du brief.',
    }),
  },
  {
    question: localized({
      en: 'Do you only design, or do you also code the front end?',
      es: '¿Solo diseñas o también programas el front-end?',
      fr: 'Faites-vous uniquement le design ou intégrez-vous également le front-end ?',
    }),
    answer: localized({
      en: 'Both. You can hire me purely for Figma UI/UX design, or for complete design-and-build projects where I build the approved interface in React, Next.js, and Tailwind CSS.',
      es: 'Ambos. Puedes contratarme solo para diseño UI/UX en Figma o para proyectos completos de diseño y maquetación en React, Next.js y Tailwind CSS.',
      fr: 'Les deux. Vous pouvez me solliciter pour le design dans Figma ou pour un accompagnement complet incluant l’intégration en React, Next.js et Tailwind CSS.',
    }),
  },
]

/* ────────────────────────────────────────────────────────────────────────────
 * 3. HIRE UI/UX DESIGNER FOR STARTUPS (/hire-ui-ux-designer-for-startups)
 * ──────────────────────────────────────────────────────────────────────────── */
export const startupsIntro: Localized<string> = localized({
  en: 'I help early-stage and funded startup founders turn product ideas into market-ready web and mobile interfaces. Fast-turnaround wireframes, clickable Figma prototypes, and production Next.js front ends designed to validate your vision and attract users.',
  es: 'Ayudo a fundadores de startups a transformar ideas de producto en interfaces web y móviles listas para el mercado. Wireframes ágiles, prototipos en Figma y front-end en Next.js.',
  fr: 'J’aide les fondateurs de startups à transformer leurs idées en interfaces web et mobiles prêtes pour le marché. Wireframes rapides, prototypes interactifs et front-end en Next.js.',
})

export const startupsSections: ContentSection[] = [
  {
    heading: localized({
      en: 'Built for the speed and agility founders need',
      es: 'Diseñado para la velocidad y agilidad que necesitan los fundadores',
      fr: 'Conçu pour la rapidité et la flexibilité indispensables aux créateurs',
    }),
    paragraphs: localized({
      en: [
        'Startups cannot afford 3-month agency discovery phases before seeing screens. When you are validating an MVP or pitching angels, you need rapid iterations, clear trade-offs, and tangible prototypes within weeks.',
        'I work directly with founders to cut through non-essential features, structure your primary user loop, and deliver polished interfaces that make your product feel established from day one.',
      ],
      es: [
        'Una startup no puede permitirse semanas de reuniones teóricas antes de ver pantallas. Necesitas iteraciones rápidas y prototipos funcionales en pocas semanas.',
        'Trabajo codo a codo con los fundadores para priorizar lo esencial y entregar interfaces cuidadas que transmitan solidez desde el primer día.',
      ],
      fr: [
        'Une startup ne peut pas attendre des mois de cadrage théorique avant de voir des écrans. Il faut des itérations rapides et des prototypes tangibles en quelques semaines.',
        'Je collabore directement avec les fondateurs pour concentrer les efforts sur l’essentiel et concevoir des interfaces professionnelles dès le lancement.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'What early-stage startups get',
      es: 'Qué obtienen las startups en etapa inicial',
      fr: 'Ce qu’obtiennent les startups en phase d’amorçage',
    }),
    paragraphs: localized({
      en: [
        'Interactive Pitch & Demo Prototypes: Realistic, clickable Figma prototypes you can put in front of investors, prospective customers, and early beta testers.',
        'MVP Screen Architecture: Streamlined user flows focusing exclusively on your product’s core value proposition, eliminating unnecessary configuration friction.',
        'Lightweight Startup Design System: Reusable components, typography scales, and color variables so your engineers can build new features rapidly after launch.',
      ],
      es: [
        'Prototipos interactivos para demos e inversores: maquetas clicables y realistas para presentar a fondos y primeros usuarios de prueba.',
        'Arquitectura de pantallas para MVP: flujos optimizados centrados en la propuesta de valor sin complejidad superflua.',
        'Sistema de diseño ligero para startups: componentes y tokens reutilizables para que tu equipo continúe desarrollando con agilidad.',
      ],
      fr: [
        'Prototypes interactifs pour démos et investisseurs : maquettes cliquables et soignées pour convaincre financeurs et bêta-testeurs.',
        'Architecture d’écrans pour MVP : parcours épurés concentrés sur la valeur clé sans complexité inutile.',
        'Système de design léger : composants et tokens réutilisables permettant à vos développeurs d’avancer vite après le lancement.',
      ],
    }),
  },
  {
    heading: localized({
      en: 'From Figma file to live Next.js front end',
      es: 'De la maqueta en Figma a la aplicación en Next.js',
      fr: 'Du fichier Figma à l’application fonctionnelle en Next.js',
    }),
    paragraphs: localized({
      en: [
        'Many startup founders have a technical backend co-founder or an API team, but no front-end specialist. I bridge this gap by taking the approved Figma designs directly into responsive Next.js and Tailwind CSS code.',
        'You receive clean, componentized React code delivered into your GitHub repository with zero design translation loss, ready for your engineers to hook into Firebase, Supabase, or custom REST endpoints.',
      ],
      es: [
        'Muchos fundadores cuentan con un equipo de back-end pero carecen de especialista en front-end. Yo cierro esa brecha convirtiendo el diseño en código responsive en Next.js y Tailwind CSS.',
        'Recibes código React limpio en tu repositorio de GitHub, listo para conectar con tu base de datos o endpoints de API.',
      ],
      fr: [
        'Beaucoup d’équipes disposent de compétences back-end mais manquent de spécialiste front-end. Je prends en charge l’intégration complète en Next.js et Tailwind CSS.',
        'Vous recevez un code React structuré dans votre dépôt GitHub, prêt à être connecté à vos API et bases de données.',
      ],
    }),
  },
]

export const startupsFaqs: Faq[] = [
  {
    question: localized({
      en: 'How quickly can we start working together on our startup?',
      es: '¿Con qué rapidez podemos comenzar a trabajar en nuestra startup?',
      fr: 'À quelle vitesse pouvons-nous démarrer sur notre projet de startup ?',
    }),
    answer: localized({
      en: 'Once scope and milestones are confirmed, we typically kick off within 3 to 5 business days with an initial wireframing and user loop session.',
      es: 'Una vez acordados el alcance y los hitos, iniciamos en un plazo de 3 a 5 días laborables con la primera sesión de definición y wireframing.',
      fr: 'Dès que le périmètre et les jalons sont calés, nous démarrons généralement sous 3 à 5 jours ouvrés par une séance de cadrage.',
    }),
  },
  {
    question: localized({
      en: 'Do you work under an NDA to protect our intellectual property?',
      es: '¿Firmas acuerdos de confidencialidad (NDA) para proteger nuestra propiedad intelectual?',
      fr: 'Signez-vous un accord de confidentialité (NDA) pour protéger notre propriété intellectuelle ?',
    }),
    answer: localized({
      en: 'Yes. I routinely sign mutual Non-Disclosure Agreements before reviewing confidential pitch decks, user data, or proprietary technology concepts.',
      es: 'Sí. Firmo acuerdos de confidencialidad (NDA) antes de revisar presentaciones, datos de usuarios o conceptos propietarios.',
      fr: 'Oui. Je signe systématiquement des accords de confidentialité (NDA) avant d’examiner dossiers de présentation ou données sensibles.',
    }),
  },
  {
    question: localized({
      en: 'Can you work on fixed-price milestones instead of open-ended hourly billing?',
      es: '¿Trabajas con presupuestos cerrados por hitos en lugar de tarifas horarias abiertas?',
      fr: 'Travaillez-vous au forfait par jalons plutôt qu’au taux horaire indéterminé ?',
    }),
    answer: localized({
      en: 'Yes. All startup engagements are quoted as fixed-price packages tied to concrete deliverables (e.g., MVP wireframes, high-fidelity UI, or coded Next.js front end). You never face unexpected billable hours.',
      es: 'Sí. Todos los proyectos se presupuestan a precio cerrado vinculado a entregables concretos para que no haya costes imprevistos.',
      fr: 'Oui. Toutes les missions sont chiffrées au forfait avec des jalons clairs pour éviter toute surprise budgétaire.',
    }),
  },
  {
    question: localized({
      en: 'What happens when we hire an in-house designer later on?',
      es: '¿Qué ocurre cuando contratemos a un diseñador interno más adelante?',
      fr: 'Que se passe-t-il lorsque nous recruterons un designer interne plus tard ?',
    }),
    answer: localized({
      en: 'All Figma files are delivered with clean layer naming, global typography tokens, and documented components. Your future in-house team can step in and take over without untangling a messy canvas.',
      es: 'Entrego archivos de Figma organizados con capas nombradas y tokens de diseño documentados para que cualquier incorporación futura continúe el trabajo sin esfuerzo.',
      fr: 'Tous les fichiers Figma sont livrés avec un nommage rigoureux et des tokens documentés pour une reprise immédiate par vos futurs collaborateurs.',
    }),
  },
]
