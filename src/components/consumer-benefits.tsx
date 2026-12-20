import planningPhoto from '@/assets/approvals/architect-studio.jpg.asset.json';
import inspectionPhoto from '@/assets/inspections/masonry.jpg.asset.json';
import { images } from '@/lib/mistriq';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import type { CarouselApi } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const benefitGroups = [
  {
    title: 'Plan with clarity.',
    photo: planningPhoto.url,
    photoAlt: 'Indian architect reviewing drawings in a sunlit design studio',
    description: 'A better start. Fewer second guesses.',
    benefits: [
      { name: 'Better Planning', message: 'Plan every stage before you build.' },
      { name: 'Expert Guidance', message: 'Make informed decisions with professional support.' },
      { name: 'Design Confidence', message: 'Visualise your dream home before execution.' },
      { name: 'Greater Control', message: 'Stay in charge of your homebuilding journey.' },
    ],
  },
  {
    title: 'Spend with confidence.',
    photo: inspectionPhoto.url,
    photoAlt: 'Indian male professional inspecting masonry at a home construction site',
    description: 'Know your materials. Know your money.',
    benefits: [
      { name: 'Price Transparency', message: 'Know exactly what you pay for.' },
      { name: 'Genuine Materials', message: 'Buy authentic materials with confidence.' },
      { name: 'Cost Savings', message: 'Spend smarter and minimise unnecessary expenses.' },
      { name: 'Quality Assurance', message: 'Get independent checks at every critical stage.' },
    ],
  },
  {
    title: 'Make room for life.',
    photo: images.living,
    photoAlt: 'Warm finished living room with natural light and comfortable seating',
    description: 'Less running around. More peace of mind.',
    benefits: [
      { name: 'Convenience', message: 'Everything your home needs, in one place.' },
      { name: 'Time Savings', message: 'Spend less time searching, travelling and coordinating.' },
      { name: 'Remote Management', message: 'Build your home from wherever you are.' },
      { name: 'Peace of Mind', message: 'Build with greater confidence and fewer worries.' },
    ],
  },
];

export function ConsumerBenefits() {
  const [api, setApi] = useState<CarouselApi>();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!motion.matches);
    const update = () => setPlaying(!motion.matches);
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => api.scrollNext(), 6000);
    return () => window.clearInterval(timer);
  }, [api, playing]);
  useEffect(() => {
    if (!api) return;
    const pause = () => setPlaying(false);
    api.on('pointerDown', pause);
    return () => { api.off('pointerDown', pause); };
  }, [api]);
  return (
    <section className="wrap section consumer-benefits" aria-labelledby="consumer-benefits-title">
      <div className="benefits-heading">
        <div className="benefits-intro">
          <h2 id="consumer-benefits-title">Your home. Your decisions.<br /><span>More confidence at every step.</span></h2>
          <p>Building new, renovating or repairing—MistriQ brings the planning, people and materials together. Here’s what that means for you.</p>
        </div>
      </div>
      <Carousel className="benefits-carousel" setApi={setApi} opts={{ loop: true, align: 'start' }} aria-label="MistriQ benefits" onKeyDownCapture={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        setPlaying(false);
        if (event.key === 'ArrowLeft') api?.scrollPrev(); else api?.scrollNext();
      }}>
        <div className="benefits-carousel-controls"><span>Explore what MistriQ brings to your home.</span><div>
          <Button variant="outline" size="icon" className="benefits-carousel-arrow" aria-label={playing ? 'Pause benefits' : 'Play benefits'} onClick={() => setPlaying((current) => !current)}>{playing ? <Pause size={16} /> : <Play size={16} />}</Button>
          <CarouselPrevious className="benefits-carousel-arrow" onClick={() => { setPlaying(false); api?.scrollPrev(); }} />
          <CarouselNext className="benefits-carousel-arrow" onClick={() => { setPlaying(false); api?.scrollNext(); }} />
        </div></div>
        <CarouselContent>
        {benefitGroups.map((group) => (
          <CarouselItem key={group.title} aria-label={group.title}>
          <div className="benefits-group" key={group.title}>
            <div className="benefits-photo"><img src={group.photo} alt={group.photoAlt} width={1536} height={1024} loading="lazy" /></div>
            <div className="benefits-group-copy">
            <div className="benefits-group-heading">
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <ul className="benefits-list">
              {group.benefits.map(({ name, message }) => (
                <li key={name}>
                  <div><h4>{name}</h4><p>{message}</p></div>
                </li>
              ))}
            </ul>
            </div>
          </div>
          </CarouselItem>
        ))}
        </CarouselContent>
      </Carousel>
      <div className="benefits-closing"><span aria-hidden="true" /><p>From the first idea to everyday upkeep, <strong>keep your home journey in your hands.</strong></p></div>
    </section>
  );
}