import type { L } from '../i18n/ui';

/**
 * Portfolio records. To add a project, copy a record, give it a unique slug and set visible: true.
 * category decides which group it appears in; never mark speculative work as 'published'.
 */
export type ProjectCategory = 'published' | 'demonstration' | 'development';
export type Ownership = 'own' | 'independent' | 'commissioned' | 'proposal' | 'tbc';

export type Project = {
  slug: string;
  visible: boolean;
  featured?: boolean;
  name: string;
  sector: L;
  industries: string[];
  category: ProjectCategory;
  status: L;
  ownership: Ownership;
  ownershipNote: L;
  url?: string;
  summary: L;
  challenge: L;
  solution: L;
  features: L[];
  tech?: L;
  disclosure?: L;
  preview?: string; // image under /work/ ; otherwise a typographic preview is drawn
  /** If set, cards link to this dedicated case-study path instead of /work/<slug>/. */
  caseStudy?: string;
  /** Internal verification note. Never rendered. */
  verify?: string;
};

const l = (en: string, fr: string): L => ({ en, fr });

export const ownershipLabel: Record<Ownership, L> = {
  own: l('Affiliated initiative, not a client engagement', 'Initiative affiliée, pas un mandat client'),
  independent: l('Independently developed, not commissioned', 'Développé de façon indépendante, sans commande'),
  commissioned: l('Commissioned work', 'Travail commandé'),
  proposal: l('Unsolicited proposal', 'Proposition spontanée'),
  tbc: l('Engagement status to be confirmed', 'Nature de l’engagement à confirmer'),
};

export const categoryLabel: Record<ProjectCategory, L> = {
  published: l('Published projects', 'Projets en ligne'),
  demonstration: l('Functional demonstrations', 'Démonstrations fonctionnelles'),
  development: l('Innovation lab: in development', 'Laboratoire : en développement'),
};

export const projects: Project[] = [
  {
    slug: 'diamalaye-remodeling',
    visible: true,
    featured: true,
    name: 'Diamalaye Home Remodeling',
    sector: l('Residential and commercial remodeling, Columbus, Ohio', 'Rénovation résidentielle et commerciale, Columbus (Ohio)'),
    industries: [],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'commissioned',
    ownershipNote: l('Brand, website, local visibility, apparel and business applications designed and built for a client.', 'Marque, site, visibilité locale, tenues et applications de gestion conçus et réalisés pour un client.'),
    url: 'https://diamalayeremodeling.com',
    caseStudy: 'case-studies/diamalaye-remodeling',
    summary: l(
      'A complete business transformation for an established Ohio remodeling contractor, delivered within one week: brand identity, website, local visibility, crew branding and two custom business applications.',
      'Une transformation complète pour une entreprise de rénovation établie dans l’Ohio, livrée en une semaine : identité de marque, site web, visibilité locale, marque sur le terrain et deux applications de gestion sur mesure.',
    ),
    challenge: l('', ''),
    solution: l('', ''),
    features: [],
    preview: '/work/diamalaye-remodeling.jpg',
    verify: 'Flagship case study, Dec 2026. Site live at diamalayeremodeling.com. Testimonial pending client approval.',
  },
  {
    slug: 'senegal-consulaire-digital',
    visible: false, // hidden until confirmed / live
    featured: false,
    name: 'Sénégal Consulaire Digital',
    sector: l('Government and diplomatic digital services', 'Services numériques diplomatiques et publics'),
    industries: ['government'],
    category: 'demonstration',
    status: l('Functional demonstration', 'Démonstration fonctionnelle'),
    ownership: 'independent',
    ownershipNote: l(
      'Independent, unofficial demonstration. Not commissioned, endorsed or operated by the Embassy or the Government of Senegal.',
      'Démonstration indépendante et non officielle. Ni commandée, ni approuvée, ni exploitée par l’Ambassade ou le Gouvernement du Sénégal.',
    ),
    url: 'https://wdcsenegaltest.netlify.app/',
    summary: l(
      'A working concept of a modern, mobile-first digital experience for the Embassy of Senegal in Washington, DC, built on an architecture that other missions could reuse.',
      'Un concept fonctionnel d’expérience numérique moderne, pensée d’abord pour le mobile, pour l’Ambassade du Sénégal à Washington, sur une architecture réutilisable par d’autres missions.',
    ),
    challenge: l(
      'People who need a passport, a civil-status document or a visa usually arrive on a consular website from a phone, with one question. Information is often arranged by institution rather than by task, which sends them to the telephone or to the counter for answers they could have found online.',
      'Les usagers qui ont besoin d’un passeport, d’un acte d’état civil ou d’un visa arrivent généralement sur un site consulaire depuis leur téléphone, avec une seule question. L’information y est souvent organisée par institution plutôt que par démarche, ce qui les renvoie au téléphone ou au guichet pour des réponses qu’ils auraient pu trouver en ligne.',
    ),
    solution: l(
      'A task-first platform: a search console as the main entry point, a directory of consular services with a consistent page template, a guided service finder and printable checklists. Assistance, request tracking, an operations console and a content workflow are included as clearly labeled simulations to show what a later phase could offer.',
      'Une plateforme pensée par démarche : une console de recherche comme point d’entrée principal, un annuaire des services consulaires avec un gabarit de page unique, un outil d’orientation guidée et des listes de pièces imprimables. L’assistance, le suivi des demandes, une console d’opérations et un circuit de publication sont présentés comme des simulations clairement signalées pour montrer ce qu’une phase ultérieure pourrait offrir.',
    ),
    features: [
      l('Mobile-first interface, responsive from small phones upward', 'Interface pensée d’abord pour le mobile, adaptée dès les petits écrans'),
      l('Site-wide search with keyboard shortcut and accent-insensitive matching', 'Recherche globale avec raccourci clavier et prise en compte des accents'),
      l('Directory of consular services with theme filters and shareable links', 'Annuaire des services consulaires avec filtres thématiques et liens partageables'),
      l('Guided service finder and checklists that can be printed or downloaded', 'Orientation guidée et listes de pièces imprimables ou téléchargeables'),
      l('Opening status computed in Washington time', 'Statut d’ouverture calculé à l’heure de Washington'),
      l('French and English content, with the structure prepared for Wolof', 'Contenus en français et en anglais, structure prête pour le wolof'),
      l('Simulated assistance requests with a five-stage tracker and an operations console (synthetic data)', 'Demandes d’assistance simulées avec suivi en cinq étapes et console d’opérations (données synthétiques)'),
      l('Reusable multi-mission architecture: the same code can serve another embassy or consulate', 'Architecture multi-missions réutilisable : le même code peut servir une autre ambassade ou un consulat'),
    ],
    tech: l(
      'React and TypeScript, bundled with esbuild, deployed as a static site on Netlify, with an automated end-to-end test suite run in Playwright.',
      'React et TypeScript, assemblés avec esbuild, déployés en site statique sur Netlify, avec une suite de tests automatisés de bout en bout sous Playwright.',
    ),
    disclosure: l(
      'This is an independent, unofficial demonstration. It is not commissioned, endorsed or operated by the Embassy or the Government of Senegal, and it does not provide real consular services.',
      'Il s’agit d’une démonstration indépendante et non officielle. Elle n’est ni commandée, ni approuvée, ni exploitée par l’Ambassade ou le Gouvernement du Sénégal, et ne fournit aucun service consulaire réel.',
    ),
    preview: '/work/senegal-consulaire-digital.jpg',
    verify: 'Features taken from the project repository README and QA report (Oct 2026). Confirm the demo URL is the one you want public.',
  },
  {
    slug: 'mai-deluxe',
    visible: true,
    featured: true,
    name: 'Mai Deluxe',
    sector: l('Luxury retail: gold jewelry and premium fabrics', 'Commerce de luxe : bijoux en or et tissus haut de gamme'),
    industries: ['retail'],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'commissioned',
    ownershipNote: l('Website designed and built for a client.', 'Site conçu et réalisé pour une cliente.'),
    url: 'https://mai-deluxe.com',
    summary: l(
      'A luxury storefront for a personal shopper who sources gold jewelry, lace and premium fabrics on her travels and sells them to a private clientele.',
      'Une vitrine de luxe pour une acheteuse personnelle qui sélectionne bijoux en or, dentelles et tissus haut de gamme au fil de ses voyages et les propose à une clientèle privée.',
    ),
    challenge: l(
      'The business ran on WhatsApp and word of mouth. It needed a place that matched the quality of the pieces, showed the catalog clearly and turned interest into conversations, without pretending to be a mass-market web shop.',
      'L’activité reposait sur WhatsApp et le bouche-à-oreille. Il lui fallait un lieu à la hauteur des pièces proposées, qui présente clairement le catalogue et transforme l’intérêt en conversations, sans se faire passer pour une boutique en ligne de masse.',
    ),
    solution: l(
      'A dark-and-gold editorial design built around “Mai Travels”, a catalog with item codes and clear pricing rules (gold on request, fabrics by the full piece), a personal shopping request path, a private list for new arrivals and one-tap WhatsApp contact.',
      'Un design éditorial noir et or construit autour de « Mai Travels », un catalogue avec codes articles et règles de prix claires (or sur demande, tissus à la pièce complète), un parcours de demande d’achat personnalisé, une liste privée pour les nouveautés et un contact WhatsApp en un geste.',
    ),
    features: [
      l('Brand presentation and visual direction by Dalal Technologies', 'Présentation de marque et direction visuelle par Dalal Technologies'),
      l('Catalog of gold jewelry and fabrics with item codes', 'Catalogue de bijoux en or et de tissus avec codes articles'),
      l('Personal shopping request form', 'Formulaire de demande d’achat personnalisé'),
      l('Private list sign-up for new arrivals and travel announcements', 'Inscription à la liste privée pour les nouveautés et les annonces de voyage'),
      l('English and French versions', 'Versions anglaise et française'),
      l('Mobile-first layout with WhatsApp contact', 'Mise en page pensée d’abord pour le mobile, avec contact WhatsApp'),
    ],
    tech: l('Static website hosted on Netlify, deployed from GitHub.', 'Site statique hébergé sur Netlify, déployé depuis GitHub.'),
    preview: '/work/mai-deluxe.jpg',
    verify: 'Launched publicly on mai-deluxe.com, 22 Nov 2026.',
  },
  {
    slug: 'dior-braid-studio',
    visible: true,
    featured: true,
    name: 'Dior Braid Studio',
    sector: l('Beauty: private braiding studio', 'Beauté : studio privé de tresses'),
    industries: [],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'own',
    ownershipNote: l(
      'Website and booking system for an affiliated studio owned by the founder’s family. Not a third-party client engagement.',
      'Site et système de réservation d’un studio affilié, appartenant à la famille du fondateur. Il ne s’agit pas d’un mandat pour un client tiers.',
    ),
    url: 'https://diorbraidstudio1.netlify.app',
    summary: l(
      'A bilingual website for a private, appointment-only braiding studio in Laval, Québec, with interactive pricing, real-time online booking and an owner dashboard run from a phone.',
      'Un site bilingue pour un studio de tresses privé, sur rendez-vous, à Laval (Québec), avec une grille tarifaire interactive, la réservation en ligne en temps réel et un tableau de bord géré depuis un téléphone.',
    ),
    challenge: l(
      'Braiding prices depend on the style, the braid size, extensions and, for locs, how long it has been since the last retie. Clients kept asking for quotes by message, and the owner, working one client at a time, needed bookings she could approve without double-booking her day.',
      'Le prix d’une coiffure dépend du style, de la taille des tresses, des rajouts et, pour les locs, du temps écoulé depuis le dernier retie. Les clientes demandaient des devis par message, et la propriétaire, qui reçoit une cliente à la fois, avait besoin de réservations à valider sans risque de double réservation.',
    ),
    solution: l(
      'A luxury “haute couture” design with a pricing experience that does the quoting: a searchable service menu, size-by-size price cards from large to extra small, step-by-step microlocs pricing from consultation to installation and upkeep, and a retie estimate that adjusts to the weeks since the last visit. The estimate flows straight into a booking request on a live calendar.',
      'Un design de luxe « haute couture » avec une expérience tarifaire qui fait le devis : un menu de services avec recherche, des cartes de prix taille par taille, de large à extra-fin, un parcours microlocs étape par étape, de la consultation à l’installation et à l’entretien, et une estimation du retie qui s’ajuste selon les semaines écoulées depuis la dernière visite. L’estimation mène directement à une demande de rendez-vous sur un calendrier en temps réel.',
    ),
    features: [
      l('Interactive pricing: searchable menu, size-based price cards and a retie estimate based on weeks since the last visit', 'Tarifs interactifs : menu avec recherche, cartes de prix selon la taille et estimation du retie selon les semaines écoulées'),
      l('Estimator that turns the chosen style, size and options into a booking request', 'Estimateur qui transforme le style, la taille et les options choisis en demande de rendez-vous'),
      l('Real-time availability with protection against double booking', 'Disponibilités en temps réel avec protection contre les doubles réservations'),
      l('Owner approval, $30 deposit by Interac e-Transfer and clear cancellation policy', 'Validation par la propriétaire, acompte de 30 $ par virement Interac et politique d’annulation claire'),
      l('Mobile owner dashboard: calendar, confirm, propose a new time, block time off', 'Tableau de bord mobile : calendrier, confirmation, proposition d’un autre horaire, blocage de plages'),
      l('Email confirmations, owner notifications and automatic day-before reminders', 'Confirmations par e-mail, notifications à la propriétaire et rappels automatiques la veille'),
      l('Inspiration photo upload, lookbook gallery and newsletter sign-up', 'Envoi d’une photo d’inspiration, galerie lookbook et inscription à l’infolettre'),
      l('French and English versions', 'Versions française et anglaise'),
    ],
    tech: l(
      'Static site on Netlify with serverless functions for availability, bookings, reminders and the owner dashboard; content editable through a CMS.',
      'Site statique sur Netlify avec fonctions serverless pour les disponibilités, les réservations, les rappels et le tableau de bord ; contenus modifiables via un CMS.',
    ),
    preview: '/work/dior-braid-studio.jpg',
    verify: 'Live at diorbraidstudio1.netlify.app; update url when the final domain is bought.',
  },
  {
    slug: 'ker-teranga',
    visible: true,
    featured: true,
    name: 'Kër Téranga',
    sector: l('Hospitality and cultural experiences', 'Hospitalité et expériences culturelles'),
    industries: [],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'commissioned',
    ownershipNote: l('Website and booking system built for a client in Dakar.', 'Site et système de réservation réalisés pour une cliente à Dakar.'),
    url: 'https://kerteranga.com',
    summary: l(
      'A booking website for hands-on Senegalese cooking workshops in Dakar, built around thiéboudiène and the shared meal that follows.',
      'Un site de réservation pour des ateliers de cuisine sénégalaise à Dakar, autour du thiéboudiène et du repas partagé qui suit.',
    ),
    challenge: l(
      'Visitors and expatriates discover the workshops on social media, often from abroad. They needed to understand the experience, see real dates and reserve a seat, while the owner needed to manage bookings without a back-and-forth on the phone.',
      'Visiteurs et expatriés découvrent les ateliers sur les réseaux sociaux, souvent depuis l’étranger. Ils devaient comprendre l’expérience, voir les vraies dates et réserver une place, tandis que la propriétaire devait gérer les réservations sans multiplier les échanges au téléphone.',
    ),
    solution: l(
      'A warm, photo-led story of the workshop, from the market to the communal bowl, with the next available date and remaining seats on the first screen, an online reservation form, email confirmations and an owner dashboard to confirm bookings.',
      'Un récit chaleureux et illustré de l’atelier, du marché au bol commun, avec la prochaine date et les places restantes dès le premier écran, un formulaire de réservation en ligne, des confirmations par e-mail et un tableau de bord pour confirmer les réservations.',
    ),
    features: [
      l('Workshop calendar with remaining seats', 'Calendrier des ateliers avec places restantes'),
      l('Online reservation with email confirmation', 'Réservation en ligne avec confirmation par e-mail'),
      l('Owner dashboard to confirm and manage bookings', 'Tableau de bord pour confirmer et gérer les réservations'),
      l('Partner promo codes tracked per partner', 'Codes promo partenaires suivis par partenaire'),
      l('English and French versions', 'Versions anglaise et française'),
      l('Mobile-first layout with WhatsApp contact', 'Mise en page pensée d’abord pour le mobile, avec contact WhatsApp'),
    ],
    tech: l('Static front end on Netlify with a Supabase database for bookings.', 'Interface statique sur Netlify avec une base de données Supabase pour les réservations.'),
    preview: '/work/ker-teranga.jpg',
  },
  {
    slug: 'astou-toure',
    visible: true,
    featured: true,
    name: 'Astou Touré',
    sector: l('Beauty: hair braiding and styling', 'Beauté : tresses et coiffure'),
    industries: [],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'commissioned',
    ownershipNote: l('Website and business cards designed for a client in New York.', 'Site et cartes de visite conçus pour une cliente à New York.'),
    url: 'https://astoustyle.com',
    summary: l(
      'An editorial website for a New York braiding artist, presenting her work like a fashion magazine and taking appointment requests in three languages.',
      'Un site éditorial pour une artiste de la tresse à New York, qui présente son travail comme un magazine de mode et reçoit des demandes de rendez-vous en trois langues.',
    ),
    challenge: l(
      'Her work is her best argument, and her clientele speaks English, Spanish and French. The site had to put the craft first, feel premium and make it easy to request an appointment in the salon, at home or for an event.',
      'Son travail est son meilleur argument, et sa clientèle parle anglais, espagnol et français. Le site devait mettre le savoir-faire en avant, inspirer le haut de gamme et faciliter les demandes de rendez-vous en salon, à domicile ou pour un événement.',
    ),
    solution: l(
      'A fashion-magazine layout with an oversized wordmark and an AT monogram, a gallery of real client work, and an appointment request form with three appointment types, an optional inspiration photo and a confidentiality option.',
      'Une mise en page de magazine de mode avec un logotype surdimensionné et un monogramme AT, une galerie de réalisations réelles et un formulaire de demande de rendez-vous avec trois types de rendez-vous, photo d’inspiration facultative et option de confidentialité.',
    ),
    features: [
      l('Monogram, visual identity and business cards by Dalal Technologies', 'Monogramme, identité visuelle et cartes de visite par Dalal Technologies'),
      l('Editorial gallery of client work', 'Galerie éditoriale de réalisations'),
      l('Appointment requests: salon, on-location and special events', 'Demandes de rendez-vous : salon, à domicile et événements'),
      l('English, Spanish and French versions', 'Versions anglaise, espagnole et française'),
      l('Mobile-first layout', 'Mise en page pensée d’abord pour le mobile'),
    ],
    tech: l('React and TypeScript built with Vite, hosted on Netlify with Netlify Forms.', 'React et TypeScript assemblés avec Vite, hébergés sur Netlify avec Netlify Forms.'),
    preview: '/work/astou-toure.jpg',
  },
  {
    slug: 'juntu-market',
    visible: true,
    name: 'Juntu Market',
    sector: l('Retail: African and Caribbean grocery e-commerce', 'Commerce : épicerie africaine et caribéenne en ligne'),
    industries: ['retail'],
    category: 'demonstration',
    status: l('Store preview, launching soon', 'Aperçu de la boutique, lancement prochain'),
    ownership: 'commissioned',
    ownershipNote: l('Online store being built for a client in Memphis, Tennessee.', 'Boutique en ligne en cours de réalisation pour une cliente à Memphis, Tennessee.'),
    url: 'https://juntu-market-demo.netlify.app',
    summary: l(
      'An online grocery store for an African and Caribbean market in Memphis, with store pickup and shipping on eligible products.',
      'Une épicerie en ligne pour un marché africain et caribéen de Memphis, avec retrait en magasin et livraison des produits éligibles.',
    ),
    challenge: l(
      'Customers ordered by phone and the owner shipped by hand. The store needed a catalog people could browse and search by the names they actually use, and a checkout that handles pickup and shipping without creating an account.',
      'Les clients commandaient par téléphone et la propriétaire expédiait à la main. La boutique avait besoin d’un catalogue facile à parcourir et à rechercher avec les noms réellement utilisés, et d’une commande gérant retrait et livraison sans création de compte.',
    ),
    solution: l(
      'A mobile-first storefront with departments, search that understands local product names, the store’s own Juntu-label products, a cart and a guest checkout prepared for pickup and shipping.',
      'Une vitrine pensée d’abord pour le mobile, avec rayons, recherche qui comprend les noms locaux des produits, les produits de la marque Juntu, un panier et une commande sans compte préparée pour le retrait et la livraison.',
    ),
    features: [
      l('Shop by department with product pages', 'Achats par rayon avec fiches produits'),
      l('Search that matches local product names and spellings', 'Recherche qui reconnaît les noms et orthographes locaux des produits'),
      l('Cart and guest checkout', 'Panier et commande sans compte'),
      l('Free local pickup and shipping on eligible products', 'Retrait local gratuit et livraison des produits éligibles'),
      l('Mobile app-style navigation', 'Navigation de type application mobile'),
    ],
    tech: l('Static storefront on Netlify; payment platform being selected with the client.', 'Vitrine statique sur Netlify ; plateforme de paiement en cours de choix avec la cliente.'),
    disclosure: l('This is a preview of the store before launch. Prices and products are provisional.', 'Il s’agit d’un aperçu de la boutique avant son lancement. Les prix et les produits sont provisoires.'),
    preview: '/work/juntu-market.jpg',
  },
  {
    slug: 'lintel-meridian-advisory',
    visible: true,
    featured: true,
    name: 'Lintel & Meridian Advisory',
    sector: l('Infrastructure, technology advisory and industrial innovation', 'Infrastructures, conseil technologique et innovation industrielle'),
    industries: ['infrastructure'],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'own',
    ownershipNote: l(
      'Corporate website for an affiliated advisory firm. Not a third-party client engagement.',
      'Site d’entreprise d’un cabinet de conseil affilié. Il ne s’agit pas d’un mandat pour un client tiers.',
    ),
    url: 'https://lintelmeridian.com',
    summary: l(
      'A corporate website for a commercial origination firm that introduces specialist technology companies to real projects in the United States, Canada and the Gulf.',
      'Le site d’un cabinet d’origination commerciale qui présente des entreprises de technologies spécialisées à de vrais projets aux États-Unis, au Canada et dans le Golfe.',
    ),
    challenge: l(
      'Complex B2B services are hard to explain in a few seconds. The firm needed to be understood by technology suppliers and by project owners across several sectors, without sounding generic.',
      'Des services B2B complexes sont difficiles à expliquer en quelques secondes. Le cabinet devait être compris à la fois par des fournisseurs de technologies et par des porteurs de projets dans plusieurs secteurs, sans tomber dans le discours générique.',
    ),
    solution: l(
      'A sharp positioning statement, “Projects, introduced before the design is frozen”, an editorial design built around an architectural lintel motif, sector content written for search and a single contact path, published in English, French and Arabic.',
      'Un positionnement net, « des projets présentés avant que la conception ne soit figée », un design éditorial construit autour d’un motif architectural de linteau, des contenus sectoriels rédigés pour le référencement et un parcours de contact unique, en anglais, en français et en arabe.',
    ),
    features: [
      l('Logo and visual identity designed by Dalal Technologies', 'Logo et identité visuelle conçus par Dalal Technologies'),
      l('Editorial brand presentation with a custom architectural illustration', 'Présentation de marque éditoriale avec une illustration architecturale sur mesure'),
      l('Sector content: EV charging, water and wastewater, waste, thermal energy, building technology', 'Contenus sectoriels : recharge de véhicules électriques, eau et assainissement, déchets, énergie thermique, technologies du bâtiment'),
      l('English, French and Arabic versions', 'Versions anglaise, française et arabe'),
      l('Mobile-first layout', 'Mise en page pensée d’abord pour le mobile'),
      l('Contact form as the single inquiry path', 'Formulaire de contact comme unique point d’entrée'),
    ],
    tech: l('Static website hosted on Netlify.', 'Site statique hébergé sur Netlify.'),
    preview: '/work/lintel-meridian-advisory.jpg',
  },
  {
    slug: 'teranga-city',
    visible: true,
    featured: true,
    name: 'Teranga City',
    sector: l('Real estate, planned communities and investment', 'Immobilier, quartiers planifiés et investissement'),
    industries: ['real-estate'],
    category: 'published',
    status: l('Published website for a development initiative', 'Site en ligne pour une initiative en développement'),
    ownership: 'own',
    ownershipNote: l(
      'Website for an affiliated planned residential community initiative. The community itself is in its consultation phase and has not been built.',
      'Site d’une initiative affiliée de quartier résidentiel planifié. Le quartier est en phase de consultation et n’a pas été construit.',
    ),
    url: 'https://terangacity.net',
    summary: l(
      'A digital platform presenting Teranga City, a planned residential community concept in Senegal for diaspora and local families, and gathering their views before any design is fixed.',
      'Une plateforme numérique qui présente Teranga City, un concept de quartier résidentiel planifié au Sénégal pour les familles de la diaspora et du pays, et qui recueille leur avis avant que la conception ne soit arrêtée.',
    ),
    challenge: l(
      'Real-estate projects in the region often ask buyers for trust before they show a plan. The initiative needed to explain its approach, including financing, governance and risks, and to collect the views of future residents before choosing a site.',
      'Dans la région, les projets immobiliers demandent souvent la confiance des acheteurs avant de montrer un plan. L’initiative devait expliquer sa démarche, financement, gouvernance et risques compris, et recueillir l’avis des futurs résidents avant de choisir un site.',
    ),
    solution: l(
      'A long-form, story-led page that walks through the concept, the commitments, who finances and decides what, what could go wrong and how it is mitigated, and where the project stands. A consultation sign-up replaces any sales pitch: no sale is open and no payment is requested.',
      'Une page narrative qui présente le concept, les engagements, qui finance et qui décide, ce qui pourrait mal tourner et comment l’éviter, et l’état d’avancement. Une inscription à la consultation remplace tout argumentaire de vente : aucune vente n’est ouverte et aucun paiement n’est demandé.',
    ),
    features: [
      l('Logo and visual identity designed by Dalal Technologies', 'Logo et identité visuelle conçus par Dalal Technologies'),
      l('Project storytelling with a video presentation', 'Récit du projet avec présentation vidéo'),
      l('Sections on financing, governance and risk', 'Sections consacrées au financement, à la gouvernance et aux risques'),
      l('Transparent project-status section and FAQ', 'Section d’avancement transparente et FAQ'),
      l('Consultation sign-up form with confirmation email', 'Formulaire d’inscription à la consultation avec courriel de confirmation'),
      l('Multilingual content for local and diaspora audiences', 'Contenus multilingues pour les publics locaux et de la diaspora'),
    ],
    tech: l(
      'Static single-page site on Netlify with Netlify Forms; confirmation emails sent through a transactional email service.',
      'Site statique d’une page sur Netlify avec Netlify Forms ; courriels de confirmation envoyés par un service d’e-mail transactionnel.',
    ),
    disclosure: l(
      'Teranga City is a development initiative. It is not an existing or delivered community, and the site has not yet been chosen.',
      'Teranga City est une initiative en développement. Ce n’est pas un quartier existant ou livré, et le site n’a pas encore été choisi.',
    ),
    preview: '/work/teranga-city.jpg',
    verify: 'Features taken from the site source (Oct 2026). Source shows French, English, Spanish and Arabic strings; confirm which languages to list.',
  },
  {
    slug: 'cabinet-magaye-sene',
    visible: true,
    featured: true,
    name: 'Cabinet Magaye Sène',
    sector: l('Real estate appraisal and valuation', 'Expertise et évaluation immobilières'),
    industries: ['real-estate'],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'own',
    ownershipNote: l(
      'Professional website for an affiliated real estate appraisal firm in Dakar. Not a third-party client engagement.',
      'Site professionnel d’un cabinet d’expertise immobilière affilié, à Dakar. Il ne s’agit pas d’un mandat pour un client tiers.',
    ),
    url: 'https://magayesene-expert.com',
    summary: l(
      'A bilingual professional website for an independent real estate appraisal and valuation firm in Dakar, with a dedicated path for clients living abroad.',
      'Un site professionnel bilingue pour un cabinet indépendant d’expertise et d’évaluation immobilières à Dakar, avec un parcours dédié aux clients vivant à l’étranger.',
    ),
    challenge: l(
      'A registered appraiser needs to be found and trusted by individuals, businesses, institutions and members of the diaspora, while respecting the rules that limit how the profession may advertise.',
      'Un expert agréé doit être trouvé et inspirer confiance aux particuliers, entreprises, institutions et membres de la diaspora, tout en respectant les règles qui encadrent la communication de sa profession.',
    ),
    solution: l(
      'A sober, information-led site that explains each type of appraisal, how an assignment unfolds and how clients abroad can have a property assessed remotely, ending with a structured appraisal request form.',
      'Un site sobre et informatif qui présente chaque type d’expertise, le déroulement d’une mission et la manière dont les clients à l’étranger peuvent faire évaluer un bien à distance, avec un formulaire structuré de demande d’expertise.',
    ),
    features: [
      l('Logo and visual identity designed by Dalal Technologies', 'Logo et identité visuelle conçus par Dalal Technologies'),
      l('French and English versions with a language switch', 'Versions française et anglaise avec sélecteur de langue'),
      l('Appraisal services organized by client situation', 'Services d’expertise organisés selon la situation du client'),
      l('Step-by-step explanation of how an appraisal works', 'Explication pas à pas du déroulement d’une expertise'),
      l('Dedicated section for clients living abroad', 'Section dédiée aux clients vivant à l’étranger'),
      l('FAQ and legal notice', 'FAQ et mentions légales'),
      l('Appraisal request form with spam protection (Netlify Forms)', 'Formulaire de demande d’expertise protégé contre le spam (Netlify Forms)'),
    ],
    tech: l('Static website deployed on Netlify from GitHub.', 'Site statique déployé sur Netlify depuis GitHub.'),
    preview: '/work/cabinet-magaye-sene.jpg',
    verify: 'Custom domain magayesene-expert.com connected 31 Oct 2026.',
  },
  {
    slug: 'dalal-technologies',
    visible: true,
    name: 'Dalal Technologies',
    sector: l('Technology consulting and digital engineering', 'Conseil technologique et ingénierie numérique'),
    industries: [],
    category: 'published',
    status: l('Published', 'En ligne'),
    ownership: 'own',
    ownershipNote: l('Our own corporate website.', 'Notre propre site d’entreprise.'),
    url: 'https://dalaltechnologies.com',
    summary: l(
      'This website: a bilingual English and French corporate site with an interactive executive dashboard and a live AI-workflow demonstration.',
      'Ce site : un site d’entreprise bilingue anglais-français avec un tableau de bord de direction interactif et une démonstration de flux d’automatisation par l’IA.',
    ),
    challenge: l(
      'A young firm has to show what it can build, not only describe it, while staying honest about which work is published, demonstrated or still in development.',
      'Une jeune entreprise doit montrer ce qu’elle sait construire, pas seulement le décrire, tout en restant honnête sur ce qui est en ligne, en démonstration ou en développement.',
    ),
    solution: l(
      'A fast, pre-rendered site where the capabilities are demonstrated on the page itself: a dashboard that recalculates as filters change, an automation workflow with a human review step, and a portfolio that labels every project by status and ownership.',
      'Un site rapide et pré-rendu où les compétences se démontrent sur la page même : un tableau de bord qui se recalcule selon les filtres, un flux d’automatisation avec validation humaine et un portfolio qui indique le statut et la nature de chaque projet.',
    ),
    features: [
      l('Logo and visual identity designed in-house', 'Logo et identité visuelle conçus en interne'),
      l('Full English and French versions with hreflang tags', 'Versions anglaise et française complètes avec balises hreflang'),
      l('Interactive executive dashboard with custom SVG charts (synthetic data)', 'Tableau de bord interactif avec graphiques SVG sur mesure (données synthétiques)'),
      l('In-browser AI workflow demonstration with a human-in-the-loop step', 'Démonstration de flux IA dans le navigateur avec validation humaine'),
      l('Filterable portfolio with shareable URLs', 'Portfolio filtrable avec liens partageables'),
      l('Pages pre-rendered to static HTML; JavaScript loads only for interactive parts', 'Pages pré-rendues en HTML statique ; JavaScript chargé uniquement pour les parties interactives'),
      l('Automated end-to-end tests', 'Tests automatisés de bout en bout'),
    ],
    tech: l(
      'React 19 and TypeScript pre-rendered with esbuild, deployed on Netlify, tested with Playwright.',
      'React 19 et TypeScript pré-rendus avec esbuild, déployés sur Netlify, testés avec Playwright.',
    ),
    preview: '/work/dalal-technologies.jpg',
  },
  {
    slug: 'sant-yalla-boutique',
    visible: false, // hidden until confirmed / live
    name: 'Sant Yalla Boutique',
    sector: l('Retail and digital commerce', 'Commerce de détail et vente en ligne'),
    industries: ['retail'],
    category: 'development',
    status: l('In development', 'En développement'),
    ownership: 'tbc',
    ownershipNote: l('Website project for a fabric retailer in Dakar. Engagement terms to be confirmed.', 'Projet de site pour un commerce de tissus à Dakar. Modalités de l’engagement à confirmer.'),
    summary: l(
      'A product-catalogue website to give a Dakar fabric boutique and its new showroom visibility online.',
      'Un site catalogue pour donner de la visibilité en ligne à une boutique de tissus de Dakar et à son nouveau showroom.',
    ),
    challenge: l(
      'Customers discover fabric through word of mouth and messaging apps. The boutique has no place online where its range, its new showroom and its contact details can be found.',
      'Les clients découvrent les tissus par le bouche-à-oreille et les messageries. La boutique n’a aucun espace en ligne où trouver sa gamme, son nouveau showroom et ses coordonnées.',
    ),
    solution: l(
      'A simple, photo-led catalogue that staff can feed with photos and prices, with direct contact by messaging, designed to be maintained remotely.',
      'Un catalogue simple et visuel, alimenté par l’équipe avec photos et prix, avec contact direct par messagerie, conçu pour être géré à distance.',
    ),
    features: [
      l('Product catalogue organized by category', 'Catalogue de produits organisé par catégorie'),
      l('Showroom location and opening information', 'Adresse du showroom et informations pratiques'),
      l('Direct contact through messaging', 'Contact direct par messagerie'),
    ],
    verify: 'Confirm spelling (Sant Yalla / Sante Yalla), status, whether the owner agrees to be shown, and any live URL.',
  },
  {
    slug: 'sankara-mbaye',
    visible: false, // hidden until confirmed / live
    name: 'Sankara Mbaye',
    sector: l('Creator and media', 'Créateur de contenu et médias'),
    industries: [],
    category: 'development',
    status: l('In development', 'En développement'),
    ownership: 'tbc',
    ownershipNote: l('Official website project for a content creator. Engagement terms to be confirmed.', 'Projet de site officiel pour un créateur de contenu. Modalités de l’engagement à confirmer.'),
    summary: l(
      'A bilingual French and English official website for a Senegalese content creator based in the United States.',
      'Un site officiel bilingue français-anglais pour un créateur de contenu sénégalais installé aux États-Unis.',
    ),
    challenge: l(
      'A creator’s audience is spread across social platforms that he does not control. Partners and audiences need one official address.',
      'L’audience d’un créateur est dispersée sur des plateformes qu’il ne maîtrise pas. Partenaires et publics ont besoin d’une adresse officielle unique.',
    ),
    solution: l(
      'A bilingual official site that gathers his presence and gives partners a clear way to get in touch.',
      'Un site officiel bilingue qui rassemble sa présence et offre aux partenaires un moyen clair de le contacter.',
    ),
    features: [
      l('French and English content', 'Contenus en français et en anglais'),
      l('Single official home for social channels', 'Point d’entrée officiel vers les réseaux sociaux'),
      l('Partnership contact path', 'Parcours de contact pour les partenariats'),
    ],
    verify: 'Brief said "service category to be confirmed". Confirm category, status, live URL and the client’s consent to be listed.',
  },
  {
    slug: 'o3s',
    visible: false, // hidden until confirmed / live
    name: 'O3S',
    sector: l('Energy services, fleet and equipment operations', 'Services énergétiques, flottes et équipements'),
    industries: ['infrastructure'],
    category: 'development',
    status: l('Concept', 'Concept'),
    ownership: 'proposal',
    ownershipNote: l('Unsolicited proposal. Not commissioned.', 'Proposition spontanée. Non commandée.'),
    summary: l(
      'A bilingual corporate website and a client-portal concept for an oil and gas support-services company in Senegal.',
      'Un site d’entreprise bilingue et un concept de portail client pour une société de services pétroliers et gaziers au Sénégal.',
    ),
    challenge: l(
      'Service companies in the energy sector manage fleets, equipment and service requests for demanding clients, often through phone calls and spreadsheets.',
      'Les sociétés de services du secteur énergétique gèrent flottes, équipements et demandes d’intervention pour des clients exigeants, souvent par téléphone et tableur.',
    ),
    solution: l(
      'A corporate website in French and English, with an illustrative client-portal concept for service requests and equipment status.',
      'Un site d’entreprise en français et en anglais, accompagné d’un concept illustratif de portail client pour les demandes d’intervention et l’état des équipements.',
    ),
    features: [
      l('Bilingual corporate website', 'Site d’entreprise bilingue'),
      l('Illustrative service-request workflow', 'Circuit illustratif de demande d’intervention'),
      l('Equipment and fleet status concept', 'Concept de suivi des équipements et de la flotte'),
    ],
    verify: 'Unsolicited proposal: consider hiding (visible: false) until O3S responds. Confirm the portal concept exists before publishing.',
  },
  {
    slug: 'dealer-performance-intelligence',
    visible: false, // hidden until confirmed / live
    name: 'ServiceOps: Dealer Performance Intelligence',
    sector: l('Automotive aftersales analytics', 'Analyse de l’après-vente automobile'),
    industries: ['automotive'],
    category: 'development',
    status: l('Concept', 'Concept'),
    ownership: 'independent',
    ownershipNote: l(
      'Independent concept. Uses only synthetic, anonymized data. It contains no employer or dealer information.',
      'Concept indépendant. Utilise uniquement des données synthétiques et anonymisées. Ne contient aucune information d’employeur ou de concessionnaire.',
    ),
    summary: l(
      'A business intelligence and KPI decision-support concept for automotive parts and service networks.',
      'Un concept d’intelligence d’affaires et d’aide à la décision par indicateurs pour les réseaux pièces et service automobiles.',
    ),
    challenge: l(
      'Field managers responsible for many dealerships receive large volumes of scorecard data but little help deciding which gap to address first, and with whom.',
      'Les responsables terrain qui suivent de nombreuses concessions reçoivent beaucoup de données de performance mais peu d’aide pour décider quel écart traiter en premier, et avec qui.',
    ),
    solution: l(
      'A concept that ranks KPI gaps by impact, links each gap to likely root causes and produces a short action plan for the next dealer visit.',
      'Un concept qui classe les écarts d’indicateurs par impact, relie chaque écart à ses causes probables et produit un court plan d’action pour la prochaine visite en concession.',
    ),
    features: [
      l('KPI gap ranking by business impact', 'Classement des écarts par impact économique'),
      l('Root-cause prompts for each indicator', 'Pistes de causes pour chaque indicateur'),
      l('Visit-ready action plans', 'Plans d’action prêts pour la visite'),
    ],
    disclosure: l(
      'Illustrative concept using synthetic data only. It is not affiliated with, and does not use information from, any manufacturer or dealer.',
      'Concept illustratif utilisant uniquement des données synthétiques. Il n’est affilié à aucun constructeur ou concessionnaire et n’utilise aucune de leurs informations.',
    ),
    verify: 'Confirm nothing in this concept reproduces employer tools or proprietary data before publishing.',
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
