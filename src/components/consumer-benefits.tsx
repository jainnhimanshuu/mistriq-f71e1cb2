import { BadgeCheck, Clock3, Compass, Eye, Globe2, HandCoins, Layers3, ListChecks, ReceiptText, ShieldCheck, SlidersHorizontal, Smile } from 'lucide-react';

const benefitGroups = [
  {
    title: 'Plan with clarity.',
    description: 'A better start. Fewer second guesses.',
    benefits: [
      { name: 'Better Planning', message: 'Plan every stage before you build.', icon: ListChecks },
      { name: 'Expert Guidance', message: 'Make informed decisions with professional support.', icon: Compass },
      { name: 'Design Confidence', message: 'Visualise your dream home before execution.', icon: Eye },
      { name: 'Greater Control', message: 'Stay in charge of your homebuilding journey.', icon: SlidersHorizontal },
    ],
  },
  {
    title: 'Spend with confidence.',
    description: 'Know your materials. Know your money.',
    benefits: [
      { name: 'Price Transparency', message: 'Know exactly what you pay for.', icon: ReceiptText },
      { name: 'Genuine Materials', message: 'Buy authentic materials with confidence.', icon: BadgeCheck },
      { name: 'Cost Savings', message: 'Spend smarter and minimise unnecessary expenses.', icon: HandCoins },
      { name: 'Quality Assurance', message: 'Get independent checks at every critical stage.', icon: ShieldCheck },
    ],
  },
  {
    title: 'Make room for life.',
    description: 'Less running around. More peace of mind.',
    benefits: [
      { name: 'Convenience', message: 'Everything your home needs, in one place.', icon: Layers3 },
      { name: 'Time Savings', message: 'Spend less time searching, travelling and coordinating.', icon: Clock3 },
      { name: 'Remote Management', message: 'Build your home from wherever you are.', icon: Globe2 },
      { name: 'Peace of Mind', message: 'Build with greater confidence and fewer worries.', icon: Smile },
    ],
  },
];

export function ConsumerBenefits() {
  return (
    <section className="wrap section consumer-benefits" aria-labelledby="consumer-benefits-title">
      <div className="benefits-heading">
        <div className="benefits-count" aria-label="12 benefits, one MistriQ">
          <span aria-hidden="true">12</span>
          <p>benefits.<br />One MistriQ.</p>
        </div>
        <div className="benefits-intro">
          <h2 id="consumer-benefits-title">Your home. Your decisions.<br /><span>More confidence at every step.</span></h2>
          <p>Building new, renovating or repairing—MistriQ brings the planning, people and materials together. Here’s what that means for you.</p>
        </div>
      </div>
      <div className="benefits-groups">
        {benefitGroups.map((group, groupIndex) => (
          <div className="benefits-group" key={group.title}>
            <div className="benefits-group-heading">
              <span className="benefits-group-number" aria-hidden="true">0{groupIndex + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <ul className="benefits-list">
              {group.benefits.map(({ name, message, icon: Icon }) => (
                <li key={name}>
                  <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                  <div><h4>{name}</h4><p>{message}</p></div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="benefits-closing"><span aria-hidden="true" /><p>From the first idea to everyday upkeep, <strong>keep your home journey in your hands.</strong></p></div>
    </section>
  );
}