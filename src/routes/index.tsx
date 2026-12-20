import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { BuildJourney } from '@/components/build-journey';
import { BrowseByStage } from '@/components/browse-by-stage';
import { RenovationPaths } from '@/components/renovation-paths';
import { MaterialsShowcase } from '@/components/materials-showcase';
import { ConsumerBenefits } from '@/components/consumer-benefits';
import { ArrowUp, ArrowUpRight, ArrowRight, HardHat, House, Check } from 'lucide-react';
import { images, MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
export const Route = createFileRoute('/')({head:()=>pageHead('MistriQ — Everything your home needs','Build new, renovate or repair. Plan with Mistri, book verified professionals and buy materials at clear prices, from plot to handover and after.',images.hero),component:Home});
function AskBox({compact=false}:{compact?:boolean}){
 const [mode,setMode]=useState('ask');const [question,setQuestion]=useState('');const navigate=useNavigate();
 function submit(e:React.FormEvent){e.preventDefault();if(!question.trim())return;if(mode==='find'){void navigate({to:'/services',search:{q:question.trim()}})}else{void navigate({to:'/mistri',search:{q:question.trim()}})}}
 return <div className="ask-box">{!compact&&<div className="mode-tabs"><button className={mode==='ask'?'active':''} onClick={()=>setMode('ask')}>Ask Mistri</button><button className={mode==='find'?'active':''} onClick={()=>setMode('find')}>Find a service</button></div>}<form className="ask-input" onSubmit={submit}><HardHat size={21}/><input aria-label={compact?'Your question for Mistri':'Ask about your home'} value={question} onChange={e=>setQuestion(e.target.value)} maxLength={3000} required placeholder={mode==='ask'?'Ask Mistri about your plot, renovation, budget or approvals…':'What service does your home need?'} /><button type="submit" aria-label={compact?'Ask Mistri your question':'Submit query'}><ArrowUp size={20}/></button></form><div className="prompt-chips">{['Plot in Nashik. Where do I start?','Renovating a 2BHK. What comes first?','Can I add a floor to my house?'].map(p=><button key={p} onClick={()=>{setMode('ask');setQuestion(p)}}>{p}</button>)}</div></div>
}
function Home(){return <main>
<section className="wrap hero-section"><div className="hero"><img className="hero-image" src={images.hero} alt="Warm modern Indian home with landscaped gardens and timber balconies" fetchPriority="high"/><div className="hero-fade"/><div className="hero-copy"><h1>Build New.<br/>Renovate Smarter.<br/><span>Every home stage,<br/>assured by <strong className="font-bold">MistriQ</strong>.</span></h1><p>New construction, floor extensions, or interior remodels—backed by verified professionals and clear pricing.</p><AskBox/></div><div className="hero-caption"><span className="tiny-dot"/> From your first idea to your front door.</div></div></section>
<BuildJourney/>
<BrowseByStage/>
<RenovationPaths/>
<MaterialsShowcase/>
<ConsumerBenefits/>
<section className="wrap section final-ask"><div className="ask-banner"><span className="mistri-avatar"><HardHat size={23}/></span><h2>Not sure where to start? Ask Mistri.</h2><p>A little guidance can make the next step a lot clearer.</p><AskBox compact/></div><div className="help-grid"><Link to="/services"><span>Know what you need?</span><strong>Browse services and prices <ArrowUpRight size={14}/></strong></Link><a href="mailto:help@mistriq.com"><span>Rather talk to a person?</span><strong>help@mistriq.com <ArrowUpRight size={14}/></strong></a><a href={`https://wa.me/?text=${encodeURIComponent('We’re planning our home. Take a look at MistriQ: '+MISTRIQ_SITE)}`} target="_blank" rel="noreferrer"><span>Deciding with family?</span><strong>Send this page on WhatsApp <ArrowUpRight size={14}/></strong></a></div></section>
<section className="pro-band"><div className="wrap"><div><h2>Grow your practice with homeowners<br/>who are ready to build or renovate.</h2><p>Bring your expertise. We’ll help you find the right projects.</p><div className="pro-perks"><span><Check size={14}/> Verified badge on your profile</span><span><Check size={14}/> Requests matched by PIN code</span><span><Check size={14}/> Scope agreed before work starts</span></div><Link className="button brand small" to="/join-as-professional">Apply as a professional <ArrowRight size={14}/></Link></div><div className="pro-drawing"><House size={145} strokeWidth={0.6}/><span>EXPERTISE THAT BUILDS TRUST.</span></div></div></section>
</main>}
