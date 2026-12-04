import type { L } from '../i18n/ui';

const l = (en: string, fr: string): L => ({ en, fr });

/**
 * Google reviews, copied word for word from the Dalal Technologies Google Business Profile.
 * Quotes are not translated or edited; where a review is long, only its opening sentences are shown,
 * ending with an ellipsis. Text in [brackets] is a clarification, not the reviewer's words.
 */
export type Review = {
  name: string;
  quote: string;
  truncated?: boolean;
  /** what the review is about (our label, not the reviewer's words) */
  context?: L;
  project?: string; // project slug, if the review is about a portfolio project
  badge?: L;
  date: string; // YYYY-MM
};

export const googleProfileUrl = 'https://www.google.com/maps/search/?api=1&query=Dalal%20Technologies%20Ithaca%20NY';

export const reviewSummary = { rating: '5.0', count: 4 };

export const reviews: Review[] = [
  {
    name: 'Maimouna Diouf',
    quote:
      'Dalal Technologies did an exceptional job creating the website for my business, Mai Deluxe. What impressed me most was his ability to understand my brand, the products I carry, and the vision I wanted to communicate.',
    truncated: true,
    context: l('Mai Deluxe website', 'Site Mai Deluxe'),
    project: 'mai-deluxe',
    date: '2026-11',
  },
  {
    name: 'Ndambaw Sène',
    quote: 'Not just a software and website developer, but a true business developer! Working with Dalal Technologies has made a huge difference in my business.',
    truncated: true,
    date: '2026-12',
  },
  {
    name: 'M S',
    quote: 'Dalal Technologies built the website for our real estate appraisal practice, and it has made managing incoming requests dramatically smoother.',
    truncated: true,
    context: l('Real estate appraisal website', 'Site d’expertise immobilière'),
    project: 'cabinet-magaye-sene',
    date: '2026-11',
  },
  {
    name: 'Mouhamadou Seck',
    quote: 'Great customer service. Listened to our needs and delivered [on] all our requests. Will definitely use this company again!',
    badge: l('Local Guide', 'Local Guide'),
    date: '2026-11',
  },
];

export const reviewsCopy = {
  title: l('What our clients say.', 'Ce que disent nos clients.'),
  lead: l('Real reviews from business owners, published on our Google Business Profile.', 'De vrais avis de chefs d’entreprise, publiés sur notre fiche d’établissement Google.'),
  onGoogle: l('reviews on Google', 'avis sur Google'),
  readAll: l('Read all reviews on Google', 'Lire tous les avis sur Google'),
  original: l('', 'Avis publiés en anglais, reproduits sans traduction.'),
  stars: l('5 out of 5 stars', '5 étoiles sur 5'),
  seeProject: l('See the project', 'Voir le projet'),
};
