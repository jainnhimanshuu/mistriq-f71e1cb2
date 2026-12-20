import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, Cuboid, LayoutTemplate, Plus, Sofa, Waves, Zap } from 'lucide-react';
import { Band, Crumbs, CrumbSep, PriceKey } from '@/components/catalogue-ui';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { packageBand, type Service } from '@/lib/catalogue';
import { MISTRIQ_SITE } from '@/lib/mistriq';
import { architecturePage as content, toggleDesignDeliverable, toggleRoomReference } from '@/lib/service-pages';

const icons = { layout: LayoutTemplate, electrical: Zap, plumbing: Waves, '3d': Cuboid, interior: Sofa, elevation: Building2 };
type Space = (typeof content.spaces)[number];

export function ArchitectureServicePage({ service }: { service: Service }) {
  const [ready, setReady] = useState(false);
  const [space, setSpace] = useState<Space>('Bedroom');
  const [choices, setChoices] = useState<Record<string, string[]>>({ Bedroom: ['oak', 'airy'] });
  const [notes, setNotes] = useState<Record<string, string>>({ Bedroom: 'The oak headboard and the light, neutral colours.' });
  const [brief, setBrief] = useState<string>(content.sampleBrief);
  const [deliverables, setDeliverables] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  useEffect(() => setReady(true), []);
  const selected = choices[space] ?? [];
  const bedroom = space === 'Bedroom' || space === 'Guest room';
  const roomImage = content.roomImages[space as keyof typeof content.roomImages];
  const references = bedroom ? content.bedrooms : roomImage ? [{ id: space, title: `${space} inspiration`, subtitle: 'Materials, proportions and natural light', image: roomImage }] : [];
  const total = Object.values(choices).reduce((count, values) => count + values.length, 0);
  const spaces = Object.values(choices).filter((values) => values.length > 0).length;
  const bookingUrl = `${MISTRIQ_SITE}/services/${service.category}/${service.slug}`;

  function choose(id: string) {
    setNotice(!selected.includes(id) && selected.length === 3 ? 'You can choose up to three references per space. Remove one to choose another.' : '');
    setChoices((previous) => ({ ...previous, [space]: toggleRoomReference(previous[space] ?? [], id) }));
  }

  return (
    <main className="wrap ad-page" data-testid={ready ? 'architecture-ready' : 'architecture-loading'}>
      <div className="ad-context">
        <Crumbs><Link to="/services">Services</Link><CrumbSep /><Link to="/services/$category" params={{ category: service.category }}>Plan & Design</Link><CrumbSep /><span aria-current="page">Architecture & Structural Engineering</span></Crumbs>
        <span className="ad-sample">Sample project · Nashik 30 × 50 ft</span>
      </div>
      <header className="ad-heading"><h1>{content.title}</h1><p>{content.description}</p></header>
      <nav className="ad-stepper" aria-label="Design workflow">
        <a href="#room-references"><span>1</span>Room references</a><i /><a href="#design-brief"><span>2</span>Design brief</a><i /><a href="#design-deliverables"><span>3</span>Choose service</a>
      </nav>

      <div className="ad-workspace" id="room-references">
        <section className="ad-card ad-reference-panel" aria-labelledby="references-title">
          <h2 id="references-title">Show us what you like</h2>
          <p>Pick up to three images per space. Add a note about what you like, or skip a space.</p>
          <div className="ad-spaces" role="group" aria-label="Home spaces">{content.spaces.map((item) => <button key={item} type="button" aria-pressed={space === item} onClick={() => { setSpace(item); setNotice(''); }}>{item}</button>)}</div>
          <div className="ad-room-heading"><h3>{space}</h3><span aria-live="polite">{selected.length} of 3 selected</span></div>
          <div className="ad-references">{references.map((reference, index) => {
            const on = selected.includes(reference.id);
            return <button key={reference.id} type="button" className={on ? 'is-selected' : ''} aria-pressed={on} aria-label={reference.title} onClick={() => choose(reference.id)}>
              <img src={reference.image} alt={reference.title} width={800} height={600} {...(index === 0 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
              <span className="ad-check" aria-hidden="true">{on ? <Check size={16} /> : <Plus size={16} />}</span><span className="ad-ref-caption"><strong>{reference.title}</strong><span>{reference.subtitle}</span></span>
            </button>;
          })}</div>
          {references.length === 0 && <p className="ad-empty">No curated photographs for this space yet. Add your preferences in the note below.</p>}
          <p className="ad-notice" role="status">{notice}</p>
          <label className="ad-field">What would you like to use in this {space.toLowerCase()}?<input value={notes[space] ?? ''} onChange={(event) => setNotes((previous) => ({ ...previous, [space]: event.target.value }))} placeholder="Materials, colours, layout or details you like" /></label>
          <div className="ad-actions"><button type="button" className="button outline" onClick={() => { setSpace(content.spaces[(content.spaces.indexOf(space) + 1) % content.spaces.length] ?? 'Bedroom'); setNotice(''); }}>Next space</button><a className="button dark" href="#design-brief">Review design brief <ArrowRight size={15} /></a></div>
        </section>

        <aside className="ad-card ad-summary" aria-label="Sample project inputs">
          <h3>Sample project inputs</h3><p className="ad-demo-note">A Stitch sample, not your saved account details.</p>
          <div className="ad-input-block"><span>Plan my home</span><strong>Nashik · 30 × 50 ft</strong><p>Ground + 1 · East-facing</p></div>
          <div className="ad-input-block"><span>Vastu services</span><p><Check size={15} /> Example recommendations</p><Link className="text-link" to="/services/$category/$service" params={{ category: 'plan-design', service: 'vastu' }}>Explore Vastu services <ArrowRight size={13} /></Link></div>
          <details><summary>View sample summary <ChevronDown size={15} /></summary><p>Three bedrooms, a ground-floor guest room, covered parking and a separate puja room.</p></details>
          <p className="ad-count" aria-live="polite">{total} references across {spaces} {spaces === 1 ? 'space' : 'spaces'}</p>
          <p className="ad-demo-note">Your selections and edits stay on this page until you leave or reload. They are not saved to your account.</p>
          <Link className="text-link" to="/plan-my-home">Start with your home details <ArrowRight size={13} /></Link>
        </aside>
      </div>

      <section className="ad-section" id="design-brief" aria-labelledby="brief-title">
        <h2 id="brief-title">Turn preferences into a brief</h2>
        <div className="ad-brief-grid">
          <div className="ad-card"><div className="ad-card-heading"><h3>Nashik sample project</h3><span className="ad-sample">Draft</span></div><label className="ad-field">Editable design brief<textarea rows={8} value={brief} onChange={(event) => setBrief(event.target.value)} /></label>
            <div className="ad-brief-notes"><strong>Your room preferences</strong>{Object.entries(choices).filter(([, values]) => values.length).map(([room, values]) => <p key={room}>{room}: {values.map((id) => content.bedrooms.find((reference) => reference.id === id)?.title ?? `${room} inspiration`).join(', ')}</p>)}{Object.entries(notes).filter(([, note]) => note.trim()).map(([room, note]) => <p key={room}><strong>{room} note:</strong> {note}</p>)}</div>
            <div className="ad-tags"><span>Sample home details</span><span>{total} room references</span><span>Dimensions & access to confirm</span></div>
          </div>
          <div className="ad-card ad-review"><h3>How review & release works</h3><p>A guide to the design process; no request has been submitted.</p><ol>{content.milestones.map((milestone, index) => <li key={milestone}><span>{index + 1}</span><strong>{milestone}</strong></li>)}</ol><p>For renovations or extensions, the architect and engineer also review the existing structure and the agreed room scope.</p></div>
        </div>
      </section>

      <section className="ad-section" id="design-deliverables" aria-labelledby="deliverables-title"><h2 id="deliverables-title">Choose the design deliverable</h2><p>Select one or more design deliverables. Click a selected card again to remove it. Availability and exact scope are confirmed on MistriQ.</p>
        <div className="ad-deliverables">{content.deliverables.map((item) => { const Icon = icons[item.icon]; const on = deliverables.includes(item.title); return <button className={`ad-card ${on ? 'is-selected' : ''}`} key={item.title} type="button" aria-pressed={on} onClick={() => setDeliverables((previous) => toggleDesignDeliverable(previous, item.title))}><Icon size={24} /><h3>{item.title}</h3><p>{item.text}</p><span className="ad-gate">{item.gate}</span><span className="ad-delivery-action">{on ? 'Selected' : 'Select deliverable'} {on ? <Check size={15} /> : <Plus size={15} />}</span></button>; })}</div>
        <div className="ad-bundle"><div><h3>Complete package</h3><p>Discuss all six design deliverables under one request with coordinated reviews and a shared 2D base.</p></div><Dialog><DialogTrigger asChild><button className="button dark" type="button">Start complete package <ArrowRight size={15} /></button></DialogTrigger><DialogContent className="rounded-xl w-[calc(100%_-_2rem)] p-8"><span className="ad-sample w-fit">Demo confirmation</span><span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary" aria-hidden="true"><Check size={26} /></span><DialogTitle className="text-2xl font-normal leading-tight">Your request has been sent.</DialogTitle><DialogDescription>Our team will reach out to you shortly.</DialogDescription><p className="text-sm text-muted-foreground">This is a demonstration only. No request has been sent, and no team follow-up is scheduled.</p><DialogClose asChild><button className="button dark" type="button">Got it</button></DialogClose></DialogContent></Dialog></div>
        {deliverables.length > 0 && <div className="ad-delivery-confirm" role="status"><span><strong>{deliverables.length} {deliverables.length === 1 ? 'deliverable' : 'deliverables'} selected:</strong> {deliverables.join(', ')}. Confirm this scope with MistriQ. Your page edits are not transferred.</span><a className="text-link" href={bookingUrl}>Discuss on MistriQ <ArrowUpRight size={15} /></a></div>}
      </section>
      <section className="ad-section" aria-labelledby="architecture-packages"><h2 id="architecture-packages">Architecture & engineering packages</h2><p>The current MistriQ packages. A chosen design deliverable is not automatically included in every package.</p><PriceKey /><div className="ad-packages">{service.packages.map((item, index) => <div className="ad-card" key={item.name}><h3>{item.name}</h3><Band band={packageBand(index, service.packages.length)} /><p>{item.bestFor}</p><ul>{item.included.map((line) => <li key={line}><Check size={14} />{line}</li>)}</ul><p>Not included: {item.excluded.join(', ')}</p><a className="text-link" href={bookingUrl}>View package on MistriQ <ArrowUpRight size={14} /></a></div>)}</div><p className="ad-safety">{service.goodToKnow}</p></section>
    </main>
  );
}