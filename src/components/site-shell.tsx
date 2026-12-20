import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  Boxes,
  ChevronDown,
  ChevronRight,
  DoorOpen,
  Droplets,
  FileText,
  HardHat,
  House,
  MapPin,
  Menu,
  PencilRuler,
  ShieldCheck,
  Tag,
  ClipboardList,
  Ruler,
  Building2,
  Compass,
  FlaskConical,
  Shovel,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { MISTRIQ_SITE } from '@/lib/mistriq';
import { useQuery } from '@tanstack/react-query';
import { accountQuery } from '@/lib/account';
import logoAsset from '@/assets/mistriq-logo.svg.asset.json';
import menuHome from '@/assets/catalogue/lp-journey-handover.asset.json';
import logoOnDarkAsset from '@/assets/mistriq-logo-on-dark.svg.asset.json';
import {
  allMaterialCategories,
  getMaterialCategory,
  materialAssurances,
  materialGroups,
  popularMaterialSlugs,
  serviceAssurances,
  serviceCategories,
  servicesInCategory,
  toolAssurances,
  toolGroups,
} from '@/lib/catalogue';

type MenuId = 'services' | 'materials' | 'tools';
const menuLabels: { id: MenuId; label: string }[] = [
  { id: 'services', label: 'Services' },
  { id: 'materials', label: 'Materials' },
  { id: 'tools', label: 'Free tools' },
];
const categoryIcons: LucideIcon[] = [PencilRuler, FileText, Shovel, HardHat, Users, House];
const assuranceIcons: LucideIcon[] = [ShieldCheck, Tag, MapPin, ClipboardList];
const professionalIcons: LucideIcon[] = [Ruler, Building2, Compass, MapPin, FlaskConical];
const groupIcons: LucideIcon[] = [Boxes, Droplets, Bath, DoorOpen];

function Assurances({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="mm-assurances">
      {items.map(([title, text], i) => {
        const Icon = assuranceIcons[i] ?? ShieldCheck;
        return <li key={title}>
          <Icon size={20} aria-hidden="true" />
          <div><strong>{title}</strong><span>{text}</span></div>
        </li>;
      })}
    </ul>
  );
}

function ServicesPanel() {
  const [active, setActive] = useState(0);
  const category = serviceCategories[active] ?? serviceCategories[0];
  if (!category) return null;
  const list = servicesInCategory(category.slug);
  return (
    <>
      <div className="mm-grid mm-grid-services">
        <div className="mm-col">
          <p className="mm-label">What do you need?</p>
          <ul className="mm-primary">
            {serviceCategories.map((c, i) => {
              const Icon = categoryIcons[i] ?? HardHat;
              return (
                <li key={c.slug}>
                  <Link
                    to="/services/$category"
                    params={{ category: c.slug }}
                    className={i === active ? 'is-active' : ''}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="mm-icon">
                      <Icon size={17} />
                    </span>
                    <span className="mm-text">
                      <strong>{c.name}</strong>
                      <span>{c.menuDescription}</span>
                    </span>
                    <ChevronRight size={15} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mm-col mm-divided">
          <p className="mm-label">{list.length ? 'By service' : category.name}</p>
          {list.length === 0 && <p>{category.menuDescription}</p>}
          <ul className="mm-list">
            {list.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$category/$service" params={{ category: s.category, service: s.slug }}>
                  <span>{s.title}</span>
                  <ChevronRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mm-col mm-divided">
          {category.professionals.length > 0 && <p className="mm-label">By professional</p>}
          {category.professionals.length === 0 && <Link className="text-link" to="/services/$category" params={{ category: category.slug }}>Explore {category.name} <ArrowRight size={14} /></Link>}
          <ul className="mm-list mm-professionals">
            {category.professionals.map((p, i) => {
              const Icon = professionalIcons[i] ?? HardHat;
              return <li key={p.label}>
                <Link to="/services/$category/$service" params={{ category: category.slug, service: p.service }}>
                  <Icon size={18} aria-hidden="true" /><span>{p.label}</span>
                </Link>
              </li>;
            })}
          </ul>
        </div>
        <aside className="mm-aside mm-home-aside">
          <div className="mm-aside-copy">
          <p className="mm-label">Not sure where to start</p>
          <p className="mm-aside-title">Tell us your plot and stage.</p>
          <p>We point you to the service that comes next, with its price where one is fixed.</p>
          <Link className="button dark small" to="/mistri">
            Ask a question <ArrowRight size={14} />
          </Link>
          </div>
          <img src={menuHome.url} alt="Modern two-storey home at dusk" width={600} height={600} loading="lazy" />
        </aside>
      </div>
      <Assurances items={serviceAssurances} />
    </>
  );
}

function MaterialsPanel() {
  const [active, setActive] = useState(0);
  const group = materialGroups[active] ?? materialGroups[0];
  if (!group) return null;
  return (
    <>
      <div className="mm-grid">
        <div className="mm-col">
          <p className="mm-label">Shop by category</p>
          <ul className="mm-primary">
            {materialGroups.map((g, i) => {
              const Icon = groupIcons[i] ?? Boxes;
              return (
                <li key={g.id}>
                  <Link
                    to="/marketplace"
                    hash={g.id}
                    className={i === active ? 'is-active' : ''}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="mm-icon">
                      <Icon size={17} />
                    </span>
                    <span className="mm-text">
                      <strong>{g.name}</strong>
                      <span>{g.description}</span>
                    </span>
                    <ChevronRight size={15} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mm-col mm-divided">
          <p className="mm-label">{group.name}</p>
          <ul className="mm-list">
            {group.categories.map((c) => (
              <li key={c.slug}>
                <Link to="/marketplace/category/$slug" params={{ slug: c.slug }}>
                  <span>{c.name}</span>
                  <ChevronRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mm-col mm-divided">
          <p className="mm-label">Popular right now</p>
          <ul className="mm-list">
            {popularMaterialSlugs.map((slug) => {
              const found = getMaterialCategory(slug);
              return found ? (
                <li key={slug}>
                  <Link to="/marketplace/category/$slug" params={{ slug }}>
                    <span>{found.category.name}</span>
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
          <p className="mm-label mm-label-spaced">All categories</p>
          <ul className="mm-all">
            {allMaterialCategories.map((c) => (
              <li key={c.slug}>
                <Link to="/marketplace/category/$slug" params={{ slug: c.slug }}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="mm-aside">
          <p className="mm-label">Buying for a site</p>
          <p className="mm-aside-title">Rates before the truck leaves.</p>
          <p>Browse by category, compare brands, and add what you need — GST included on the shelf price.</p>
          <Link className="button dark small" to="/marketplace">
            Open materials <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
      <Assurances items={materialAssurances} />
    </>
  );
}

function ToolsPanel() {
  return (
    <>
      <div className="mm-grid mm-grid-tools">
        {toolGroups.map((g, i) => (
          <div className={`mm-col ${i > 0 ? 'mm-divided' : ''}`} key={g.name}>
            <p className="mm-label">{g.name}</p>
            <ul className="mm-primary mm-plain">
              {g.tools.map((t) => (
                <li key={t.slug}>
                  <Link to="/tools/$slug" params={{ slug: t.slug }}>
                    <span className="mm-text">
                      <strong>{t.name}</strong>
                      <span>{t.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <aside className="mm-aside">
          <p className="mm-label">Free tools</p>
          <p className="mm-aside-title">Work it out before you spend.</p>
          <p>Every tool is free and needs no account. Sign in only to save a result to your home.</p>
          <Link className="button dark small" to="/tools">
            See all tools <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
      <Assurances items={toolAssurances} />
    </>
  );
}

export function SiteHeader() {
  const signedIn = Boolean(useQuery(accountQuery).data?.user);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const shellRef = useRef<HTMLElement>(null);
  const isOpen = menu !== null || mobileOpen;

  function closeAll() {
    setMenu(null);
    setMobileOpen(false);
  }
  // Any link inside the header closes the open menu, including a link to the page already shown.
  function closeOnLink(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest('a')) closeAll();
  }

  useEffect(() => {
    if (!isOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeAll();
    }
    function onPointer(event: PointerEvent) {
      if (shellRef.current && event.target instanceof Node && !shellRef.current.contains(event.target)) closeAll();
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [isOpen]);

  return (
    <>
      <div className="utility">
        <div className="wrap utility-inner">
          <Link to="/tools/$slug" params={{ slug: 'color-visualizer' }}>
            New: Colour &amp; material visualizer <ArrowRight size={12} />
          </Link>
          <div className="utility-right">
            <span>English</span>
            <span><MapPin size={14} /> Maharashtra</span>
            <span>Nashik</span>
          </div>
        </div>
      </div>
      <header className="site-header" ref={shellRef} onClick={closeOnLink}>
        <div className="wrap nav">
          <Link to="/" className="wordmark" aria-label="MistriQ home">
            <img src={logoAsset.url} alt="" width={3252} height={876} />
          </Link>
          <nav className="desktop-links" aria-label="Primary navigation">
            {menuLabels.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`nav-link ${menu === m.id ? 'is-open' : ''}`}
                aria-expanded={menu === m.id}
                aria-controls={`mega-${m.id}`}
                onClick={() => setMenu(menu === m.id ? null : m.id)}
              >
                {m.label} <ChevronDown size={13} />
              </button>
            ))}
            <Link to="/about" activeProps={{ className: 'is-current' }}>
              Resources
            </Link>
          </nav>
          <div className="nav-actions">
            <Link className="sign-in" to={signedIn ? '/account' : '/login'}>
              {signedIn ? 'Account' : 'Sign in'}
            </Link>
            <Link className="button dark small" to="/plan-my-home">
              Plan my home
            </Link>
            <button
              type="button"
              className="mobile-menu icon-button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMenu(null);
                setMobileOpen(!mobileOpen);
              }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menu && (
          <div
            className="mm-panel"
            id={`mega-${menu}`}
            role="region"
            aria-label={`${menuLabels.find((m) => m.id === menu)?.label ?? ''} menu`}
          >
            <div className="wrap">
              {menu === 'services' && <ServicesPanel />}
              {menu === 'materials' && <MaterialsPanel />}
              {menu === 'tools' && <ToolsPanel />}
            </div>
          </div>
        )}
        {mobileOpen && (
          <nav className="mnav" id="mobile-navigation" aria-label="Mobile navigation">
            {menuLabels.map((m) => {
              const open = mobileSection === m.id;
              return (
                <div className="mnav-section" key={m.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`mnav-${m.id}`}
                    onClick={() => setMobileSection(open ? null : m.id)}
                  >
                    {m.label} <ChevronDown size={18} className={open ? 'is-turned' : ''} />
                  </button>
                  {open && (
                    <div className="mnav-links" id={`mnav-${m.id}`}>
                      {m.id === 'services' && (
                        <>
                          {serviceCategories.map((c) => (
                            <Link key={c.slug} to="/services/$category" params={{ category: c.slug }}>
                              <strong>{c.name}</strong>
                              <span>{c.menuDescription}</span>
                            </Link>
                          ))}
                          <Link className="mnav-all" to="/services">
                            All services <ArrowRight size={15} />
                          </Link>
                        </>
                      )}
                      {m.id === 'materials' && (
                        <>
                          {materialGroups.map((g) => (
                            <div className="mnav-group" key={g.id}>
                              <p>{g.name}</p>
                              {g.categories.map((c) => (
                                <Link key={c.slug} to="/marketplace/category/$slug" params={{ slug: c.slug }}>
                                  {c.name}
                                </Link>
                              ))}
                            </div>
                          ))}
                          <Link className="mnav-all" to="/marketplace">
                            All materials <ArrowRight size={15} />
                          </Link>
                        </>
                      )}
                      {m.id === 'tools' && (
                        <>
                          {toolGroups.flatMap((g) => g.tools).map((t) => (
                            <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }}>
                              <strong>{t.name}</strong>
                              <span>{t.description}</span>
                            </Link>
                          ))}
                          <Link className="mnav-all" to="/tools">
                            All tools <ArrowRight size={15} />
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            <Link className="mnav-direct" to="/about">
              Resources
            </Link>
            <Link className="mnav-direct" to="/mistri">
              Ask Mistri
            </Link>
            <Link className="mnav-direct" to={signedIn ? '/account' : '/login'}>
              {signedIn ? 'Account' : 'Sign in'}
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

const footerMaterials = allMaterialCategories.slice(0, 8);
const footerTools = toolGroups.flatMap((g) => g.tools).slice(0, 6);
const supportLinks = [
  ['Help centre', 'help-center'],
  ['Delivery policy', 'delivery-policy'],
  ['Return & refund policy', 'return-refund-policy'],
  ['Privacy policy', 'privacy-policy'],
  ['Cookie policy', 'cookie-policy'],
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link className="wordmark" to="/" aria-label="MistriQ home">
            <img src={logoOnDarkAsset.url} alt="" width={3252} height={876} loading="lazy" />
          </Link>
          <p>
            Thoughtful expertise. Honest pricing.
            <br />
            Everything your home needs, in one place.
          </p>
        </div>
        <div>
          <h4>MistriQ</h4>
          <Link to="/services">Services</Link>
          <Link to="/plan-my-home">Plan my home</Link>
          <Link to="/marketplace">Materials</Link>
          <Link to="/join-as-professional">For professionals</Link>
          <Link to="/about">About us</Link>
        </div>
        <div>
          <h4>Materials</h4>
          {footerMaterials.map((c) => (
            <Link key={c.slug} to="/marketplace/category/$slug" params={{ slug: c.slug }}>
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Free tools</h4>
          {footerTools.map((t) => (
            <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }}>
              {t.name}
            </Link>
          ))}
          <Link to="/tools">All tools</Link>
        </div>
        <div>
          <h4>Support</h4>
          {supportLinks.map(([label, slug]) => (
            <Link key={slug} to="/support/$slug" params={{ slug }}>
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 MistriQ Solutions Pvt Ltd. Made for Indian homes.</span>
        <span>English · Maharashtra</span>
      </div>
    </footer>
  );
}
