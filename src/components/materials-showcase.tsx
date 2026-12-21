import { MISTRIQ_SHOP } from '@/lib/mistriq';
import { ArrowUpRight, ShieldCheck, PackageCheck, ReceiptText } from 'lucide-react';
const ultratech = { url: '/images/products/ultratech.png' };
const plywood = { url: '/images/shop/mat-plywood-laminates.jpg' };
const paint = { url: '/images/products/paint-category.png' };
const wires = { url: '/images/products/wires-category.png' };
const bathware = { url: '/images/shop/mat-bath.jpg' };

const shopUrl = MISTRIQ_SHOP;
const materials = [
  { name: 'Cement', brand: 'UltraTech', detail: 'PPC · 50 kg bag', image: ultratech.url, category: 'cement-concrete' },
  { name: 'Paint', brand: 'Birla Opus', detail: 'Color Fresh interior emulsion', image: paint.url, category: 'paint' },
  { name: 'Plywoods', brand: 'Plywood & laminates', detail: 'Boards for furniture & interiors', image: plywood.url, category: 'plywood-laminates' },
  { name: 'Electric wires', brand: 'Polycab', detail: 'Optima+ LF FR house wire', image: wires.url, category: 'electrical' },
  { name: 'Bathware', brand: 'Bathroom essentials', detail: 'Sanitaryware & bathroom fittings', image: bathware.url, category: 'bathroom-sanitaryware' },
];

export function MaterialsShowcase() {
  return (
    <section className="material-band product-showcase" aria-labelledby="materials-showcase-title">
      <div className="wrap section material-split">
        <div className="material-story">
          <h2 id="materials-showcase-title">Materials you know.<br /><span>Assurance you can trust.</span></h2>
          <p>From the first bag of cement to the finishing touches, find the right materials for your build or renovation—all in one MistriQ shop.</p>
          <ul className="material-promises">
            <li><ShieldCheck size={23} aria-hidden="true" /><div><h3>Genuine products. Guaranteed.</h3><p>Choose named brands and clearly listed product specifications.</p></div></li>
            <li><PackageCheck size={23} aria-hidden="true" /><div><h3>MistriQ assurance</h3><p>Check your delivery against the bill. Report damaged or wrong items within 24 hours.</p></div></li>
            <li><ReceiptText size={23} aria-hidden="true" /><div><h3>Clear prices. One bill.</h3><p>See current rates in the shop, with delivery charges confirmed before dispatch.</p></div></li>
          </ul>
          <a className="button dark" href={shopUrl}>Browse materials <ArrowUpRight size={16} aria-hidden="true" /></a>
          <p className="material-terms">Product warranties and return terms vary by item. Check the details in the shop before ordering.</p>
        </div>
        <div className="material-collection">
          <ul className="material-category-grid">
            {materials.map((material) => (
              <li key={material.category}>
                <a href={`${shopUrl}/browse?category=${material.category}&name=${encodeURIComponent(material.name)}`}>
                  <div className="material-category-photo"><img src={material.image} alt={`${material.brand} ${material.name} product photograph`} width={600} height={600} loading="lazy" /></div>
                  <div className="material-category-copy"><span>{material.brand}</span><h3>{material.name}</h3><p>{material.detail}</p><ArrowUpRight size={16} aria-hidden="true" /></div>
                </a>
              </li>
            ))}
          </ul>
          <p className="material-photo-note">Real product photos from the MistriQ catalogue.</p>
        </div>
      </div>
    </section>
  );
}
