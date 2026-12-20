import { ArrowUpRight, PackageCheck } from 'lucide-react';
import ultratech from '@/assets/products/ultratech.png.asset.json';
import acc from '@/assets/products/acc.webp.asset.json';
import tileAdhesive from '@/assets/products/tile-adhesive.jpg.asset.json';
import prince from '@/assets/products/prince-tee.jpg.asset.json';
import schneider from '@/assets/products/schneider-socket.jpg.asset.json';
import neoseal from '@/assets/products/neoseal-solvent.jpg.asset.json';

const shopUrl = 'https://mistriq-app.up.railway.app';
const products = [
  { brand: 'UltraTech', name: 'UltraTech PPC 50 kg', category: 'Cement & Concrete', size: '50 kg bag', image: ultratech.url, slug: 'ultratech-ppc-ultratech-ppc-50-kg' },
  { brand: 'ACC', name: 'ACC Cement 50 kg', category: 'Cement & Concrete', size: '50 kg bag', image: acc.url, slug: 'acc-cement-acc-cement-50-kg' },
  { brand: 'MYK Laticrete', name: 'MYK Laticrete 305 Tile Adhesive', category: 'Tiles & Flooring', size: '30 kg', image: tileAdhesive.url, slug: 'myk-laticrete-305-tile-adhesive-30kg' },
  { brand: 'Prince', name: 'Tee', category: 'Plumbing', size: 'CPVC · 15 mm / ½ inch', image: prince.url, slug: 'prince-cpvc-fittings-tee' },
  { brand: 'Schneider', name: '10A/16A 3-pin Socket Outlet with Shutter', category: 'Electrical', size: 'Standard', image: schneider.url, slug: 'schneider-new-sockets-10a-16a-3-pin-socket-outlet-with-shutter' },
  { brand: 'NeoSeal', name: '100 PVC Solvent Cement', category: 'Waterproofing', size: '100 ml HDPE can', image: neoseal.url, slug: 'neoseal-irrigation-cement-clear-100-pvc-solvent-cement' },
];

export function MaterialsShowcase() {
  return (
    <section className="material-band product-showcase" aria-labelledby="materials-showcase-title">
      <div className="wrap section">
        <div className="section-heading">
          <div>
            <h2 id="materials-showcase-title">Cement to tiles, from brands you know.</h2>
            <p>Real products for your next job. Compare specifications, sizes and today’s prices in the MistriQ shop.</p>
          </div>
          <a className="button dark small" href={shopUrl}>Browse materials <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="product-brand-line" aria-label="Featured brands">
          {products.map((product) => <span key={product.brand}>{product.brand}</span>)}
        </div>
        <ul className="product-shelf">
          {products.map((product) => (
            <li key={product.slug}>
              <a className="product-shelf-card" href={`${shopUrl}/product/${product.slug}`}>
                <div className="product-shelf-photo">
                  <span>{product.category}</span>
                  <img src={product.image} alt={`${product.brand} ${product.name} product photograph`} width={600} height={600} loading="lazy" />
                </div>
                <div className="product-shelf-info">
                  <p className="product-shelf-brand">{product.brand}</p>
                  <h3>{product.name}</h3>
                  <p>{product.size}</p>
                  <span className="product-shelf-action">View product <ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="product-shelf-note"><PackageCheck size={18} aria-hidden="true" /><p>Product photos from the MistriQ catalogue. Current prices and delivery availability are confirmed in the shop.</p></div>
      </div>
    </section>
  );
}