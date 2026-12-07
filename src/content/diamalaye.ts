import type { L } from '../i18n/ui';

/**
 * Flagship case study: Diamalaye Home Remodeling (Columbus, Ohio).
 * Every text has an English and a French version side by side.
 *
 * Honesty rules for this page (from the project brief):
 * - No invented revenue, leads, conversion rates, customer counts or financial results.
 * - Application screenshots use demonstration data only (real customer records removed).
 * - Mockups are labeled as designs or concepts until the physical item is delivered or installed.
 * - The testimonial is shown only once the client has approved its final wording (see `testimonial`).
 */
const l = (en: string, fr: string): L => ({ en, fr });

export const CASE_PATH = 'case-studies/diamalaye-remodeling';
export const CLIENT_URL = 'https://diamalayeremodeling.com';
const IMG = '/case-studies/diamalaye-remodeling';

export type Shot = { src: string; w: number; h: number; alt: L };
const shot = (path: string, w: number, h: number, alt: L): Shot => ({ src: `${IMG}/${path}`, w, h, alt });

export const shots = {
  siteHome: shot('website/diamalaye-website-mobile-home.jpg', 860, 1591, l(
    'Diamalaye Home Remodeling website on a phone: hero with a completed white kitchen remodel, the headline “Building Better Homes. Bringing Peace of Mind.” and sticky Call and Request an Estimate buttons',
    'Le site de Diamalaye Home Remodeling sur téléphone : bannière avec une cuisine blanche rénovée, le titre « Building Better Homes. Bringing Peace of Mind. » et les boutons fixes Appeler et Demander un devis',
  )),
  siteServices: shot('website/diamalaye-website-mobile-services.jpg', 860, 1677, l(
    'Mobile services page of the Diamalaye website with photo cards for kitchen remodeling, bathroom remodeling, basement finishing and interior remodeling',
    'Page des services du site Diamalaye sur mobile, avec des cartes photo pour la rénovation de cuisine, de salle de bain, l’aménagement de sous-sol et la rénovation intérieure',
  )),
  reviewCard: shot('google-review/diamalaye-google-review-qr-card.jpg', 900, 1334, l(
    'Branded Google review card for Diamalaye Home Remodeling with the company logo and a QR code that opens the Google review form',
    'Carte d’avis Google aux couleurs de Diamalaye Home Remodeling, avec le logo et un code QR qui ouvre le formulaire d’avis Google',
  )),
  eCard: shot('digital-cards/diamalaye-electronic-business-card.jpg', 860, 1547, l(
    'Electronic business card for Mamadou Ane, Owner of Diamalaye Home Remodeling, with tap-to-call phone, email, website and a checklist of remodeling services',
    'Carte de visite électronique de Mamadou Ane, propriétaire de Diamalaye Home Remodeling, avec téléphone, e-mail et site cliquables et la liste des services de rénovation',
  )),
  quotesApp: shot('apps/diamalaye-quotes-invoices-app-demo.jpg', 860, 1574, l(
    'Quotes and Invoices app built for Diamalaye, showing New quote and New invoice buttons, a search field and three quotes with status labels. Demonstration data.',
    'Application Devis et Factures créée pour Diamalaye, avec les boutons Nouveau devis et Nouvelle facture, un champ de recherche et trois devis avec leur statut. Données de démonstration.',
  )),
  booksApp: shot('apps/diamalaye-business-books-app.jpg', 860, 1442, l(
    'Books app built for Diamalaye with buttons to log hours, pay a worker, add an expense or record money in, and a yearly summary of money in, expenses, worker pay and profit',
    'Application de suivi comptable créée pour Diamalaye, avec des boutons pour saisir des heures, payer un ouvrier, ajouter une dépense ou un encaissement, et un bilan annuel des recettes, dépenses, salaires et bénéfices',
  )),
  van: shot('vehicle/diamalaye-cargo-van-wrap-concept.jpg', 900, 1599, l(
    'Vehicle wrap concept on the Diamalaye cargo van: green and white graphics with the logo, services, phone number and website on the side and rear doors',
    'Concept d’habillage du fourgon Diamalaye : graphismes vert et blanc avec le logo, les services, le téléphone et le site sur le flanc et les portes arrière',
  )),
};

export const apparel: Shot[] = [
  shot('apparel/diamalaye-tshirt-back.jpg', 900, 900, l('Back of a forest-green Diamalaye crew T-shirt listing services, phone number and website', 'Dos d’un T-shirt d’équipe Diamalaye vert forêt avec les services, le téléphone et le site')),
  shot('apparel/diamalaye-tshirt-front.jpg', 900, 900, l('Forest-green Diamalaye T-shirt with the logo on the left chest', 'T-shirt Diamalaye vert forêt avec le logo côté cœur')),
  shot('apparel/diamalaye-hoodie-back.jpg', 900, 900, l('Back of a Diamalaye hoodie with the services list, phone number and website', 'Dos d’un sweat à capuche Diamalaye avec la liste des services, le téléphone et le site')),
  shot('apparel/diamalaye-hoodie-front.jpg', 900, 900, l('Front of a forest-green Diamalaye hoodie with a small chest logo', 'Devant d’un sweat à capuche Diamalaye vert forêt avec un petit logo poitrine')),
  shot('apparel/diamalaye-long-sleeve-back.jpg', 900, 900, l('Back of a Diamalaye long-sleeve work shirt with services and contact details', 'Dos d’un t-shirt de travail à manches longues Diamalaye avec les services et les coordonnées')),
  shot('apparel/diamalaye-long-sleeve-front.jpg', 900, 900, l('Front of a Diamalaye long-sleeve work shirt with the chest logo', 'Devant d’un t-shirt de travail à manches longues Diamalaye avec le logo poitrine')),
  shot('apparel/diamalaye-hoodie-folded.jpg', 900, 900, l('Folded Diamalaye hoodie showing the white chest logo', 'Sweat à capuche Diamalaye plié, logo blanc visible')),
  shot('apparel/diamalaye-tshirt-folded.jpg', 900, 900, l('Folded Diamalaye T-shirt showing the stacked logo', 'T-shirt Diamalaye plié, logo empilé visible')),
];

/** Client palette, from the delivered logo package. */
export const clientPalette = [
  { name: 'Forest', hex: '#0E4B2F' },
  { name: 'Sage', hex: '#7FA98A' },
  { name: 'Mint', hex: '#BFE6D1' },
  { name: 'Gold', hex: '#C9A227' },
  { name: 'Cream', hex: '#F7F7EF' },
];

export const homeFeature = {
  eyebrow: l('Featured client success story · United States', 'Réussite client à la une · États-Unis'),
  title: l('From Skilled Craftsmanship to a Complete Business Ecosystem.', 'Du savoir-faire artisanal à un écosystème d’entreprise complet.'),
  body: [
    l(
      'Diamalaye Remodeling had the experience, craftsmanship and dedication to deliver exceptional work. What the company needed was a professional digital presence and practical business tools that reflected the quality of its services.',
      'Diamalaye Remodeling avait l’expérience, le savoir-faire et l’engagement nécessaires pour livrer un travail d’exception. Il lui manquait une présence numérique professionnelle et des outils de gestion concrets, à la hauteur de la qualité de ses services.',
    ),
    l(
      'Within one week, Dalal Technologies delivered and reviewed a comprehensive transformation covering brand identity, website development, local visibility, customer engagement, branded merchandise and custom business management applications.',
      'En une semaine, Dalal Technologies a livré et validé avec le client une transformation complète : identité de marque, site web, visibilité locale, relation client, articles de marque et applications de gestion sur mesure.',
    ),
  ],
  primary: l('Explore the Transformation', 'Découvrir la transformation'),
  secondary: l('Transform Your Business', 'Transformer votre entreprise'),
  tags: [l('Brand identity', 'Identité de marque'), l('Website', 'Site web'), l('Local visibility', 'Visibilité locale'), l('2 custom apps', '2 applications sur mesure'), l('Branded apparel', 'Tenues de marque')],
  location: l('Columbus, Ohio', 'Columbus, Ohio'),
};

export const cs = {
  metaTitle: l(
    'Case study: digital transformation for a remodeling contractor in Columbus, Ohio',
    'Étude de cas : transformation numérique d’une entreprise de rénovation à Columbus (Ohio)',
  ),
  metaDescription: l(
    'How Dalal Technologies delivered branding, a remodeling company website, local SEO, Google reviews tools and custom invoicing and business management apps for Diamalaye Home Remodeling within one week.',
    'Comment Dalal Technologies a livré en une semaine l’identité de marque, le site web, le référencement local, les outils d’avis Google et des applications de facturation et de gestion sur mesure pour Diamalaye Home Remodeling.',
  ),
  crumb: l('Diamalaye Home Remodeling', 'Diamalaye Home Remodeling'),
  eyebrow: l('Client success story · Columbus, Ohio, United States', 'Réussite client · Columbus, Ohio, États-Unis'),
  title: l('A Complete Business Transformation. Delivered Within One Week.', 'Une transformation complète de l’entreprise. Livrée en une semaine.'),
  subtitle: l(
    'How Dalal Technologies helped an established Ohio remodeling company strengthen its professional identity, showcase its craftsmanship and simplify its business operations through technology.',
    'Comment Dalal Technologies a aidé une entreprise de rénovation établie dans l’Ohio à affirmer son identité professionnelle, à mettre en valeur son savoir-faire et à simplifier sa gestion grâce à la technologie.',
  ),
  visitSite: l('Visit diamalayeremodeling.com', 'Visiter diamalayeremodeling.com'),
  consult: l('Request a Free Business Consultation', 'Demander une consultation gratuite'),
  indicators: [
    { k: l('Within 1 week', 'En 1 semaine'), v: l('Implementation and review', 'Mise en œuvre et validation') },
    { k: l('2', '2'), v: l('Custom business applications', 'Applications de gestion sur mesure') },
    { k: l('Complete', 'Complet'), v: l('Brand ecosystem', 'Écosystème de marque') },
    { k: l('Residential & commercial', 'Résidentiel et commercial'), v: l('Remodeling contractor', 'Entreprise de rénovation') },
  ],
  facts: [
    { k: l('Client', 'Client'), v: l('Diamalaye Home Remodeling (Diamalaye Construction LLC)', 'Diamalaye Home Remodeling (Diamalaye Construction LLC)') },
    { k: l('Location', 'Localisation'), v: l('Columbus, Ohio, United States', 'Columbus, Ohio, États-Unis') },
    { k: l('Industry', 'Secteur'), v: l('Residential and commercial remodeling', 'Rénovation résidentielle et commerciale') },
    { k: l('Project type', 'Type de projet'), v: l('Complete business branding and digital transformation', 'Identité de marque complète et transformation numérique') },
    { k: l('Timeframe', 'Délai'), v: l('Within one week, including implementation and client review', 'Une semaine, mise en œuvre et validation client comprises') },
  ],
  challengeLabel: l('The client’s challenge', 'Le défi du client'),
  challengeTitle: l('Proven craftsmanship. Infrastructure that had not caught up.', 'Un savoir-faire éprouvé. Des outils qui n’avaient pas suivi.'),
  challenge: [
    l(
      'Diamalaye Remodeling brought years of hands-on industry experience and an extensive portfolio of real residential and commercial projects.',
      'Diamalaye Remodeling apportait des années d’expérience de terrain et un large portfolio de vrais chantiers résidentiels et commerciaux.',
    ),
    l(
      'However, its existing business infrastructure did not fully communicate the breadth of its expertise or provide the digital tools needed to simplify everyday administrative work.',
      'Pourtant, ses outils existants ne reflétaient pas toute l’étendue de son expertise et ne lui offraient pas les moyens numériques de simplifier le travail administratif quotidien.',
    ),
    l(
      'The opportunity was to create a unified professional identity and equip the business with practical, accessible technology designed around its actual needs.',
      'L’enjeu : créer une identité professionnelle unifiée et doter l’entreprise d’une technologie pratique et accessible, pensée autour de ses besoins réels.',
    ),
  ],
  solutionLabel: l('The solution', 'La solution'),
  solutionTitle: l('Five coordinated workstreams, one consistent business.', 'Cinq chantiers coordonnés, une seule entreprise cohérente.'),
  solutionLead: l(
    'Each piece was designed to work with the others: the same identity on the website, the review card, the crew’s clothing, the van and the owner’s own tools.',
    'Chaque élément a été conçu pour fonctionner avec les autres : la même identité sur le site, la carte d’avis, les tenues de l’équipe, le fourgon et les outils du propriétaire.',
  ),
  nav: [
    l('Brand identity', 'Identité de marque'),
    l('Website', 'Site web'),
    l('Local visibility', 'Visibilité locale'),
    l('Business apps', 'Applications'),
    l('Field branding', 'Marque sur le terrain'),
  ],

  brand: {
    n: '01',
    label: l('Professional brand identity', 'Identité de marque professionnelle'),
    title: l('An identity that looks established everywhere the customer meets it.', 'Une identité qui inspire confiance partout où le client la rencontre.'),
    body: l(
      'Consistent branding is what makes a small company recognizable from one touchpoint to the next. The same shield, colors and lettering now appear on the website, the business cards, the digital card shared by text message, the review card and the crew’s clothing, so every interaction reinforces the same professional impression.',
      'Une marque cohérente rend une petite entreprise reconnaissable d’un point de contact à l’autre. Le même écusson, les mêmes couleurs et la même typographie figurent désormais sur le site, les cartes de visite, la carte numérique partagée par SMS, la carte d’avis et les tenues de l’équipe : chaque échange renforce la même image professionnelle.',
    ),
    items: [
      l('Custom logo and visual identity', 'Logo et identité visuelle sur mesure'),
      l('Professional color palette', 'Palette de couleurs professionnelle'),
      l('Printed business cards', 'Cartes de visite imprimées'),
      l('Electronic business card', 'Carte de visite électronique'),
      l('QR-enabled contact sharing', 'Partage des coordonnées par code QR'),
    ],
    logoCaption: l('Primary logo and palette', 'Logo principal et palette'),
    cardCaption: l('Printed business card design, front and back. Cards ordered and in production.', 'Maquette de la carte de visite imprimée, recto et verso. Cartes commandées, en cours d’impression.'),
    eCardCaption: l('Electronic business card, shared by link or QR code.', 'Carte de visite électronique, partagée par lien ou code QR.'),
    owner: l('Owner', 'Propriétaire'),
  },

  web: {
    n: '02',
    label: l('Website and digital presence', 'Site web et présence numérique'),
    title: l('A website that shows the work before the first phone call.', 'Un site qui montre le travail avant même le premier appel.'),
    body: l(
      'Most homeowners first meet a contractor on their phone. The website was built mobile-first around real project photography and video, clear service pages and two actions that are always one tap away: call, or request an estimate.',
      'La plupart des propriétaires découvrent un artisan sur leur téléphone. Le site a été conçu d’abord pour le mobile, autour de vraies photos et vidéos de chantiers, de pages de services claires et de deux actions toujours à portée de doigt : appeler ou demander un devis.',
    ),
    items: [
      l('Responsive website design', 'Design web adaptatif'),
      l('Clear service navigation', 'Navigation claire par service'),
      l('Authentic construction photography and videos', 'Photos et vidéos authentiques des chantiers'),
      l('Detailed project portfolio', 'Portfolio de réalisations détaillé'),
      l('Local SEO implementation', 'Référencement local'),
      l('Mobile-friendly estimate requests', 'Demandes de devis adaptées au mobile'),
      l('Direct calling functionality', 'Appel direct en un geste'),
      l('Residential and commercial service presentation', 'Présentation des services résidentiels et commerciaux'),
    ],
    captions: [l('Home page', 'Page d’accueil'), l('Services', 'Services')],
  },

  local: {
    n: '03',
    label: l('Local visibility and customer reputation', 'Visibilité locale et réputation'),
    title: l('Easier to find, easier to contact, easier to review.', 'Plus facile à trouver, à contacter et à évaluer.'),
    body: l(
      'Local customers search, compare and call. We set up and branded the company’s Google Business Profile, kept its name, phone and website consistent everywhere, and gave the crew simple tools to share contact details and invite feedback on the spot.',
      'Les clients locaux cherchent, comparent et appellent. Nous avons créé et habillé la fiche d’établissement Google de l’entreprise, harmonisé partout son nom, son téléphone et son site, et donné à l’équipe des outils simples pour partager ses coordonnées et recueillir des avis sur place.',
    ),
    items: [
      l('Google Business Profile setup and branding', 'Création et habillage de la fiche d’établissement Google'),
      l('Google review QR code', 'Code QR vers les avis Google'),
      l('Branded customer review materials', 'Supports d’avis clients aux couleurs de la marque'),
      l('Electronic business card', 'Carte de visite électronique'),
      l('Simplified contact sharing', 'Partage simplifié des coordonnées'),
      l('Consistent digital business information', 'Informations d’entreprise cohérentes en ligne'),
    ],
    honest: l(
      'The review card is handed to every customer at the end of a job. Diamalaye asks for honest feedback from all of them, whatever their experience, because an accurate public record is worth more than a perfect one.',
      'La carte d’avis est remise à chaque client en fin de chantier. Diamalaye sollicite un avis sincère de tous, quelle que soit leur expérience, car un historique public fidèle vaut mieux qu’un historique parfait.',
    ),
    reviewCaption: l('Google review card with QR code', 'Carte d’avis Google avec code QR'),
    eCardCaption: l('Digital card for one-tap contact sharing', 'Carte numérique pour partager ses coordonnées en un geste'),
  },

  apps: {
    n: '04',
    label: l('Custom business management applications', 'Applications de gestion sur mesure'),
    title: l('Two applications built around how the owner actually works.', 'Deux applications conçues autour de la façon dont le propriétaire travaille vraiment.'),
    body: l(
      'Paperwork follows a contractor home every evening. Instead of adapting the business to generic software, we built two branded tools that match the owner’s day: one to see where the money goes, one to send professional documents from the job site.',
      'La paperasse suit l’artisan jusque chez lui chaque soir. Plutôt que d’adapter l’entreprise à un logiciel générique, nous avons créé deux outils à ses couleurs, calqués sur sa journée : l’un pour savoir où va l’argent, l’autre pour envoyer des documents professionnels depuis le chantier.',
    ),
    list: [
      {
        n: l('Application 01', 'Application 01'),
        title: l('Business Management & Expense Tracking', 'Gestion d’entreprise et suivi des dépenses'),
        body: l(
          'A custom business management application designed to give the owner greater visibility over everyday financial activity.',
          'Une application de gestion sur mesure qui donne au propriétaire une vision plus claire de l’activité financière au quotidien.',
        ),
        features: [
          l('Employee work-hour tracking', 'Suivi des heures des employés'),
          l('Worker payment tracking', 'Suivi des paiements aux ouvriers'),
          l('Business expense recording', 'Saisie des dépenses'),
          l('Revenue tracking', 'Suivi des recettes'),
          l('Profit overview', 'Vue d’ensemble du bénéfice'),
          l('Monthly and annual summaries', 'Bilans mensuels et annuels'),
          l('Cross-device synchronization', 'Synchronisation entre appareils'),
          l('Mobile-friendly dashboard', 'Tableau de bord adapté au mobile'),
        ],
        shot: 'booksApp' as const,
        note: l('Shown as delivered, before any entries were logged.', 'Présentée telle que livrée, avant toute saisie.'),
      },
      {
        n: l('Application 02', 'Application 02'),
        title: l('Quotes & Invoices', 'Devis et factures'),
        body: l(
          'A custom branded application that allows the owner to prepare professional customer documents directly from a phone or computer.',
          'Une application sur mesure, aux couleurs de l’entreprise, qui permet au propriétaire de préparer des documents clients professionnels depuis un téléphone ou un ordinateur.',
        ),
        features: [
          l('Customer estimates', 'Devis clients'),
          l('Professional invoices', 'Factures professionnelles'),
          l('Branded documents', 'Documents à l’image de la marque'),
          l('Customer and project records', 'Fiches clients et chantiers'),
          l('Document status tracking', 'Suivi du statut des documents'),
          l('Searchable records', 'Recherche dans l’historique'),
          l('Cross-device access', 'Accès depuis tous les appareils'),
        ],
        shot: 'quotesApp' as const,
        note: l('Demonstration data. Real customer names and amounts have been replaced.', 'Données de démonstration. Les noms et montants réels des clients ont été remplacés.'),
      },
    ],
    statement: l(
      'We don’t just build websites. We create practical digital tools that help business owners spend less time managing paperwork and more time running their businesses.',
      'Nous ne faisons pas que des sites web. Nous créons des outils numériques concrets pour que les chefs d’entreprise passent moins de temps sur la paperasse et plus de temps à faire tourner leur activité.',
    ),
    privacy: l(
      'Privacy first: every application screenshot on this page uses demonstration data. No real customer records are published.',
      'Confidentialité d’abord : toutes les captures d’applications de cette page utilisent des données de démonstration. Aucune donnée client réelle n’est publiée.',
    ),
  },

  field: {
    n: '05',
    label: l('Physical branding and field marketing', 'Marque physique et marketing de terrain'),
    title: l('The brand on the job site, on the crew and on the road.', 'La marque sur le chantier, sur l’équipe et sur la route.'),
    body: l(
      'A remodeling company is judged in the driveway as much as online. We designed crew apparel, vehicle graphics and printed materials so the team looks like one professional company from the first knock on the door.',
      'Une entreprise de rénovation est jugée dans l’allée autant qu’en ligne. Nous avons conçu les tenues de l’équipe, l’habillage des véhicules et les supports imprimés pour que l’équipe ait l’allure d’une même entreprise professionnelle dès le premier coup de sonnette.',
    ),
    items: [
      l('Branded employee T-shirts', 'T-shirts d’équipe à la marque'),
      l('Professional hoodies', 'Sweats à capuche professionnels'),
      l('Long-sleeve workwear', 'Tenues de travail à manches longues'),
      l('Commercial vehicle graphics', 'Habillage de véhicule utilitaire'),
      l('Vinyl signage', 'Signalétique en vinyle'),
      l('Branded safety equipment concepts', 'Concepts d’équipements de sécurité à la marque'),
    ],
    apparelTitle: l('Crew apparel', 'Tenues de l’équipe'),
    apparelBadge: l('Design mockups', 'Maquettes'),
    apparelNote: l(
      'Product mockups of the approved designs: logo on the left chest, full services list and contact details on the back.',
      'Maquettes produit des designs validés : logo côté cœur, liste complète des services et coordonnées au dos.',
    ),
    vanTitle: l('Commercial vehicle graphics', 'Habillage du véhicule utilitaire'),
    vanBadge: l('Concept · not yet installed', 'Concept · pas encore posé'),
    vanNote: l(
      'Wrap concept shown on the company’s cargo van, with privacy-rated vinyl planned for the rear and side windows. Installation quotes are in progress.',
      'Concept d’habillage présenté sur le fourgon de l’entreprise, avec un vinyle occultant prévu pour les vitres arrière et latérales. Les devis de pose sont en cours.',
    ),
    printTitle: l('Printed and safety materials', 'Supports imprimés et équipements de sécurité'),
    printItems: [
      { t: l('Business cards', 'Cartes de visite'), s: l('Approved design · in production', 'Design validé · en impression') },
      { t: l('Google review cards', 'Cartes d’avis Google'), s: l('Approved design', 'Design validé') },
      { t: l('Hard-hat logo stickers', 'Autocollants de casque'), s: l('Approved design', 'Design validé') },
      { t: l('Removable door magnets for the second vehicle', 'Magnets de portière amovibles pour le second véhicule'), s: l('Concept', 'Concept') },
    ],
  },

  outcomeLabel: l('Project outcome', 'Résultat'),
  outcomeTitle: l('Built to Look Professional. Designed to Work Better.', 'Conçu pour inspirer confiance. Pensé pour mieux travailler.'),
  outcome: [
    l(
      'Diamalaye Remodeling now has a coordinated professional identity supported by a comprehensive website, customer engagement tools and custom business applications.',
      'Diamalaye Remodeling dispose désormais d’une identité professionnelle cohérente, appuyée par un site complet, des outils de relation client et des applications de gestion sur mesure.',
    ),
    l(
      'Customers can explore the company’s services, review examples of real workmanship and contact the business through a straightforward mobile experience.',
      'Les clients peuvent découvrir les services de l’entreprise, voir des exemples de vrais chantiers et la contacter grâce à une expérience mobile simple.',
    ),
    l(
      'The owner can manage estimates, invoices, employee hours, payments and expenses using tools designed specifically around his daily business activities.',
      'Le propriétaire gère devis, factures, heures, paiements et dépenses avec des outils conçus spécialement autour de son activité quotidienne.',
    ),
    l(
      'The implementation and client review were completed within one week, demonstrating Dalal Technologies’ ability to deliver comprehensive, coordinated business solutions efficiently.',
      'La mise en œuvre et la validation par le client ont été bouclées en une semaine, ce qui illustre la capacité de Dalal Technologies à livrer efficacement des solutions complètes et coordonnées.',
    ),
    l(
      'Initial customer feedback has been positive, particularly regarding the website’s ease of navigation and detailed service information.',
      'Les premiers retours des clients sont positifs, en particulier sur la facilité de navigation du site et le détail des informations sur les services.',
    ),
  ],
  delivered: l('What was delivered', 'Ce qui a été livré'),
  deliveredList: [
    l('Logo, palette and brand package', 'Logo, palette et kit de marque'),
    l('Mobile-first website with local SEO', 'Site pensé pour le mobile, avec référencement local'),
    l('Google Business Profile and review card', 'Fiche Google et carte d’avis'),
    l('Printed and electronic business cards', 'Cartes de visite imprimées et électroniques'),
    l('Business management & expense app', 'Application de gestion et de dépenses'),
    l('Quotes & invoices app', 'Application devis et factures'),
    l('Crew apparel designs', 'Designs des tenues d’équipe'),
    l('Vehicle graphics concept', 'Concept d’habillage de véhicule'),
  ],

  /**
   * Client testimonial. Leave `quote` empty until Mamadou Ane approves the final wording.
   * The section stays hidden while it is empty. Do not write or paraphrase a quote on his behalf.
   * `googleReviewUrl`: link to his public Google review, once it exists.
   */
  testimonial: {
    quote: '',
    name: 'Mamadou Ane',
    role: l('Owner, Diamalaye Home Remodeling', 'Propriétaire, Diamalaye Home Remodeling'),
    googleReviewUrl: '',
    label: l('In the client’s words', 'Le mot du client'),
    readOnGoogle: l('Read the review on Google', 'Lire l’avis sur Google'),
  },

  cta: {
    title: l('You Focus on Your Craft. We’ll Build the Systems That Support Your Business.', 'Concentrez-vous sur votre métier. Nous bâtissons les outils qui soutiennent votre entreprise.'),
    body: [
      l(
        'Whether you run a construction company, remodeling business or local service company, Dalal Technologies can help you establish a professional brand, strengthen your digital presence and simplify your business operations.',
        'Que vous dirigiez une entreprise de construction, de rénovation ou de services de proximité, Dalal Technologies vous aide à bâtir une marque professionnelle, à renforcer votre présence en ligne et à simplifier votre gestion.',
      ),
      l(
        'From websites and branding to custom applications, we build solutions around the way your business actually works.',
        'Des sites web et de l’identité de marque jusqu’aux applications sur mesure, nous construisons des solutions autour de la façon dont votre entreprise fonctionne vraiment.',
      ),
    ],
    primary: l('Request a Free Business Consultation', 'Demander une consultation gratuite'),
    secondary: l('Explore Our Services', 'Découvrir nos expertises'),
    reach: l('Prefer to talk first?', 'Vous préférez en parler d’abord ?'),
  },
  related: l('Related capabilities', 'Expertises liées'),
  moreWork: l('More client work', 'Autres réalisations'),
};

/** Industry inquiry form copy. Submissions go to the existing Netlify "contact" form. */
export const inquiry = {
  title: l('Request a free business consultation', 'Demander une consultation gratuite'),
  intro: l('Tell us about your business and what you need. A few details are enough to begin.', 'Parlez-nous de votre entreprise et de vos besoins. Quelques détails suffisent pour commencer.'),
  name: l('Full name', 'Nom complet'),
  company: l('Business name', 'Nom de l’entreprise'),
  email: l('Email', 'E-mail'),
  phone: l('Phone', 'Téléphone'),
  optional: l('Optional', 'Facultatif'),
  businessType: l('Type of business', 'Type d’entreprise'),
  businessTypes: [
    l('General contractor', 'Entreprise générale'),
    l('Construction company', 'Entreprise de construction'),
    l('Home remodeling', 'Rénovation de maisons'),
    l('Electrical', 'Électricité'),
    l('Plumbing', 'Plomberie'),
    l('Roofing', 'Toiture'),
    l('Flooring', 'Revêtements de sol'),
    l('Painting', 'Peinture'),
    l('Landscaping or fencing', 'Aménagement paysager ou clôtures'),
    l('Other service business', 'Autre entreprise de services'),
  ],
  solutions: l('What do you need?', 'De quoi avez-vous besoin ?'),
  solutionsHint: l('Choose all that apply.', 'Cochez tout ce qui s’applique.'),
  solutionList: [
    l('Logo and brand identity', 'Logo et identité de marque'),
    l('Website', 'Site web'),
    l('Google Business Profile and reviews', 'Fiche Google et avis clients'),
    l('Quotes and invoicing app', 'Application de devis et factures'),
    l('Hours, payments and expense tracking', 'Suivi des heures, paiements et dépenses'),
    l('Apparel, vehicle graphics and print', 'Tenues, habillage de véhicule et imprimés'),
    l('Not sure yet', 'Je ne sais pas encore'),
  ],
  message: l('Anything else we should know?', 'Autre chose à nous dire ?'),
  messageHint: l('Optional. Please do not include passwords, ID numbers or other sensitive data.', 'Facultatif. Merci de ne pas inclure de mots de passe, de numéros d’identité ni d’autres données sensibles.'),
  consent: l(
    'I agree that Dalal Technologies may use the information above to respond to my inquiry.',
    'J’accepte que Dalal Technologies utilise les informations ci-dessus pour répondre à ma demande.',
  ),
  notice: l(
    'We use these details only to respond to your inquiry. We do not sell them or add you to a mailing list.',
    'Nous utilisons ces informations uniquement pour répondre à votre demande. Nous ne les vendons pas et ne vous inscrivons à aucune liste de diffusion.',
  ),
  send: l('Request my free consultation', 'Demander ma consultation gratuite'),
  sending: l('Sending…', 'Envoi en cours…'),
  errors: {
    name: l('Enter your name.', 'Indiquez votre nom.'),
    email: l('Enter a valid email address, for example name@company.com.', 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.com.'),
    businessType: l('Choose your type of business.', 'Choisissez votre type d’entreprise.'),
    solutions: l('Choose at least one option.', 'Choisissez au moins une option.'),
    consent: l('Confirm that we may use your information to respond.', 'Confirmez que nous pouvons utiliser vos informations pour vous répondre.'),
    summary: l('Please correct the highlighted fields.', 'Merci de corriger les champs signalés.'),
    network: l('Your request could not be sent. Check your connection and try again, or email us directly:', 'Votre demande n’a pas pu être envoyée. Vérifiez votre connexion et réessayez, ou écrivez-nous directement :'),
  },
  sentTitle: l('Request received', 'Demande reçue'),
  sentBody: l('Thank you. Your request has reached us, and we will reply by email.', 'Merci. Votre demande nous est bien parvenue ; nous vous répondrons par e-mail.'),
  sendAnother: l('Send another request', 'Envoyer une autre demande'),
};
