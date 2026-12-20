import { useState } from "react";
import { ArrowUpRight, ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
const design = { url: '/images/mistriq-stage-design.png' };
const approvals = { url: '/images/mistriq-stage-approvals.png' };
const groundwork = { url: '/images/mistriq-stage-groundwork.png' };
const supervise = { url: '/images/mistriq-stage-supervise.png' };
const workforce = { url: '/images/mistriq-stage-workforce.png' };
const care = { url: '/images/mistriq-stage-care.png' };
import { serviceCategories, servicesInCategory } from '@/lib/catalogue';
const photos = [design.url, approvals.url, groundwork.url, supervise.url, workforce.url, care.url];
export function BrowseByStage() {
 const [active, setActive] = useState<number | null>(0);
 return <section className="wrap section services-section source-browse" aria-labelledby="browse-stage-title">
  <div className="browse-heading"><h2 id="browse-stage-title">Start where your build is today.</h2><p>Building new or renovating? Pick your stage and explore the support available.</p></div>
  <div className="browse-panels">{serviceCategories.map((category, i) => {
    const expanded = active === i;
    const number = String(i + 1).padStart(2, '0');
    const services = servicesInCategory(category.slug);
    const directOnCompact = category.slug !== 'plan-design';
    return <article className={`browse-panel ${expanded ? 'is-expanded' : ''} ${directOnCompact ? 'browse-direct-on-compact' : ''}`} key={category.slug}>
      <div className="browse-photo" aria-hidden="true"><img src={photos[i]} alt="" loading="lazy" width={600} height={1000} /></div>
      <h3><button id={`browse-tab-${i}`} className="browse-toggle" type="button" aria-label={`${number} ${category.name}`} aria-expanded={expanded} aria-controls={`browse-content-${i}`} onClick={() => setActive(expanded ? null : i)}>
        <img className="browse-thumb" src={photos[i]} alt="" loading="lazy" width={64} height={64} /><span className="browse-title-block"><span className="browse-count">{number}</span><span className="browse-name">{category.name}</span></span><ChevronDown size={20} className="browse-chevron" />
      </button>{directOnCompact && <Link className="browse-toggle browse-direct-link" to="/services/$category" params={{ category: category.slug }} aria-label={`${number} ${category.name}`}>
        <img className="browse-thumb" src={photos[i]} alt="" loading="lazy" width={64} height={64} /><span className="browse-title-block"><span className="browse-count">{number}</span><span className="browse-name">{category.name}</span></span><ArrowRight size={20} className="browse-chevron" />
      </Link>}</h3>
      <div className="browse-content" role="region" id={`browse-content-${i}`} aria-labelledby={`browse-tab-${i}`} hidden={!expanded}><p>{category.menuDescription}</p>
       {services.length > 0 && <ul>{services.map((service) => <li key={service.slug}><Link to="/services/$category/$service" params={{ category: category.slug, service: service.slug }}><span>{service.title}</span><ArrowUpRight size={16} /></Link></li>)}</ul>}
       <Link className="browse-view-all" to="/services/$category" params={{ category: category.slug }}>Explore {category.name} <ArrowRight size={16} /></Link>
      </div>
    </article>;
  })}</div>
 </section>;
}
