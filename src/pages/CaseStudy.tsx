import { site } from '../config/site';
import { ui } from '../i18n/ui';
import { href, Island, tr, type PageCtx } from '../lib/core';
import { Breadcrumbs, ExternalLink, ProjectCard } from '../components/ui';
import { IconExternal } from '../components/Icons';
import { BusinessCards, DiamalayeComposition, LOGO, Phone, Pic } from '../components/Showcase';
import { apparel, CASE_PATH, CLIENT_URL, clientPalette, cs, inquiry, shots } from '../content/diamalaye';
import { projectBySlug } from '../content/projects';
import { serviceBySlug } from '../content/services';
import CaseInquiryForm from '../islands/CaseInquiryForm';

const Check = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="dx-tick">
    <path d="M4 10.5l3.6 3.5L16 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ChapterHead({ n, label, title, body, id, light }: { n: string; label: string; title: string; body: string; id: string; light?: boolean }) {
  return (
    <header className={`dx-chead${light ? ' on-dark' : ''}`} data-reveal>
      <p className="dx-label">
        <span className="dx-num">{n}</span> {label}
      </p>
      <h2 id={id}>{title}</h2>
      <p className="dx-body">{body}</p>
    </header>
  );
}

function Ticks({ items, locale, cols }: { items: { en: string; fr: string }[]; locale: PageCtx['locale']; cols?: boolean }) {
  return (
    <ul className={`dx-ticks${cols ? ' cols' : ''}`}>
      {items.map((i) => (
        <li key={i.en}>
          <Check />
          {tr(i, locale)}
        </li>
      ))}
    </ul>
  );
}

export function DiamalayeCaseStudy({ ctx }: { ctx: PageCtx }) {
  const { locale } = ctx;
  const t = (v: { en: string; fr: string }) => tr(v, locale);
  const fr = locale === 'fr';
  const T = cs.testimonial;
  const more = ['mai-deluxe', 'ker-teranga', 'astou-toure'].map((s) => projectBySlug(s)).filter((p) => p && p.visible);
  const ids = ['brand', 'website', 'visibility', 'applications', 'field'];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="dx-hero">
        <div className="wrap">
          <div className="on-dark-crumbs">
            <Breadcrumbs locale={locale} items={[{ label: tr(ui.nav.work, locale), path: 'work' }, { label: t(cs.crumb) }]} />
          </div>
          <div className="dx-hero-grid">
            <div className="dx-hero-copy">
              <p className="dx-eyebrow">{t(cs.eyebrow)}</p>
              <h1>{t(cs.title)}</h1>
              <p className="dx-sub">{t(cs.subtitle)}</p>
              <div className="hero-actions">
                <a className="btn btn-gold" href="#consultation">
                  {t(cs.consult)}
                </a>
                <a className="btn btn-ghost-light" href={CLIENT_URL} target="_blank" rel="noopener noreferrer">
                  {t(cs.visitSite)}
                  <IconExternal />
                  <span className="sr-only"> {tr(ui.common.newWindow, locale)}</span>
                </a>
              </div>
            </div>
            <DiamalayeComposition locale={locale} eager />
          </div>
          <ul className="dx-indicators" aria-label={fr ? 'Chiffres clés du projet' : 'Key project indicators'}>
            {cs.indicators.map((i) => (
              <li key={i.v.en}>
                <span className="dx-ind-k">{t(i.k)}</span>
                <span className="dx-ind-v">{t(i.v)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Facts + challenge ---------- */}
      <section className="section dx-intro" aria-labelledby="challenge">
        <div className="wrap dx-intro-grid">
          <dl className="dx-facts" data-reveal>
            {cs.facts.map((f) => (
              <div key={f.k.en}>
                <dt>{t(f.k)}</dt>
                <dd>{t(f.v)}</dd>
              </div>
            ))}
            <div>
              <dt>{fr ? 'Site du client' : 'Client website'}</dt>
              <dd>
                <a href={CLIENT_URL} target="_blank" rel="noopener noreferrer">
                  diamalayeremodeling.com<span className="sr-only"> {tr(ui.common.newWindow, locale)}</span>
                </a>
              </dd>
            </div>
          </dl>
          <div className="dx-challenge" data-reveal>
            <p className="dx-label">{t(cs.challengeLabel)}</p>
            <h2 id="challenge">{t(cs.challengeTitle)}</h2>
            {cs.challenge.map((p, i) => (
              <p key={i} className={i === 0 ? 'dx-lead' : undefined}>
                {t(p)}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Solution intro + chapter nav ---------- */}
      <section className="dx-solution-intro" aria-labelledby="solution">
        <div className="wrap">
          <p className="dx-label">{t(cs.solutionLabel)}</p>
          <h2 id="solution">{t(cs.solutionTitle)}</h2>
          <p className="dx-body">{t(cs.solutionLead)}</p>
          <nav className="dx-chapters" aria-label={fr ? 'Les cinq volets' : 'The five workstreams'}>
            <ol>
              {cs.nav.map((n, i) => (
                <li key={i}>
                  <a href={`#${ids[i]}`}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {t(n)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* ---------- A. Brand ---------- */}
      <section className="section dx-chapter" id="brand" aria-labelledby="brand-h">
        <div className="wrap dx-split">
          <div>
            <ChapterHead id="brand-h" n={cs.brand.n} label={t(cs.brand.label)} title={t(cs.brand.title)} body={t(cs.brand.body)} />
            <Ticks items={cs.brand.items} locale={locale} />
          </div>
          <div className="dx-brand-visual" data-reveal>
            <figure className="dx-logo-panel">
              <img src={`${LOGO}/diamalaye-logo-stacked.svg`} width={330} height={231} alt={fr ? 'Logo Diamalaye Home Remodeling : écusson vert avec une maison et des collines' : 'Diamalaye Home Remodeling logo: a green shield with a house over rolling hills'} />
              <ul className="dx-swatches" aria-label={fr ? 'Palette du client' : 'Client palette'}>
                {clientPalette.map((c) => (
                  <li key={c.hex}>
                    <span className="dx-swatch" style={{ background: c.hex }} aria-hidden="true" />
                    <span className="dx-sw-name">{c.name}</span>
                    <span className="dx-sw-hex">{c.hex}</span>
                  </li>
                ))}
              </ul>
              <figcaption>{t(cs.brand.logoCaption)}</figcaption>
            </figure>
            <figure className="dx-cards-panel">
              <BusinessCards locale={locale} />
              <figcaption>{t(cs.brand.cardCaption)}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- B. Website ---------- */}
      <section className="section dx-chapter paper-band" id="website" aria-labelledby="website-h">
        <div className="wrap dx-split reverse">
          <div className="dx-phones-pair" data-reveal>
            <Phone shot={shots.siteHome} locale={locale} caption={t(cs.web.captions[0])} sizes="(max-width: 640px) 44vw, 300px" />
            <Phone shot={shots.siteServices} locale={locale} caption={t(cs.web.captions[1])} className="offset" sizes="(max-width: 640px) 44vw, 300px" />
          </div>
          <div>
            <ChapterHead id="website-h" n={cs.web.n} label={t(cs.web.label)} title={t(cs.web.title)} body={t(cs.web.body)} />
            <Ticks items={cs.web.items} locale={locale} cols />
            <p className="dx-actions">
              <ExternalLink url={CLIENT_URL} label={cs.visitSite} locale={locale} className="btn btn-navy" />
            </p>
          </div>
        </div>
      </section>

      {/* ---------- C. Local visibility ---------- */}
      <section className="section dx-chapter" id="visibility" aria-labelledby="visibility-h">
        <div className="wrap dx-split">
          <div>
            <ChapterHead id="visibility-h" n={cs.local.n} label={t(cs.local.label)} title={t(cs.local.title)} body={t(cs.local.body)} />
            <Ticks items={cs.local.items} locale={locale} cols />
            <p className="dx-honest" data-reveal>
              {t(cs.local.honest)}
            </p>
          </div>
          <div className="dx-local-visual" data-reveal>
            <figure className="dx-review-card">
              <Pic shot={shots.reviewCard} locale={locale} sizes="(max-width: 640px) 70vw, 340px" />
              <figcaption>{t(cs.local.reviewCaption)}</figcaption>
            </figure>
            <Phone shot={shots.eCard} locale={locale} caption={t(cs.local.eCardCaption)} className="dx-ecard" sizes="(max-width: 640px) 50vw, 260px" />
          </div>
        </div>
      </section>

      {/* ---------- D. Applications (main differentiator) ---------- */}
      <section className="section dx-apps" id="applications" aria-labelledby="applications-h">
        <div className="wrap">
          <div className="dx-apps-head">
            <ChapterHead id="applications-h" light n={cs.apps.n} label={t(cs.apps.label)} title={t(cs.apps.title)} body={t(cs.apps.body)} />
          </div>
          <div className="dx-app-grid">
            {cs.apps.list.map((a) => (
              <article className="dx-app" key={a.n.en} data-reveal>
                <div className="dx-app-stage">
                  <Phone shot={shots[a.shot]} locale={locale} sizes="(max-width: 640px) 64vw, 300px" />
                </div>
                <div className="dx-app-body">
                  <p className="dx-app-n">{t(a.n)}</p>
                  <h3>{t(a.title)}</h3>
                  <p>{t(a.body)}</p>
                  <Ticks items={a.features} locale={locale} cols />
                  <p className="dx-app-note">{t(a.note)}</p>
                </div>
              </article>
            ))}
          </div>
          <blockquote className="dx-statement" data-reveal>
            <p>{t(cs.apps.statement)}</p>
            <footer>Dalal Technologies</footer>
          </blockquote>
          <p className="dx-privacy" role="note">
            {t(cs.apps.privacy)}
          </p>
        </div>
      </section>

      {/* ---------- E. Field branding ---------- */}
      <section className="section dx-chapter paper-band" id="field" aria-labelledby="field-h">
        <div className="wrap">
          <div className="dx-split top">
            <ChapterHead id="field-h" n={cs.field.n} label={t(cs.field.label)} title={t(cs.field.title)} body={t(cs.field.body)} />
            <Ticks items={cs.field.items} locale={locale} cols />
          </div>

          <div className="dx-gallery-head">
            <h3>{t(cs.field.apparelTitle)}</h3>
            <span className="dx-badge">{t(cs.field.apparelBadge)}</span>
          </div>
          <p className="dx-gallery-note">{t(cs.field.apparelNote)}</p>
          <ul className="dx-gallery">
            {apparel.map((a, i) => (
              <li key={a.src} className={i < 2 ? 'wide' : undefined} data-reveal>
                <Pic shot={a} locale={locale} sizes={i < 2 ? '(max-width: 640px) 46vw, 600px' : '(max-width: 640px) 46vw, 200px'} />
              </li>
            ))}
          </ul>

          <div className="dx-van" data-reveal>
            <figure className="dx-van-img">
              <Pic shot={shots.van} locale={locale} sizes="(max-width: 899px) 92vw, 520px" />
            </figure>
            <div className="dx-van-copy">
              <div className="dx-gallery-head">
                <h3>{t(cs.field.vanTitle)}</h3>
                <span className="dx-badge concept">{t(cs.field.vanBadge)}</span>
              </div>
              <p>{t(cs.field.vanNote)}</p>
              <h3 className="dx-print-title">{t(cs.field.printTitle)}</h3>
              <ul className="dx-print">
                {cs.field.printItems.map((p) => (
                  <li key={p.t.en}>
                    <span>{t(p.t)}</span>
                    <span className="dx-print-s">{t(p.s)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Outcome ---------- */}
      <section className="section dx-outcome" aria-labelledby="outcome">
        <div className="wrap dx-outcome-grid">
          <div data-reveal>
            <p className="dx-label">{t(cs.outcomeLabel)}</p>
            <h2 id="outcome">{t(cs.outcomeTitle)}</h2>
            {cs.outcome.map((p, i) => (
              <p key={i} className={i === 0 ? 'dx-lead' : undefined}>
                {t(p)}
              </p>
            ))}
          </div>
          <aside className="dx-delivered" data-reveal>
            <h3>{t(cs.delivered)}</h3>
            <Ticks items={cs.deliveredList} locale={locale} />
          </aside>
        </div>
      </section>

      {/* ---------- Testimonial: shown only with the client-approved quote ---------- */}
      {T.quote && (
        <section className="section dx-testimonial" aria-labelledby="testimonial">
          <div className="wrap">
            <h2 id="testimonial" className="dx-label">
              {t(T.label)}
            </h2>
            <blockquote lang="en">
              <p>{T.quote}</p>
            </blockquote>
            <p className="dx-t-by">
              <strong>{T.name}</strong> · {t(T.role)}
            </p>
            {T.googleReviewUrl && (
              <a className="text-link" href={T.googleReviewUrl} target="_blank" rel="noopener noreferrer">
                {t(T.readOnGoogle)}
              </a>
            )}
          </div>
        </section>
      )}

      {/* ---------- Conversion ---------- */}
      <section className="section dx-cta" id="consultation" aria-labelledby="cta-h">
        <div className="wrap dx-cta-grid">
          <div className="dx-cta-copy">
            <h2 id="cta-h">{t(cs.cta.title)}</h2>
            {cs.cta.body.map((p, i) => (
              <p key={i}>{t(p)}</p>
            ))}
            <p className="dx-cta-links">
              <a className="btn btn-ghost-light" href={href(locale, 'services')}>
                {t(cs.cta.secondary)}
              </a>
            </p>
            <p className="dx-cta-reach">
              {t(cs.cta.reach)}{' '}
              <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className="dx-form-card">
            <h3>{t(inquiry.title)}</h3>
            <p className="hint">{t(inquiry.intro)}</p>
            {site.contactFormName ? (
              <Island name="CaseInquiryForm" props={{ locale, formName: site.contactFormName, email: site.email, source: CASE_PATH }}>
                <CaseInquiryForm locale={locale} formName={site.contactFormName} email={site.email} source={CASE_PATH} />
              </Island>
            ) : (
              <a className="btn btn-gold" href={href(locale, 'contact')}>
                {t(cs.cta.primary)}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Internal links ---------- */}
      <section className="section tight dx-related" aria-labelledby="related">
        <div className="wrap">
          <h2 id="related" className="h-md">
            {t(cs.related)}
          </h2>
          <ul className="dx-related-links">
            {['digital-experience', 'enterprise-software', 'technology-consulting'].map((s) => {
              const sv = serviceBySlug(s);
              return (
                <li key={s}>
                  <a href={href(locale, `services/${s}`)}>
                    <strong>{tr(sv.title, locale)}</strong>
                    <span>{tr(sv.short, locale)}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <h2 className="h-md dx-more">{t(cs.moreWork)}</h2>
          <div className="project-grid">
            {more.map((p) => (
              <ProjectCard key={p!.slug} project={p!} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
