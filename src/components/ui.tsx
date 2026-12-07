import type { ReactNode } from 'react';
import type { Locale } from '../config/site';
import { ui, type L } from '../i18n/ui';
import { href, tr } from '../lib/core';
import { categoryLabel, ownershipLabel, type Project } from '../content/projects';
import type { Service } from '../content/services';
import { IconExternal, ServiceIcon } from './Icons';
import { googleProfileUrl, reviews, reviewsCopy, reviewSummary } from '../content/reviews';

export function Breadcrumbs({ locale, items }: { locale: Locale; items: { label: string; path?: string }[] }) {
  return (
    <nav className="crumbs" aria-label={tr(ui.common.breadcrumb, locale)}>
      <ol>
        <li>
          <a href={href(locale)}>{tr(ui.common.home, locale)}</a>
        </li>
        {items.map((it, i) => (
          <li key={i}>{it.path !== undefined ? <a href={href(locale, it.path)}>{it.label}</a> : <span aria-current="page">{it.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHead({ title, lead, crumbs, locale, children, tone = 'light' }: { title: string; lead?: string; crumbs?: { label: string; path?: string }[]; locale: Locale; children?: ReactNode; tone?: 'light' | 'navy' }) {
  return (
    <section className={`page-head tone-${tone}`}>
      <div className="wrap">
        {crumbs && <Breadcrumbs locale={locale} items={crumbs} />}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function StatusBadge({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <span className={`badge badge-${project.category}`}>
      <span className="badge-dot" aria-hidden="true" />
      {tr(project.status, locale)}
    </span>
  );
}

export function ProjectPreview({ project, size = 'md' }: { project: Project; size?: 'md' | 'lg' }) {
  if (project.preview) {
    return (
      <div className={`preview preview-${size}`}>
        <img src={project.preview} alt="" loading="lazy" width={1280} height={800} />
      </div>
    );
  }
  // Typographic preview for projects without an approved screenshot
  const initials = project.name
    .replace(/[^A-Za-zÀ-ÿ0-9& ]/g, '')
    .split(' ')
    .filter((w) => w.length > 2 || w === '&' || /\d/.test(w))
    .slice(0, 3)
    .map((w) => w[0])
    .join('');
  return (
    <div className={`preview preview-type preview-${size} preview-${project.category}`} aria-hidden="true">
      <span className="preview-mono">{initials}</span>
      <span className="preview-name">{project.name}</span>
    </div>
  );
}

export function ProjectCard({ project, locale, variant = 'standard' }: { project: Project; locale: Locale; variant?: 'standard' | 'feature' }) {
  return (
    <article className={`project-card project-${variant}`}>
      <a href={href(locale, project.caseStudy ?? `work/${project.slug}`)} className="project-link">
        <ProjectPreview project={project} size={variant === 'feature' ? 'lg' : 'md'} />
        <div className="project-body">
          <div className="project-meta">
            <StatusBadge project={project} locale={locale} />
            <span className="project-sector">{tr(project.sector, locale)}</span>
          </div>
          <h3>{project.name}</h3>
          <p>{tr(project.summary, locale)}</p>
          <p className="project-owner">{tr(ownershipLabel[project.ownership], locale)}</p>
        </div>
      </a>
    </article>
  );
}

export function ServiceCard({ service, locale, compact }: { service: Service; locale: Locale; compact?: boolean }) {
  return (
    <a className={`service-card${compact ? ' compact' : ''}`} href={href(locale, `services/${service.slug}`)}>
      <ServiceIcon name={service.icon} size={compact ? 28 : 36} className="service-icon" />
      <h3>{tr(service.title, locale)}</h3>
      <p>{tr(service.short, locale)}</p>
      <span className="card-more">{tr(ui.common.learnMore, locale)}</span>
    </a>
  );
}

export function ExternalLink({ url, label, locale, className = 'btn btn-outline' }: { url: string; label: L; locale: Locale; className?: string }) {
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {tr(label, locale)}
      <IconExternal />
      <span className="sr-only"> {tr(ui.common.newWindow, locale)}</span>
    </a>
  );
}

export function CtaBand({ locale, title, body, label }: { locale: Locale; title: string; body: string; label?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-grid">
        <h2>{title}</h2>
        <div>
          <p>{body}</p>
          <a className="btn btn-gold" href={href(locale, 'contact')}>
            {label ?? tr(ui.common.startConversation, locale)}
          </a>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ title, lead, id, light }: { title: string; lead?: string; id?: string; light?: boolean }) {
  return (
    <div className={`section-head${light ? ' on-dark' : ''}`}>
      <h2 id={id}>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

export { categoryLabel };

/** Founder portrait with name, role and experience caption. */
export function FounderPortrait({ locale, className }: { locale: Locale; className?: string }) {
  const fr = locale === 'fr';
  return (
    <figure className={`founder-portrait${className ? ' ' + className : ''}`}>
      <picture>
        <source type="image/webp" srcSet="/team/pape-sene-600.webp 600w, /team/pape-sene-900.webp 900w" sizes="(max-width: 899px) 92vw, 460px" />
        <img
          src="/team/pape-sene-900.jpg"
          srcSet="/team/pape-sene-600.jpg 600w, /team/pape-sene-900.jpg 900w"
          sizes="(max-width: 899px) 92vw, 460px"
          width={900}
          height={900}
          loading="lazy"
          decoding="async"
          alt={fr ? 'Pape Sene, fondateur de Dalal Technologies' : 'Pape Sene, founder of Dalal Technologies'}
        />
      </picture>
      <figcaption>
        <span className="fp-name">Pape Sene</span>
        <span className="fp-role">{fr ? 'Fondateur, Dalal Technologies' : 'Founder, Dalal Technologies'}</span>
        <span className="fp-stat">
          <strong>15+</strong>
          {fr
            ? ' ans d’expérience en opérations et en intelligence d’affaires dans l’automobile et les services financiers'
            : ' years of operations and business intelligence experience in automotive and financial services'}
        </span>
      </figcaption>
    </figure>
  );
}

function Stars({ label, className }: { label: string; className?: string }) {
  return (
    <span className={`stars${className ? ' ' + className : ''}`} role="img" aria-label={label}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

/** Google reviews band: rating summary + quote cards. */
export function ReviewsBand({ locale }: { locale: Locale }) {
  const C = reviewsCopy;
  const fmt = (ym: string) =>
    new Date(ym + '-15T12:00:00Z').toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const initials = (n: string) =>
    n
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  return (
    <section className="section reviews-band" aria-labelledby="reviews">
      <div className="wrap reviews-layout">
        <div className="reviews-summary">
          <h2 id="reviews">{tr(C.title, locale)}</h2>
          <p className="reviews-lead">{tr(C.lead, locale)}</p>
          <div className="rating-block">
            <span className="rating-num">{reviewSummary.rating}</span>
            <span className="rating-meta">
              <Stars label={tr(C.stars, locale)} />
              <span>
                {reviewSummary.count} {tr(C.onGoogle, locale)}
              </span>
            </span>
          </div>
          <a className="btn btn-outline" href={googleProfileUrl} target="_blank" rel="noopener noreferrer">
            {tr(C.readAll, locale)}
            <IconExternal />
          </a>
          {tr(C.original, locale) && <p className="reviews-note">{tr(C.original, locale)}</p>}
        </div>
        <ul className="review-cards">
          {reviews.map((r, i) => (
            <li key={r.name} className={`review-card${i === 0 ? ' review-feature' : ''}`}>
              <span className="review-mark" aria-hidden="true">
                “
              </span>
              <Stars label={tr(C.stars, locale)} className="small" />
              <blockquote lang="en">
                <p>
                  {r.quote}
                  {r.truncated ? ' …' : ''}
                </p>
              </blockquote>
              <div className="review-by">
                <span className="review-avatar" aria-hidden="true">
                  {initials(r.name)}
                </span>
                <span className="review-who">
                  <span className="review-name">{r.name}</span>
                  <span className="review-meta">
                    {r.badge ? tr(r.badge, locale) + ' · ' : ''}
                    {r.context ? (
                      r.project ? (
                        <a href={href(locale, 'work/' + r.project)}>{tr(r.context, locale)}</a>
                      ) : (
                        tr(r.context, locale)
                      )
                    ) : (
                      'Google'
                    )}
                    {' · '}
                    {fmt(r.date)}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
