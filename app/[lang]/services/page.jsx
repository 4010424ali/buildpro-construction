'use client';

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  {
    id: "commercial", title: "Commercial Construction", icon: "🏢",
    desc: "End-to-end delivery of high-rise towers, retail malls, and comprehensive office spaces. We handle structural complexities and mixed-use integrations with precision.",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
    features: ["Grade-A Standard Execution", "Underground Parking Integration", "Smart Building Systems"]
  },
  {
    id: "residential", title: "Residential Projects", icon: "🏠",
    desc: "From bespoke luxury villas to sprawling gated communities, we create habitats that elevate the standard of modern living.",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    features: ["Custom Homes & Villas", "High-Rise Apartments", "Community Infrastructure"]
  },
  {
    id: "industrial", title: "Industrial Facilities", icon: "🏭",
    desc: "Robust, scalable, and optimized facilities tailored for manufacturing, logistics, and heavy industrial operations.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    features: ["Warehousing & Distribution", "Automated Racking Integration", "Specialized Concrete Flooring"]
  },
  {
    id: "infrastructure", title: "Infrastructure", icon: "🛣️",
    desc: "Vital civil engineering projects including road networks, bridges, and public utility structures built to endure generations.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    features: ["Highway & Road Construction", "Bridge Engineering", "Water & Waste Systems"]
  },
  {
    id: "renovation", title: "Renovation & Upgrades", icon: "🔨",
    desc: "Comprehensive remodeling services to modernize existing structures, improve structural integrity, and upgrade aesthetics.",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    features: ["Structural Retrofitting", "Facade Upgrades", "Interior Remodeling"]
  },
  {
    id: "management", title: "Project Management", icon: "🏗️",
    desc: "Acting as your principal contractor to manage all phases: planning, procurement, safety, execution, and handover.",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    features: ["Cost Estimation", "Risk Management", "Quality Assurance & QC"]
  },
];

const PROCESS = [
  { step: "01", title: "Consultation & Planning", desc: "We begin with a detailed understanding of your requirements, timelines, and budget constraints." },
  { step: "02", title: "Design & Engineering", desc: "Collaborating with top architects to transform concepts into actionable blueprints." },
  { step: "03", title: "Procurement", desc: "Sourcing high-quality, sustainable materials through our trusted national supplier network." },
  { step: "04", title: "Execution & Build", desc: "Our skilled workforce and site managers ensure on-the-ground precision and safety." },
  { step: "05", title: "Quality Check & Handover", desc: "Rigorous inspections precede the final delivery, ensuring zero defects and full compliance." },
];

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image src="/why_choose_us_modern.png" alt="Services" fill className="object-cover opacity-60" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/20" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span> Specialties <span className="w-8 h-[2px] bg-blue-600"></span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading text-white mb-6">Our Services</h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">From concept to handover. Discover the full spectrum of our engineering and construction capabilities.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-6xl mx-auto px-4">
        <div className="space-y-16 lg:space-y-32">
          {SERVICES.map((s, i) => (
            <motion.div 
              key={s.id} 
              id={s.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden glass shadow-2xl group">
                  <Image src={s.img} alt={s.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                  <div className="absolute top-6 left-6 w-14 h-14 bg-background/90 backdrop-blur border text-3xl flex items-center justify-center rounded-xl shadow-lg z-10">
                    {s.icon}
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-black font-heading mb-6">{s.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">{s.desc}</p>
                <ul className="space-y-4 mb-10">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-foreground font-medium">
                      <CheckCircle2 className="text-blue-600 shrink-0" size={20} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/projects" className="inline-flex items-center gap-2 group text-blue-600 font-bold hover:text-blue-700 transition-colors uppercase tracking-widest text-sm">
                  View Related Projects <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black font-heading mb-4">Our Methodology</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A proven, transparent 5-step process guaranteeing project success.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {PROCESS.map(p => (
              <div key={p.step} className="bg-background border p-6 rounded-2xl relative hover:border-blue-600/50 transition-colors">
                <div className="text-6xl font-black text-secondary-foreground/10 absolute top-4 right-4 leading-none">{p.step}</div>
                <h3 className="text-xl font-bold font-heading mb-4 relative z-10 mt-8">{p.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-black font-heading text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do you ensure quality control?", a: "We maintain an independent QC team that conducts detailed inspections at every major project milestone, ensuring all structural elements meet international safety codes." },
              { q: "Can you provide a detailed layout of costs?", a: "Transparency is our core value. All our initial quotes include a comprehensive Bill of Quantities (BoQ) so you know exactly where your funds are allocated." },
              { q: "Do you handle government approvals?", a: "Yes, our dedicated liaison team assists in obtaining all necessary regulatory approvals, NOCs, and building permits before construction starts." },
              { q: "What does your 5-year warranty cover?", a: "Our comprehensive 5-year structural warranty covers major defects in the foundational, structural, and foundational elements of the building." },
            ].map((faq, i) => (
              <div key={i} className="border bg-card rounded-2xl overflow-hidden hover:border-blue-600/30 transition-colors">
                <button 
                  className="w-full text-left p-6 font-bold flex justify-between items-center text-foreground"
                  onClick={() => toggleFaq(i)}
                >
                  {faq.q}
                  <ChevronDown className={`transform transition-transform ${activeFaq === i ? 'rotate-180 text-blue-600' : 'text-muted-foreground'}`} size={20} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-muted-foreground border-t border-border mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 rounded-none overflow-hidden bg-slate-950 border-t border-border">
         <Image src="/cta_banner_modern.png" alt="CTA" fill className="object-cover opacity-50 z-0" />
         <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
         <div className="container relative z-10 mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-6">Need expert execution?</h2>
            <Link href="/contact" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider py-4 px-10 rounded-xl transition-all hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
              Consult With Our Experts
            </Link>
         </div>
      </section>
    </>
  );
}
