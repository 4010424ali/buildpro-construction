'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Factory, Home, Building2, HardHat, Warehouse, Construction, ShieldCheck, Clock, CircleDollarSign, Hammer } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function HomeClient({ dict = { home: {} }, lang = 'sv' }) {
  const SERVICES = [
    { ...dict.home?.services?.[0], icon: Building2 },
    { ...dict.home?.services?.[1], icon: Home },
    { ...dict.home?.services?.[2], icon: Hammer },
    { ...dict.home?.services?.[3], icon: Factory },
    { ...dict.home?.services?.[4], icon: Construction },
    { ...dict.home?.services?.[5], icon: HardHat },
  ];

  const WHY_FEATURES = [
    { ...dict.home?.features?.[0], icon: ShieldCheck },
    { ...dict.home?.features?.[1], icon: Clock },
    { ...dict.home?.features?.[2], icon: CircleDollarSign },
    { ...dict.home?.features?.[3], icon: CheckCircle2 },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-slate-950">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/hero-modern.png"
            alt="Ultra modern modern building under construction"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/60" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-20 pb-24 md:pt-32">
          <motion.div 
            initial="hidden" animate="visible" variants={stagger}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-600/30 bg-blue-600/10 text-blue-500 font-semibold text-xs uppercase tracking-widest mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(37,99,235,0.15)]">
               {dict.home?.badge}
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-black font-heading text-white leading-[1.05] tracking-tighter mb-6">
               {dict.home?.title1} <span className="text-blue-600">{dict.home?.titleStronger}</span><br />
               {dict.home?.title2} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-sky-300">{dict.home?.titleSmarter}</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-300 max-w-2xl font-medium leading-relaxed mb-10">
              {dict.home?.heroDesc}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link href={`/${lang}/contact`} className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-[0_4px_20px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(37,99,235,0.5)]">
                {dict.home?.getQuote} <ArrowRight size={20} />
              </Link>
              <Link href={`/${lang}/projects`} className="inline-flex items-center justify-center gap-2 glass-dark text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all">
                {dict.home?.viewPortfolio}
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 md:gap-8 gap-y-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {(dict.home?.features || []).map((item) => (
                <div key={item.title} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  {item.title}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Strip Overlapping */}
        <div className="absolute bottom-0 left-0 w-full z-20 translate-y-1/2 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border/50 rounded-2xl overflow-hidden glass shadow-2xl">
              {[
                { num: "350+", lbl: dict.home?.stats?.projects || "Projects" },
                { num: "18+",  lbl: dict.home?.stats?.yearsExp || "Years Exp" },
                { num: "98%",  lbl: dict.home?.stats?.clientSat || "Client Sat" },
                { num: "500+", lbl: dict.home?.stats?.workers || "Workers" },
              ].map((s) => (
                <div key={s.lbl} className="bg-background/80 p-6 text-center hover:bg-blue-600/5 transition-colors">
                  <div className="text-3xl md:text-5xl font-black font-heading text-foreground mb-1">{s.num}</div>
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-secondary/30 mt-16 md:mt-24">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto text-center mb-16">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
               <span className="w-8 h-[2px] bg-blue-600"></span> {dict.home?.whatWeDo || 'What We Do'}
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-black font-heading mb-6 text-foreground">{dict.home?.compConstruction || 'Comprehensive Construction'}</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground">{dict.home?.compDesc}</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((s, i) => (
              <motion.div 
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-blue-600/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all"
              >
                <div className="p-8 relative z-10 h-full flex flex-col">
                  <div className="w-14 h-14 bg-blue-600/10 text-blue-600 flex items-center justify-center rounded-xl mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <s.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground font-medium flex-1">{s.desc}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (Split Section) */}
      <section className="py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-[500px] md:h-[650px] rounded-3xl overflow-hidden shadow-2xl border border-border"
            >
              <Image src="/why_choose_us_modern.png" alt="Engineering Team" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-dark backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="text-5xl font-black text-blue-600">18+</div>
                  <div className="text-sm font-bold text-white uppercase tracking-wider leading-tight">Years of<br/>Excellence</div>
                </div>
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            >
               <motion.div variants={fadeUp} className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
                 <span className="w-8 h-[2px] bg-blue-600"></span> {dict.home?.whyChooseUs || 'Why Choose Us'}
               </motion.div>
               <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-black font-heading mb-6">{dict.home?.trustTitle}</motion.h2>
               <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-10">
                 {dict.home?.trustDesc}
               </motion.p>

               <div className="space-y-6">
                 {WHY_FEATURES.map((f, i) => (
                   <motion.div key={f.title} variants={fadeUp} className="flex gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-colors border border-transparent hover:border-border">
                     <div className="shrink-0 mt-1 w-12 h-12 bg-background border border-border flex items-center justify-center rounded-xl text-blue-600 shadow-sm">
                       <f.icon size={24} />
                     </div>
                     <div>
                       <h4 className="text-lg font-bold mb-1">{f.title}</h4>
                       <p className="text-muted-foreground text-sm font-medium">{f.desc}</p>
                     </div>
                   </motion.div>
                 ))}
               </div>

               <motion.div variants={fadeUp} className="mt-10">
                 <Link href={`/${lang}/about`} className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground font-bold py-3 px-6 rounded-lg transition-colors border border-border">
                   {dict.home?.learnMore || 'Learn More About Us'} <ArrowRight size={18} />
                 </Link>
               </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-32 rounded-none overflow-hidden border-y border-border">
         <Image src="/cta_banner_modern.png" alt="Abstract architectural background" fill className="object-cover opacity-80 z-0" />
         <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-[2px] z-10" />
         
         <div className="container relative z-20 mx-auto px-4 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black font-heading text-white mb-6"
            >
              {dict.home?.readyStart}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-xl text-zinc-300 max-w-2xl mx-auto mb-10"
            >
              {dict.home?.talkExpert}
            </motion.p>
            <motion.div
               initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            >
              <Link href={`/${lang}/contact`} className="inline-flex items-center justify-center bg-white text-black hover:bg-blue-600 hover:text-white font-black uppercase tracking-wider py-4 px-10 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:scale-105">
                {dict.home?.getQuote || 'Get Free Quote'}
              </Link>
            </motion.div>
         </div>
      </section>
    </>
  );
}
