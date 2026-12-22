'use client';

import { sports, services } from '../../lib/sports';
import { parseAllocation, allocationSummary, allocationTotals } from '../../lib/size-allocation';

import { getDiscoveryAttribution, REPORTED_DISCOVERY } from '../../lib/traffic-attribution';

import { sendAnalyticsEvent } from '../../lib/analytics';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';

type FormState = {
  product: string; quantity: string; use: string; artwork: string; construction: string;
  decoration: string; priorities: string[]; sizes: string; destination: string; notes: string;
};

type ContactState = { name: string; company: string; email: string; phone: string };
type SubmitStatus = { state: 'idle' | 'submitting' | 'success' | 'error'; message: string; reference?: string };
type ProductConfig = { constructionLabel: string; constructionOptions: string[]; priorities: string[] };

const productConfigs: Record<string, ProductConfig> = {
  'Rash Guard': {
    constructionLabel: 'Sleeve and fit direction',
    constructionOptions: ['Short sleeve / close fit', 'Long sleeve / close fit', 'Adult and youth team range', 'To be discussed'],
    priorities: ['Quick-dry', 'Four-way stretch', 'Opaque coverage', 'Anti-slip hem', 'Flat-seam comfort', 'Custom sublimation'],
  },
  'High-Split Grappling Shorts': {
    constructionLabel: 'Cut and liner direction',
    constructionOptions: ['Ultra-high split / 2-in-1 liner', 'High split / custom liner length', 'Outer short only', 'To be discussed'],
    priorities: ['Quick-dry', 'Four-way stretch', 'High-split mobility', 'Compression support', 'Anti-slip waistband', 'Custom liner artwork'],
  },
  'BJJ / MMA Shorts': {
    constructionLabel: 'Short construction',
    constructionOptions: ['Board-short construction', '2-in-1 construction', 'Custom side split', 'To be discussed'],
    priorities: ['Quick-dry', 'Four-way stretch', 'Reinforced seams', 'Secure waistband', 'Lightweight feel', 'Custom sublimation'],
  },
  'Training Shorts': {
    constructionLabel: 'Training-short direction',
    constructionOptions: ['Lightweight woven short', '2-in-1 training short', 'Elastic waist / drawstring', 'To be discussed'],
    priorities: ['Quick-dry', 'Four-way stretch', 'Breathability', 'Pocket requirement', 'Secure waistband', 'Custom branding'],
  },
  'Coordinated Team Kit': {
    constructionLabel: 'Kit direction',
    constructionOptions: ['Rash Guard and shorts set', 'Training top and shorts set', 'Mixed adult and youth range', 'To be discussed'],
    priorities: ['Coordinated colors', 'Sponsor placement', 'Size assortment', 'Repeat-order consistency', 'Private labels', 'Custom packaging'],
  },
  ...Object.fromEntries(sports.map(item => [item.name, {
    constructionLabel: 'Style direction',
    constructionOptions: [...item.options, 'To be discussed'],
    priorities: item.checks,
  }])),
};

const initial: FormState = {
  product: 'Rash Guard', quantity: 'Under 50 PCS', use: 'BJJ / grappling',
  artwork: 'Logo ready; layout support needed', construction: 'To be discussed',
  decoration: 'Full sublimation artwork', priorities: [], sizes: '', destination: '', notes: '',
};

const initialContact: ContactState = { name: '', company: '', email: '', phone: '' };

const MAX_FILE_SIZE = 4 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'pdf', 'ai']);

const productAliases: Record<string, string> = {
  'sublimated-rash-guards': 'Rash Guard',
  'mma fight shorts': 'BJJ / MMA Shorts',
  'rash-guard': 'Rash Guard',
  'rash guard': 'Rash Guard',
  'sublimated-training-shorts': 'Training Shorts',
  'training shorts': 'Training Shorts',
  'sublimated-bjj-mma-shorts': 'BJJ / MMA Shorts',
  'bjj / mma shorts': 'BJJ / MMA Shorts',
  'high-split-grappling-shorts': 'High-Split Grappling Shorts',
  'high-split grappling shorts': 'High-Split Grappling Shorts',
  'coordinated team kit': 'Coordinated Team Kit',
};

function resolveBuilderProduct(value: string | null) {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  return Object.keys(productConfigs).find((product) => product.toLowerCase() === normalized)
    ?? (Object.prototype.hasOwnProperty.call(productAliases, normalized) ? productAliases[normalized] : null)
    ?? null;
}

function formatSource(value: string | null) {
  if (!value) return 'Direct visit';
  return value.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function recordBuilderEvent(action: string, product: string, source: string, reference: string) {
  source = source.toLowerCase().replace(/[ _]+/g, "-");
  const context = { action, product_type: product, entry_source: source, reference_product: reference };
  sendAnalyticsEvent('project_builder_action', context);
  if (action === 'submit_success') sendAnalyticsEvent('generate_lead', { product_type: product, entry_source: source, reference_product: reference });
}

export default function ProjectBuilderForm() {
  const [form, setForm] = useState(initial);
  const [reportedDiscovery, setReportedDiscovery] = useState('');
  const [copyState, setCopyState] = useState('Copy specification');
  const [referenceProduct, setReferenceProduct] = useState('');
  const [entrySource, setEntrySource] = useState('Direct visit');
  const [contact, setContact] = useState(initialContact);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [website, setWebsite] = useState('');
  const [fileError, setFileError] = useState('');
  const attachmentInput = useRef<HTMLInputElement>(null);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ state: 'idle', message: '' });
  const startedRef = useRef(false);
  const [onlineSubmissionAvailable, setOnlineSubmissionAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/rfq', { cache: 'no-store', signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((result) => setOnlineSubmissionAvailable(result.onlineSubmissionAvailable === true))
      .catch(() => { if (!controller.signal.aborted) setOnlineSubmissionAvailable(false); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedProduct = resolveBuilderProduct(params.get('product'))
      ?? (params.get('reference')?.startsWith('TT-MMA-SS01') ? 'BJJ / MMA Shorts' : null);
    const reference = params.get('reference')?.trim().slice(0, 240) ?? '';
    const source = formatSource(params.get('source')?.slice(0, 160) ?? null);
    const requestedUse = params.get('use');
    const service = services.find(item => item.name === params.get('mode'));
    if (service) setForm(current => ({ ...current, notes: service.name + ' — ' + service.note,
      ...(service.name === 'Private Label ODM' ? { decoration: 'Private label and packaging', use: 'Retail / private label' } : {}) }));
    if (params.get('source') === 'custom-sizing') setForm(current => ({ ...current, notes: 'Custom size development — please review our measurement chart, grading and tolerances before sampling.' }));
    const validUses = ['Wrestling', 'BJJ / grappling', 'MMA / combat training', 'Boxing / striking', 'Gym / functional training', 'Retail / private label', 'Team / academy uniform'];
    if (requestedUse && validUses.includes(requestedUse)) setForm((current) => ({ ...current, use: requestedUse }));

    if (requestedProduct) {
      setForm((current) => ({
        ...current,
        product: requestedProduct,
        construction: 'To be discussed',
        priorities: [],
      }));
    }
    const allocation = parseAllocation(params.get('allocation'));
    if (params.get('source') === 'size-quantity-planner' && allocation.length) {
      const units = allocationTotals(allocation).units;
      if (units > 0) setForm(current => ({ ...current, notes: allocationSummary(allocation), sizes: allocation.filter(row => row.tops || row.shorts).map(row => row.size).join(', '), quantity: units < 50 ? 'Under 50 PCS' : units < 100 ? '50–99 PCS' : units < 300 ? '100–299 PCS' : '300+ PCS' }));
    }
    if (requestedProduct === 'Wrestling Singlets' && params.get('source') === 'singlet-studio') {
      const count = (key: string) => /^\d{1,5}$/.test(params.get(key) || '') ? Number(params.get(key)) : 0;
      const adult = count('adult'), youth = count('youth'), total = adult + youth;
      const cut = params.get('cut') || '';
      const branding = params.get('branding') || '';
      setForm(current => ({...current,
        construction: productConfigs[requestedProduct].constructionOptions.includes(cut) ? cut : 'To be discussed',
        decoration: ['Full sublimation artwork','Logo placement only','Private label and packaging'].includes(branding) ? branding : current.decoration,
        quantity: total < 50 ? 'Under 50 PCS' : total < 100 ? '50–99 PCS' : total < 300 ? '100–299 PCS' : '300+ PCS',
        notes: total ? `Wrestling roster: ${adult} adult + ${youth} youth = ${total} singlets. Confirm the minimum per design and color.` : 'Wrestling roster and quantities to be confirmed.',
      }));
    }
    if (requestedProduct && ['Compression Shirts','Muay Thai Shorts'].includes(requestedProduct) && params.get('source') === 'wholesale-studio') {
      const cut = params.get('cut') || '', branding = params.get('branding') || '';
      const material=(params.get('material') || '').slice(0,160), raw=params.get('quantity') || '';
      const qty=/^\d{1,5}$/.test(raw) ? Number(raw) : 0;
      setForm(current => ({...current,
        construction: productConfigs[requestedProduct].constructionOptions.includes(cut) ? cut : 'To be discussed',
        decoration: ['Full sublimation artwork','Logo placement only','Private label and packaging'].includes(branding) ? branding : current.decoration,
        quantity: qty < 50 ? 'Under 50 PCS' : qty < 100 ? '50–99 PCS' : qty < 300 ? '100–299 PCS' : '300+ PCS',
        notes: [material && 'Fabric direction: '+material, qty > 0 ? 'Estimated total: '+qty+' pieces' : 'Quantity to be confirmed'].filter(Boolean).join('. '),
      }));
    }
    setReferenceProduct(reference);
    setEntrySource(source);
  }, []);

  const config = productConfigs[form.product];
  const setValue = (key: keyof FormState, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const setProduct = (product: string) => {
    setReferenceProduct('');
    setForm(current => ({ ...current, product, use: sports.find(s => s.name === product)?.use ?? current.use, construction: 'To be discussed', priorities: [] }));
  };
  const togglePriority = (value: string) => setForm((current) => ({ ...current, priorities: current.priorities.includes(value) ? current.priorities.filter((item) => item !== value) : [...current.priorities, value] }));
  const summary = useMemo(() => [
    'Hello TONTON, I would like a custom fightwear project review.',
    `Name: ${contact.name || 'Not provided'}`,
    `Company: ${contact.company || 'Not provided'}`,
    `Email: ${contact.email || 'Not provided'}`,
    `WhatsApp / phone: ${contact.phone || 'Not provided'}`,
    `Product: ${form.product}`,
    `Reference product: ${referenceProduct || 'Not specified'}`,
    `Entry source: ${entrySource}`,
    `How you found TONTON (self-reported): ${reportedDiscovery || 'Not provided'}`,
    `Estimated quantity: ${form.quantity}`,
    `Intended use: ${form.use}`,
    `Construction direction: ${form.construction}`,
    `Decoration / branding: ${form.decoration}`,
    `Artwork status: ${form.artwork}`,
    `Performance priorities: ${form.priorities.join(', ') || 'To be discussed'}`,
    `Size range: ${form.sizes || 'To be confirmed'}`,
    `Destination: ${form.destination || 'To be confirmed'}`,
    `Additional notes: ${form.notes || 'None'}`,
  ].join('\n'), [form, contact, referenceProduct, entrySource, reportedDiscovery]);
  const whatsapp = `https://wa.me/8617722438678?text=${encodeURIComponent(summary)}`;
  const email = `mailto:gary@tontonsportswear.com?subject=${encodeURIComponent(`Custom ${form.product} project brief`)}&body=${encodeURIComponent(summary)}`;

  const markStarted = () => {
    if (submitStatus.state === 'success') setSubmitStatus({ state: 'idle', message: '' });
    if (startedRef.current) return;
    startedRef.current = true;
    recordBuilderEvent('start_form', form.product, entrySource, referenceProduct);
  };

  const setContactValue = (key: keyof ContactState, value: string) => {
    setContact((current) => ({ ...current, [key]: value }));
  };

  const selectAttachment = (file: File | null) => {
    const extension = file?.name.split('.').pop()?.toLowerCase() ?? '';
    const error = file && file.size > MAX_FILE_SIZE
      ? 'Please choose a file no larger than 4MB.'
      : file && (!file.size || !ALLOWED_EXTENSIONS.has(extension))
        ? 'Please choose a non-empty PNG, JPG, WEBP, PDF or AI file.'
        : '';
    setFileError(error);
    setAttachment(error ? null : file);
    setSubmitStatus({ state: 'idle', message: '' });
    if (error && attachmentInput.current) attachmentInput.current.value = '';
    if (file && !error) recordBuilderEvent('upload_attachment', form.product, entrySource, referenceProduct);
  };

  const submitRfq = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (onlineSubmissionAvailable !== true) return;
    if (submitStatus.state === 'submitting' || submitStatus.state === 'success' || fileError) return;

    setSubmitStatus({ state: 'submitting', message: 'Sending your project brief…' });
    recordBuilderEvent('submit_attempt', form.product, entrySource, referenceProduct);

    const payload = new FormData();
    payload.set('name', contact.name.trim());
    payload.set('company', contact.company.trim());
    payload.set('email', contact.email.trim());
    payload.set('phone', contact.phone.trim());
    payload.set('website', website);
    payload.set('product', form.product);
    payload.set('quantity', form.quantity);
    payload.set('intendedUse', form.use);
    payload.set('construction', form.construction);
    payload.set('decoration', form.decoration);
    payload.set('artwork', form.artwork);
    payload.set('priorities', form.priorities.join(', '));
    payload.set('sizes', form.sizes.trim());
    payload.set('destination', form.destination.trim());
    payload.set('notes', form.notes.trim());
    payload.set('referenceProduct', referenceProduct);
    payload.set('entrySource', entrySource);
    payload.set('reportedDiscovery', reportedDiscovery);
    const discovery = getDiscoveryAttribution();
    payload.set('discoverySource', discovery.discovery_source);
    payload.set('discoveryLanding', discovery.discovery_landing);
    payload.set('summary', summary);
    if (attachment) payload.set('attachment', attachment);

    try {
      const response = await fetch('/api/rfq', { method: 'POST', body: payload });
      const result = await response.json().catch(() => ({ message: 'The server returned an unexpected response.' }));
      if (!response.ok) throw new Error(result.message || 'Unable to send the project brief.');

      setSubmitStatus({
        state: 'success',
        message: 'Your project brief has been sent. TONTON will review the details and confirm the practical next step.',
        reference: result.reference,
      });
      recordBuilderEvent('submit_success', form.product, entrySource, referenceProduct);
    } catch (error) {
      setSubmitStatus({
        state: 'error',
        message: error instanceof Error ? error.message : 'Unable to send the project brief. Please use WhatsApp or email below.',
      });
      recordBuilderEvent('submit_error', form.product, entrySource, referenceProduct);
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState('Specification copied');
      recordBuilderEvent('copy_specification', form.product, entrySource, referenceProduct);
      window.setTimeout(() => setCopyState('Copy specification'), 2200);
    } catch { setCopyState('Copy unavailable — use email'); }
  };

  return <div className="project-builder-layout">
    <form id="project-builder-rfq" className="project-builder-form" onSubmit={submitRfq} onChange={markStarted} encType="multipart/form-data">
      {referenceProduct && (
        <div className="project-builder-context" role="status">
          <span>YOUR SELECTED REFERENCE</span>
          <strong>{referenceProduct}</strong>
          <p>Change product type to start a different request.</p>
        </div>
      )}
      <label>Product type<select value={form.product} onChange={(event) => setProduct(event.target.value)} required>{Object.keys(productConfigs).map((product) => <option key={product}>{product}</option>)}</select></label>
      <label>Estimated quantity<select value={form.quantity} onChange={(event) => setValue('quantity', event.target.value)} required><option>Under 50 PCS</option><option>50–99 PCS</option><option>100–299 PCS</option><option>300+ PCS</option></select></label>
      <label>Intended use<select value={form.use} onChange={(event) => setValue('use', event.target.value)} required><option>BJJ / grappling</option><option>MMA / combat training</option><option>Boxing / striking</option><option>Wrestling</option><option>Gym / functional training</option><option>Retail / private label</option><option>Team / academy uniform</option></select></label>
      <label>{config.constructionLabel}<select value={form.construction} onChange={(event) => setValue('construction', event.target.value)} required>{config.constructionOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
      <label>Decoration and branding<select value={form.decoration} onChange={(event) => setValue('decoration', event.target.value)} required><option>Full sublimation artwork</option><option>Logo placement only</option><option>Private label and packaging</option><option>Mixed decoration / to be reviewed</option></select></label>
      <label>Artwork status<select value={form.artwork} onChange={(event) => setValue('artwork', event.target.value)} required><option>Logo ready; layout support needed</option><option>Complete production artwork ready</option><option>References only; design support needed</option><option>Reorder / existing specification</option></select></label>
      <details className="project-builder-wide brief-extras">
        <summary>Sizes, destination &amp; training preferences (optional)</summary>
      <fieldset><legend>Performance priorities <span>optional</span></legend><div>{config.priorities.map((item) => <label key={item}><input type="checkbox" checked={form.priorities.includes(item)} onChange={() => togglePriority(item)} />{item}</label>)}</div></fieldset>
      <label>Size range <span>optional</span><input value={form.sizes} onChange={(event) => setValue('sizes', event.target.value)} placeholder="Example: XS–3XL, adult and youth" /></label>
      <label>Destination country <span>optional</span><input value={form.destination} onChange={(event) => setValue('destination', event.target.value)} placeholder="Country or sales market" /></label>
      </details>
      <label className="project-builder-wide">Additional requirements <span>optional</span><textarea value={form.notes} onChange={(event) => setValue('notes', event.target.value)} rows={5} placeholder="Fabric, colors, labels, packaging, timing or reference-product notes" /></label>
      <section className="project-builder-contact project-builder-wide" aria-labelledby="project-builder-contact-title">
        <div className="project-builder-contact-heading">
          <p>CONTACT & SEND</p>
          <h2 id="project-builder-contact-title">Where should we send the project review?</h2>
          <span>No final artwork is required to start. Attach a logo or reference only if it helps explain the direction.</span>
        </div>
        <div className="project-builder-contact-grid">
          <label>Name<input value={contact.name} onChange={(event) => setContactValue('name', event.target.value)} autoComplete="name" placeholder="Your name" required /></label>
          <label>Company <span>optional</span><input value={contact.company} onChange={(event) => setContactValue('company', event.target.value)} autoComplete="organization" placeholder="Brand, gym or company" /></label>
          <label>Email<input type="email" value={contact.email} onChange={(event) => setContactValue('email', event.target.value)} autoComplete="email" placeholder="you@company.com" required /></label>
          <label>WhatsApp / phone <span>optional</span><input type="tel" value={contact.phone} onChange={(event) => setContactValue('phone', event.target.value)} autoComplete="tel" placeholder="+1 234 567 8900" /></label>
          <label>How did you find TONTON? <span>optional</span><select value={reportedDiscovery} onChange={(event) => setReportedDiscovery(event.target.value)}><option value="">Prefer not to say</option>{REPORTED_DISCOVERY.map(source => <option key={source}>{source}</option>)}</select></label>
          <label className="project-builder-contact-file">Logo or reference file <span>optional · PNG, JPG, WEBP, PDF or AI · max 4MB</span><input ref={attachmentInput} type="file" aria-invalid={!!fileError} aria-describedby={fileError ? 'project-builder-file-error' : undefined} accept=".png,.jpg,.jpeg,.webp,.pdf,.ai,image/png,image/jpeg,image/webp,application/pdf,application/postscript" onChange={(event) => selectAttachment(event.target.files?.[0] ?? null)} />{attachment && <span>Selected: {attachment.name}</span>}{fileError && <span id="project-builder-file-error" role="alert">{fileError}</span>}{(attachment || fileError) && <button type="button" onClick={() => { if (attachmentInput.current) attachmentInput.current.value = ''; selectAttachment(null); }}>Remove file</button>}</label>
          <label className="project-builder-honeypot" aria-hidden="true">Website<input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" /></label>
        </div>
      </section>
    </form>
    <aside className="project-builder-summary"><p>YOUR PROJECT BRIEF</p><h2>{form.product}</h2><dl>{referenceProduct && <div><dt>Reference</dt><dd>{referenceProduct}</dd></div>}<div><dt>Quantity</dt><dd>{form.quantity}</dd></div><div><dt>Use</dt><dd>{form.use}</dd></div><div><dt>Build</dt><dd>{form.construction}</dd></div><div><dt>Branding</dt><dd>{form.decoration}</dd></div><div><dt>Priorities</dt><dd>{form.priorities.join(', ') || 'To be discussed'}</dd></div></dl><p className="project-builder-note">The team will confirm the applicable MOQ, materials, sample route and schedule against this brief.</p><button form="project-builder-rfq" type="submit" className="project-builder-submit" disabled={onlineSubmissionAvailable !== true || submitStatus.state === 'submitting' || submitStatus.state === 'success' || !!fileError}>{onlineSubmissionAvailable === null ? 'CHECKING ONLINE SUBMISSION…' : onlineSubmissionAvailable === false ? 'USE WHATSAPP OR EMAIL BELOW' : submitStatus.state === 'submitting' ? 'SENDING PROJECT BRIEF…' : submitStatus.state === 'success' ? 'PROJECT BRIEF SENT' : 'SEND PROJECT BRIEF'}</button>{onlineSubmissionAvailable === false && <p role="status">Send your prepared brief using WhatsApp or email below. Your details are prefilled; attach reference files in that conversation. Online form delivery is currently unavailable.</p>}{submitStatus.message && <div className={`project-builder-status project-builder-status-${submitStatus.state}`} role="status" aria-live="polite"><strong>{submitStatus.state === 'success' ? 'PROJECT RECEIVED' : submitStatus.state === 'error' ? 'SEND FAILED' : 'SENDING'}</strong><p>{submitStatus.message}</p>{submitStatus.reference && <span>Reference: {submitStatus.reference}</span>}{submitStatus.state === 'success' && <p>Keep this reference for follow-up. We will review your specification and contact you using the details provided to clarify materials, artwork, sampling and quotation. Edit the form to prepare another request.</p>}</div>}<p className="project-builder-privacy">Your details are used only to review and respond to this project request.</p><button type="button" className="project-builder-copy" onClick={copySummary} aria-live="polite">{copyState}</button><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => recordBuilderEvent('whatsapp', form.product, entrySource, referenceProduct)}>Send by WhatsApp</a><a className="project-builder-email" href={email} onClick={() => recordBuilderEvent('email', form.product, entrySource, referenceProduct)}>Send by email</a></aside>
  </div>;
}
