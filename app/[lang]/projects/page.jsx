'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Layers, DollarSign } from "lucide-react";

const PROJECTS = [
  { tag: "Commercial", title: "Horizon Business Tower", desc: "24-floor mixed-use commercial tower featuring Grade-A office space, retail podium, and underground parking for 400 vehicles.", location: "Lahore", year: "2024", area: "280,000 sq ft", value: "PKR 2.4 Billion", img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80", featured: true },
  { tag: "Residential", title: "Green Valley Residences", desc: "200-unit gated housing society with smart homes, parks, community center, and underground utilities.", location: "Islamabad", year: "2023", area: "45 Acres", value: "PKR 1.8 Billion", img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=80" },
  { tag: "Industrial", title: "Atlas Logistics Hub", desc: "State-of-the-art 120,000 sq ft distribution center with automated racking and temperature-control zones.", location: "Karachi", year: "2024", area: "120,000 sq ft", value: "PKR 850 Million", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80" },
  { tag: "Infrastructure", title: "River Crossing Bridge", desc: "Three-lane reinforced concrete bridge spanning 280 meters over the Ravi River, cutting commute time by 40 minutes.", location: "Lahore", year: "2023", area: "280 meters", value: "PKR 650 Million", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80", featured: true },
  { tag: "Commercial", title: "Pearl Continental Annex", desc: "120-room hotel annex with banquet hall, rooftop restaurant, spa, and business center.", location: "Rawalpindi", year: "2022", area: "95,000 sq ft", value: "PKR 1.1 Billion", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80" },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1800&q=80" alt="Skyline" fill className="object-cover opacity-50" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/20" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span> Our Portfolio <span className="w-8 h-[2px] bg-blue-600"></span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading text-white mb-6">Our Projects</h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">Explore 350+ completed projects spanning every sector and scale across Pakistan.</p>
          </motion.div>
        </div>
      </section>

      <div className="bg-blue-600 text-white py-12 border-y border-blue-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
             {[ { val: "350+", lbl: "Projects Completed" }, { val: "18+", lbl: "Years in Business" }, { val: "15+", lbl: "Cities Covered" }, { val: "PKR 25B+", lbl: "Total Value" } ].map((s, i) => (
               <div key={i} className="text-center px-4">
                 <div className="text-3xl md:text-5xl font-black font-heading mb-2">{s.val}</div>
                 <div className="text-sm font-semibold uppercase tracking-wider text-white/80">{s.lbl}</div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((p, i) => (
              <motion.div 
                key={p.title} 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} 
                className={`group glass rounded-3xl overflow-hidden hover:border-blue-600/50 transition-all ${p.featured ? 'lg:col-span-2' : ''}`}
              >
                <div className={`relative ${p.featured ? 'h-96' : 'h-64'} overflow-hidden`}>
                  <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                     <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase rounded mb-3">{p.tag}</span>
                     <h3 className="text-2xl font-black font-heading leading-tight">{p.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-6 line-clamp-2">{p.desc}</p>
                  <div className="grid grid-cols-2 gap-y-4 text-sm font-medium text-muted-foreground">
                     <div className="flex items-center gap-2"><MapPin size={16} className="text-blue-600"/> {p.location}</div>
                     <div className="flex items-center gap-2"><Calendar size={16} className="text-blue-600"/> {p.year}</div>
                     <div className="flex items-center gap-2"><Layers size={16} className="text-blue-600"/> {p.area}</div>
                     <div className="flex items-center gap-2 text-foreground font-bold"><DollarSign size={16} className="text-blue-600"/> {p.value}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 rounded-none overflow-hidden border-y border-border">
         <Image src="/cta_banner_modern.png" alt="CTA" fill className="object-cover opacity-50 z-0" />
         <div className="container relative z-10 mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-6">Ready to break ground?</h2>
            <Link href="/contact" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider py-4 px-10 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1">
              Start Your Project
            </Link>
         </div>
      </section>
    </>
  );
}
