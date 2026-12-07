import { useRef, useState } from 'react';
import type { Locale } from '../config/site';
import { inquiry as C } from '../content/diamalaye';

/**
 * Industry-specific consultation request.
 * Posts to the existing Netlify Forms "contact" form (same inbox and notifications as the contact page),
 * with extra fields: phone, business_type, solutions, source.
 * Without JavaScript it posts normally and lands on /<locale>/contact/thanks/.
 */
type Fields = { name: string; organization: string; email: string; phone: string; business_type: string; solutions: string[]; message: string; consent: boolean };
type Errs = Partial<Record<'name' | 'email' | 'business_type' | 'solutions' | 'consent', string>>;

const empty: Fields = { name: '', organization: '', email: '', phone: '', business_type: '', solutions: [], message: '', consent: false };

export default function CaseInquiryForm({ locale, formName, email, source }: { locale: Locale; formName: string; email: string; source: string }) {
  const tx = (o: { en: string; fr: string }) => o[locale];
  const [v, setV] = useState<Fields>(empty);
  const [errs, setErrs] = useState<Errs>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const validate = (f: Fields): Errs => {
    const e: Errs = {};
    if (f.name.trim().length < 2) e.name = tx(C.errors.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = tx(C.errors.email);
    if (!f.business_type) e.business_type = tx(C.errors.businessType);
    if (!f.solutions.length) e.solutions = tx(C.errors.solutions);
    if (!f.consent) e.consent = tx(C.errors.consent);
    return e;
  };
  const update = (next: Fields) => {
    setV(next);
    if (Object.keys(errs).length) {
      const n = validate(next);
      setErrs(Object.fromEntries(Object.keys(errs).filter((k) => n[k as keyof Errs]).map((k) => [k, n[k as keyof Errs]])) as Errs);
    }
  };
  const set = (k: 'name' | 'organization' | 'email' | 'phone' | 'business_type' | 'message') => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => update({ ...v, [k]: e.target.value });
  const toggle = (val: string) => update({ ...v, solutions: v.solutions.includes(val) ? v.solutions.filter((s) => s !== val) : [...v.solutions, val] });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(v);
    setErrs(found);
    if (Object.keys(found).length) {
      setTimeout(() => summaryRef.current?.focus(), 20);
      return;
    }
    const hp = (e.currentTarget.elements.namedItem('bot-field') as HTMLInputElement | null)?.value;
    setState('sending');
    try {
      if (!hp) {
        const summary = [
          `Business type: ${v.business_type}`,
          `Needs: ${v.solutions.join(', ')}`,
          v.phone ? `Phone: ${v.phone}` : '',
          v.message.trim() ? `\n${v.message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n');
        const body = new URLSearchParams({
          'form-name': formName,
          language: locale,
          source,
          name: v.name,
          organization: v.organization,
          email: v.email,
          phone: v.phone,
          business_type: v.business_type,
          solutions: v.solutions.join(', '),
          topic: `Business consultation: ${v.business_type}`,
          message: summary,
          consent: 'yes',
        }).toString();
        const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
        if (!res.ok) throw new Error(String(res.status));
      }
      setState('sent');
      setTimeout(() => doneRef.current?.focus(), 20);
    } catch {
      setState('error');
      setTimeout(() => summaryRef.current?.focus(), 20);
    }
  };

  if (state === 'sent') {
    return (
      <div className="form-done" tabIndex={-1} ref={doneRef} role="status">
        <h3>{tx(C.sentTitle)}</h3>
        <p>{tx(C.sentBody)}</p>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setV(empty);
            setState('idle');
          }}
        >
          {tx(C.sendAnother)}
        </button>
      </div>
    );
  }

  const errCount = Object.values(errs).filter(Boolean).length;
  const aria = (k: keyof Errs) => ({ 'aria-invalid': !!errs[k] || undefined, 'aria-describedby': errs[k] ? `ci-${k}-err` : undefined });
  const Err = ({ k }: { k: keyof Errs }) =>
    errs[k] ? (
      <p className="field-error" id={`ci-${k}-err`}>
        {errs[k]}
      </p>
    ) : null;

  return (
    <form name={formName} method="POST" action={`/${locale}/contact/thanks/`} className="contact-form ci-form" noValidate onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value={formName} />
      <input type="hidden" name="language" value={locale} />
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="topic" value="Business consultation" />
      <p className="hp" aria-hidden="true">
        <label>
          Do not fill this out <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="form-alert" tabIndex={-1} ref={summaryRef} role={errCount || state === 'error' ? 'alert' : undefined}>
        {errCount > 0 && <p>{tx(C.errors.summary)}</p>}
        {state === 'error' && (
          <p>
            {tx(C.errors.network)} <a href={`mailto:${email}`}>{email}</a>
          </p>
        )}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="ci-name">{tx(C.name)}</label>
          <input id="ci-name" name="name" type="text" autoComplete="name" required value={v.name} onChange={set('name')} {...aria('name')} />
          <Err k="name" />
        </div>
        <div className="field">
          <label htmlFor="ci-org">
            {tx(C.company)} <span className="hint">{tx(C.optional)}</span>
          </label>
          <input id="ci-org" name="organization" type="text" autoComplete="organization" value={v.organization} onChange={set('organization')} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="ci-email">{tx(C.email)}</label>
          <input id="ci-email" name="email" type="email" inputMode="email" autoComplete="email" required value={v.email} onChange={set('email')} {...aria('email')} />
          <Err k="email" />
        </div>
        <div className="field">
          <label htmlFor="ci-phone">
            {tx(C.phone)} <span className="hint">{tx(C.optional)}</span>
          </label>
          <input id="ci-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="ci-business_type">{tx(C.businessType)}</label>
        <select id="ci-business_type" name="business_type" required value={v.business_type} onChange={set('business_type')} {...aria('business_type')}>
          <option value="" disabled>
            —
          </option>
          {C.businessTypes.map((t) => (
            <option key={t.en} value={t.en}>
              {tx(t)}
            </option>
          ))}
        </select>
        <Err k="business_type" />
      </div>
      <fieldset className="field ci-solutions" {...aria('solutions')}>
        <legend>
          {tx(C.solutions)} <span className="hint">{tx(C.solutionsHint)}</span>
        </legend>
        <div className="ci-checks">
          {C.solutionList.map((s, i) => (
            <label key={s.en} className={`ci-check${v.solutions.includes(s.en) ? ' on' : ''}`} htmlFor={`ci-sol-${i}`}>
              <input id={`ci-sol-${i}`} type="checkbox" name="solutions" value={s.en} checked={v.solutions.includes(s.en)} onChange={() => toggle(s.en)} />
              <span>{tx(s)}</span>
            </label>
          ))}
        </div>
        <Err k="solutions" />
      </fieldset>
      <div className="field">
        <label htmlFor="ci-message">{tx(C.message)}</label>
        <p className="hint" id="ci-message-hint">
          {tx(C.messageHint)}
        </p>
        <textarea id="ci-message" name="message" rows={4} aria-describedby="ci-message-hint" value={v.message} onChange={set('message')} />
      </div>
      <div className="field check">
        <input id="ci-consent" name="consent" type="checkbox" required value="yes" checked={v.consent} onChange={(e) => update({ ...v, consent: e.target.checked })} {...aria('consent')} />
        <label htmlFor="ci-consent">{tx(C.consent)}</label>
        <Err k="consent" />
      </div>
      <p className="form-notice">
        {tx(C.notice)} <a href={`/${locale}/privacy/`}>{locale === 'fr' ? 'Politique de confidentialité' : 'Privacy notice'}</a>
      </p>
      <button className="btn btn-gold ci-submit" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? tx(C.sending) : tx(C.send)}
      </button>
    </form>
  );
}
