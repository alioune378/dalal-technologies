import type { Locale } from '../config/site';
import { tr } from '../lib/core';
import { shots, apparel, type Shot } from '../content/diamalaye';

const LOGO = '/case-studies/diamalaye-remodeling/brand';

/** Responsive picture: WebP with a JPG fallback, intrinsic size to avoid layout shift. */
export function Pic({ shot, locale, sizes, eager, className, decorative }: { shot: Shot; locale: Locale; sizes: string; eager?: boolean; className?: string; decorative?: boolean }) {
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={shot.src.replace(/\.jpg$/, '.webp')} sizes={sizes} />
      <img
        src={shot.src}
        width={shot.w}
        height={shot.h}
        alt={decorative ? '' : tr(shot.alt, locale)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchPriority: 'high' as const } : {})}
      />
    </picture>
  );
}

/** A phone frame around a real mobile screenshot. */
export function Phone({ shot, locale, caption, className = '', eager, sizes = '(max-width: 640px) 60vw, 320px', decorative }: { shot: Shot; locale: Locale; caption?: string; className?: string; eager?: boolean; sizes?: string; decorative?: boolean }) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-body">
        <Pic shot={shot} locale={locale} sizes={sizes} eager={eager} decorative={decorative} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/**
 * Editorial composition used on the home page and the case-study hero:
 * the live website, the quotes app (demo data) and crew apparel.
 */
export function DiamalayeComposition({ locale, eager }: { locale: Locale; eager?: boolean }) {
  const fr = locale === 'fr';
  return (
    <div className="dx-compo">
      <div className="dx-compo-apparel">
        <Pic shot={apparel[0]} locale={locale} sizes="(max-width: 640px) 40vw, 260px" eager={eager} />
      </div>
      <Phone shot={shots.siteHome} locale={locale} className="dx-compo-site" eager={eager} sizes="(max-width: 640px) 46vw, 290px" />
      <Phone shot={shots.quotesApp} locale={locale} className="dx-compo-app" eager={eager} sizes="(max-width: 640px) 40vw, 250px" />
      <span className="dx-compo-logo">
        <img src={`${LOGO}/diamalaye-shield.svg`} alt="" width={40} height={46} />
        <span>
          <strong>Diamalaye</strong>
          <span>{fr ? 'Rénovation · Columbus, Ohio' : 'Home Remodeling · Columbus, Ohio'}</span>
        </span>
      </span>
      <span className="dx-compo-tag">{fr ? 'Application · données de démo' : 'App · demo data'}</span>
    </div>
  );
}

/** Printed business card, front and back, drawn from the approved design. */
export function BusinessCards({ locale }: { locale: Locale }) {
  const fr = locale === 'fr';
  return (
    <div className="bcards" role="img" aria-label={fr ? 'Carte de visite Diamalaye, recto avec le logo et verso vert avec le nom et les coordonnées de Mamadou Ane' : 'Diamalaye business card: white front with the logo, green back with Mamadou Ane’s name and contact details'}>
      <div className="bcard bcard-front" aria-hidden="true">
        <img src={`${LOGO}/diamalaye-logo-stacked.svg`} alt="" width={160} height={112} />
        <span className="bcard-wave">
          <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 22 Q200 62 400 14 L400 60 L0 60Z" fill="#7cbb5d" />
            <path d="M0 30 Q200 70 400 22 L400 60 L0 60Z" fill="#0E4B2F" />
          </svg>
          <span className="bcard-url">diamalayeremodeling.com</span>
        </span>
      </div>
      <div className="bcard bcard-back" aria-hidden="true">
        <div className="bcard-in">
          <span className="bcard-name">Mamadou Ane</span>
          <span className="bcard-role">{fr ? 'Propriétaire' : 'Owner'}</span>
          <span className="bcard-rule" />
          <span className="bcard-line">(614) 805-3345</span>
          <span className="bcard-line">hello@diamalayeremodeling.com</span>
          <span className="bcard-line">diamalayeremodeling.com</span>
        </div>
      </div>
    </div>
  );
}

export { LOGO };
