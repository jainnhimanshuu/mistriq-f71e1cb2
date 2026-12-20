import { Link } from '@tanstack/react-router';
import { ArrowRight, Pause } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { getCategory } from '@/lib/catalogue';
import roomRenovation from '@/assets/renovation/room-renovation.jpg.asset.json';
import terraceExtension from '@/assets/renovation/indian-terrace-extension.jpg.asset.json';
import repairTeam from '@/assets/renovation/mistriq-repair-team.jpg.asset.json';

/** Ways into MistriQ for a home that already stands; every link is a real catalogue service. */
export const renovationPaths = [
  {
    id: 'renovate',
    title: 'Renovate a room',
    text: 'Kitchen, bathroom, floors or paint. Get the scope checked before the crew arrives.',
    image: roomRenovation.url,
    imageAlt: 'Indian tradesmen renovating cabinets and wall tiles in an existing home kitchen.',
    services: ['build-supervise', 'workforce-contractors'],
  },
  {
    id: 'add-floor',
    title: 'Add a floor',
    text: 'Have the existing structure checked before you add load, and file the right papers.',
    image: terraceExtension.url,
    imageAlt: 'An Indian house with exposed terrace reinforcement rods and a concrete slab structure for an additional floor.',
    services: ['plan-design', 'build-supervise', 'approvals-documentation'],
  },
  {
    id: 'repair',
    title: 'Repair and upkeep',
    text: 'Leaks, wiring, pests and tanks. Book one visit for the problem in front of you.',
    image: repairTeam.url,
    imageAlt: 'Four Indian repair professionals holding trade tools and wearing MistriQ-branded uniforms.',
    services: ['build-supervise', 'home-care'],
  },
] as const;

export function RenovationPaths() {
  const [api, setApi] = useState<CarouselApi>();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const compact = window.matchMedia('(max-width: 1023px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(compact.matches && !motion.matches);
    update();
    compact.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => {
      compact.removeEventListener('change', update);
      motion.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => api.scrollNext(), 1500);
    return () => window.clearInterval(timer);
  }, [api, playing]);
  useEffect(() => {
    if (!api) return;
    const pause = () => setPlaying(false);
    api.on('pointerDown', pause);
    return () => { api.off('pointerDown', pause); };
  }, [api]);
  return (
    <section className="wrap section reno" aria-labelledby="reno-title">
      <div className="reno-head">
        <div>
          <h2 id="reno-title">Renovating, extending or repairing? Start here.</h2>
          <p>You don’t need a bare plot to use MistriQ. Book a single check, a trade or a clean-up for the home you live in.</p>
        </div>
        <Link className="button dark small" to="/plan-my-home/intake" search={{ intent: 'renovate' }}>
          Plan a renovation <ArrowRight size={14} />
        </Link>
      </div>
      <Carousel className="reno-carousel" aria-label="Renovation options" setApi={setApi} opts={{ loop: true, align: 'start', breakpoints: { '(min-width: 1024px)': { active: false } } }} onKeyDownCapture={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        setPlaying(false);
        if (event.key === 'ArrowLeft') api?.scrollPrev(); else api?.scrollNext();
      }}>
      <div className="reno-carousel-controls">
        <span>Explore your next step</span>
        <div>
          <Button variant="outline" size="icon" className="reno-carousel-arrow" aria-label={playing ? 'Pause renovation options' : 'Renovation options paused'} disabled={!playing} onClick={() => setPlaying(false)}><Pause size={16} /></Button>
          <CarouselPrevious className="reno-carousel-arrow" aria-label="Previous renovation option" onClick={() => { setPlaying(false); api?.scrollPrev(); }} />
          <CarouselNext className="reno-carousel-arrow" aria-label="Next renovation option" onClick={() => { setPlaying(false); api?.scrollNext(); }} />
        </div>
      </div>
      <CarouselContent className="reno-grid reno-track">
        {renovationPaths.map((path) => (
          <CarouselItem key={path.id} className="reno-slide" aria-label={path.title}>
          <article className="reno-card">
            <img src={path.image} alt={path.imageAlt} loading="lazy" width={1536} height={960} />
            <div>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul>
                {path.services.map((slug) => {
                  const s = getCategory(slug);
                  return s ? (
                    <li key={slug}>
                      <Link to="/services/$category" params={{ category: s.slug }}>
                        <span>{s.name}</span>
                        <em>Explore group</em>
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      </Carousel>
    </section>
  );
}
