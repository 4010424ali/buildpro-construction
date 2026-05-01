'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Target, ShieldCheck, Lightbulb, Recycle, ShieldAlert, Award } from "lucide-react";

const VALUES = [
  { icon: Target, title: "Precision",      desc: "Every measurement, every joint — executed to exact specifications." },
  { icon: ShieldCheck, title: "Integrity",      desc: "Transparent communication and honest dealings at every milestone." },
  { icon: Lightbulb, title: "Innovation",     desc: "We embrace modern construction technology for better outcomes." },
  { icon: Recycle, title: "Sustainability", desc: "Green building practices and eco-friendly materials wherever possible." },
  { icon: ShieldAlert, title: "Safety First",  desc: "Zero-compromise safety culture protecting every worker on site." },
  { icon: Award, title: "Excellence",     desc: "We never settle — every project is an opportunity to raise the bar." },
];

const MILESTONES = [
  { year: "2006", event: "BuildPro founded with 5 employees in Lahore" },
  { year: "2010", event: "Crossed PKR 1 Billion in completed project value" },
  { year: "2014", event: "Expanded to Islamabad and Karachi operations" },
  { year: "2017", event: "Received ISO 9001 quality management certification" },
  { year: "2020", event: "Launched dedicated industrial construction division" },
  { year: "2024", event: "350+ projects completed — 500-person strong workforce" },
];

const TEAM = [
  { name: "Khalid Mehmood", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
  { name: "Aisha Raza", role: "Chief Operating Officer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Bilal Hassan", role: "Head of Engineering", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
  { name: "Sara Noor", role: "Lead Architect", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function AboutPage() {
  return (
    <>
      <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-modern.png" alt="Construction background" fill className="object-cover opacity-50" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/20" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span> Our Story <span className="w-8 h-[2px] bg-blue-600"></span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading text-white mb-6">About BuildPro</h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">18 years of building landmarks, communities, and trust across Pakistan.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[500px] rounded-3xl overflow-hidden glass border-border">
              <Image src="/why_choose_us_modern.png" alt="BuildPro night" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-dark backdrop-blur-md">
                 <div className="flex items-center gap-4 text-white">
                    <div className="text-4xl font-black text-blue-600">2006</div>
                    <div className="text-sm font-bold uppercase">Year Founded<br/>Lahore, Pakistan</div>
                 </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">Who We Are</div>
              <h2 className="text-3xl md:text-5xl font-black font-heading mb-6">Built on Hard Work & Integrity</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in 2006 by Khalid Mehmood, BuildPro started as a small contracting firm with a big dream: to set a new standard for construction quality in Pakistan. 18 years later, we've grown into a 500-person organization completing landmark projects across the country.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From high-rise towers in Lahore to housing societies in Islamabad and industrial facilities in Karachi, our work spans every sector.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { val: "350+", lbl: "Projects" }, { val: "18+", lbl: "Years Exp" },
                  { val: "500+", lbl: "Team Members" }, { val: "98%", lbl: "Satisfaction" }
                ].map(s => (
                  <div key={s.lbl} className="glass p-4 rounded-xl text-center border">
                    <div className="text-3xl font-black text-blue-600">{s.val}</div>
                    <div className="text-xs font-bold text-muted-foreground mt-1 uppercase">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black font-heading mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-8 rounded-2xl text-left hover:border-blue-600/50 transition-colors">
                <div className="w-12 h-12 bg-blue-600/10 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                   <v.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black font-heading">Key Milestones</h2>
           </div>
           <div className="max-w-3xl mx-auto border-l-2 border-blue-600/30 pl-8 space-y-12">
              {MILESTONES.map((m, i) => (
                 <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                    <div className="absolute w-4 h-4 rounded-full bg-blue-600 -left-[41px] top-1 shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
                    <h3 className="text-2xl font-black text-blue-600 mb-2">{m.year}</h3>
                    <p className="text-lg text-foreground font-medium">{m.event}</p>
                 </motion.div>
              ))}
           </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black font-heading mb-4">Leadership Team</h2>
          <p className="text-muted-foreground mb-16">Experienced professionals who bring passion and expertise to every project.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {TEAM.map((m, i) => (
               <motion.div key={m.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group rounded-2xl overflow-hidden glass hover:border-blue-600/50 transition-all">
                  <div className="relative h-64 overflow-hidden">
                     <Image src={m.img} alt={m.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 25vw" />
                  </div>
                  <div className="p-6">
                     <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">{m.name}</h3>
                     <p className="text-sm font-semibold text-muted-foreground uppercase">{m.role}</p>
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>
      
      <section className="relative py-32 rounded-none overflow-hidden border-y border-border">
         <Image src="/cta_banner_modern.png" alt="CTA" fill className="object-cover opacity-50 z-0" />
         <div className="container relative z-10 mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-6">Let's Build Something Great Together</h2>
            <Link href="/contact" className="inline-flex items-center justify-center bg-white text-black hover:bg-blue-600 hover:text-white font-black uppercase tracking-wider py-4 px-10 rounded-xl transition-all">
              Contact Us
            </Link>
         </div>
      </section>
    </>
  );
}
