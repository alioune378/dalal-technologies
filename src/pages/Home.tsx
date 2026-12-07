import { home, approach } from '../content/company';
import { services } from '../content/services';
import { industries } from '../content/industries';
import { projectBySlug } from '../content/projects';
import { ui } from '../i18n/ui';
import { href, Island, tr, type PageCtx } from '../lib/core';
import { HeroSignal } from '../components/HeroSignal';
import { IndustryIcon } from '../components/Icons';
import { CtaBand, FounderPortrait, ReviewsBand, ProjectCard, SectionHead, ServiceCard } from '../components/ui';
import Dashboard from '../islands/Dashboard';
import Workflow from '../islands/Workflow';
import { DiamalayeComposition } from '../components/Showcase';
import { CASE_PATH, homeFeature as HF } from '../content/diamalaye';

export function Home({ ctx }: { ctx: PageCtx }) {
  const { locale } = ctx;
  const core = services.filter((s) => s.tier === 'core');
  const comp = services.filter((s) => s.tier === 'complementary');
  const featured = ['mai-deluxe', 'ker-teranga', 'astou-toure'].map((s) => projectBySlug(s)!).filter((p) => p.visible);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">{tr(home.heroMarkets, locale)}</p>
            <h1>{tr(home.heroTitle, locale)}</h1>
            <p className="hero-lead">{tr(home.heroLead, locale)}</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href={href(locale, 'services')}>
                {tr(ui.common.explore, locale)}
              </a>
              <a className="btn btn-ghost-light" href={href(locale, 'contact')}>
                {tr(ui.common.discuss, locale)}
              </a>
            </div>
          </div>
          <HeroSignal locale={locale} />
        </div>
      </section>

      <section className="section hf" aria-labelledby="featured-case">
        <div className="wrap hf-grid">
          <div className="hf-copy" data-reveal>
            <p className="hf-eyebrow">{tr(HF.eyebrow, locale)}</p>
            <h2 id="featured-case">{tr(HF.title, locale)}</h2>
            {HF.body.map((p, i) => (
              <p key={i} className={i === 0 ? 'hf-lead' : undefined}>
                {tr(p, locale)}
              </p>
            ))}
            <ul className="hf-tags" aria-label={locale === 'fr' ? 'Volets du projet' : 'Project scope'}>
              {HF.tags.map((t) => (
                <li key={t.en}>{tr(t, locale)}</li>
              ))}
            </ul>
            <div className="hf-actions">
              <a className="btn btn-navy" href={href(locale, CASE_PATH)}>
                {tr(HF.primary, locale)}
              </a>
              <a className="btn btn-outline" href={href(locale, CASE_PATH) + '#consultation'}>
                {tr(HF.secondary, locale)}
              </a>
            </div>
          </div>
          <a className="hf-visual" href={href(locale, CASE_PATH)} aria-label={tr(HF.primary, locale) + ': Diamalaye Home Remodeling'} data-reveal>
            <DiamalayeComposition locale={locale} />
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="what">
        <div className="wrap">
          <SectionHead id="what" title={tr(home.whatTitle, locale)} lead={tr(home.whatLead, locale)} />
          <h3 className="tier-label">{tr(home.core, locale)}</h3>
          <div className="service-grid core">
            {core.map((s) => (
              <ServiceCard key={s.slug} service={s} locale={locale} />
            ))}
          </div>
          <h3 className="tier-label">{tr(home.complementary, locale)}</h3>
          <div className="service-grid comp">
            {comp.map((s) => (
              <ServiceCard key={s.slug} service={s} locale={locale} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section why" aria-labelledby="why">
        <div className="wrap why-grid">
          <div>
            <h2 id="why">{tr(home.whyTitle, locale)}</h2>
            <p className="lead">{tr(home.whyLead, locale)}</p>
          </div>
          <ul className="principles">
            {home.principles.map((p, i) => (
              <li key={i}>
                <h3>{tr(p.title, locale)}</h3>
                <p>{tr(p.body, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section work-feature" aria-labelledby="work">
        <div className="wrap">
          <SectionHead id="work" title={tr(home.workTitle, locale)} lead={tr(home.workLead, locale)} />
          <div className="feature-grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} locale={locale} variant={i === 0 ? 'feature' : 'standard'} />
            ))}
          </div>
          <p className="more-link">
            <a className="text-link" href={href(locale, 'work')}>
              {tr(ui.common.viewAll, locale)}
            </a>
          </p>
        </div>
      </section>

      <ReviewsBand locale={locale} />

      <section className="section navy showcase" aria-labelledby="bi">
        <div className="wrap">
          <SectionHead id="bi" light title={tr(home.biTitle, locale)} lead={tr(home.biLead, locale)} />
          <Island name="Dashboard" props={{ locale }}>
            <Dashboard locale={locale} />
          </Island>
        </div>
      </section>

      <section className="section navy-deep showcase" aria-labelledby="ai">
        <div className="wrap">
          <SectionHead id="ai" light title={tr(home.aiTitle, locale)} lead={tr(home.aiLead, locale)} />
          <Island name="Workflow" props={{ locale }}>
            <Workflow locale={locale} />
          </Island>
        </div>
      </section>

      <section className="section" aria-labelledby="ind">
        <div className="wrap">
          <SectionHead id="ind" title={tr(home.industriesTitle, locale)} lead={tr(home.industriesLead, locale)} />
          <ul className="industry-list">
            {industries.map((i) => (
              <li key={i.slug}>
                <a href={href(locale, `industries/${i.slug}`)}>
                  <IndustryIcon name={i.slug} size={28} className="ind-icon" />
                  <span className="ind-title">{tr(i.title, locale)}</span>
                  <span className="ind-short">{tr(i.short, locale)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section founder-band" aria-labelledby="founder">
        <div className="wrap founder-grid">
          <FounderPortrait locale={locale} />
          <div>
            <h2 id="founder">{tr(home.founderTitle, locale)}</h2>
            <p className="lead">{tr(home.founderBody, locale)}</p>
            <a className="text-link" href={href(locale, 'about')}>
              {tr(home.founderLink, locale)}
            </a>
          </div>
        </div>
      </section>

      <section className="section approach" aria-labelledby="approach">
        <div className="wrap">
          <SectionHead id="approach" title={tr(home.approachTitle, locale)} lead={tr(home.approachLead, locale)} />
          <ol className="steps">
            {approach.map((s, i) => (
              <li key={i}>
                <span className="step-n">{i + 1}</span>
                <h3>{tr(s.title, locale)}</h3>
                <p>{tr(s.body, locale)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand locale={locale} title={tr(home.ctaTitle, locale)} body={tr(home.ctaBody, locale)} />
    </>
  );
}
