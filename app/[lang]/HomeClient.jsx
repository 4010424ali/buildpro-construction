'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Factory, Home, Building2,
  HardHat, Warehouse, ShieldCheck, Clock, CircleDollarSign, Hammer,
  Star, ChevronRight,
} from "lucide-react";

/* ── Animation variants ── */
const fadeUp   = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const stagger  = { visible: { transition: { staggerChildren: 0.1 } } };
const staggerSlow = { visible: { transition: { staggerChildren: 0.15 } } };

/* ── CountUp hook ── */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !triggered.current) {
        triggered.current = true;
        const startTime = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
          else setCount(target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { count, ref };
}

function CountNum({ value, suffix = '' }) {
  const num = parseInt(value.replace(/\D/g, ''), 10);
  const { count, ref } = useCountUp(num, 1800);
  const prefix = value.match(/^[^\d]*/)?.[0] || '';
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ── Marquee strip ── */
const BADGES = [
  "ISO 9001 Certified", "PEC Registered", "PCATP Member",
  "350+ Projects", "18 Years", "Nordic Standards",
  "5-Year Warranty", "97% On-Time", "500+ Team",
];

function MarqueeStrip() {
  const doubled = [...BADGES, ...BADGES];
  return (
    <div className="overflow-hidden border-y border-border/50 bg-secondary/30 py-4 select-none marquee-pause">
      <div className="marquee-track gap-12">
        {doubled.map((b, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground whitespace-nowrap px-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Service card ── */
function ServiceCard({ icon: Icon, title, desc, index }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group relative flex gap-6 items-start py-8 border-b border-border last:border-b-0 hover:bg-secondary/40 px-4 -mx-4 rounded-xl transition-colors duration-300 cursor-default"
    >
      <span
        className="editorial-num group-hover:opacity-60 flex-shrink-0 leading-none"
        style={{ color: '#F4520A' }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="flex-1 pt-2">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent transition-all duration-300">
            <Icon size={20} />
          </div>
          <h3 className="text-xl font-bold group-hover:text-orange-500 transition-colors">{title}</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      <ArrowUpRight
        size={18}
        className="flex-shrink-0 mt-3 text-muted-foreground/30 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
      />
    </motion.div>
  );
}

/* ── Bento stat card ── */
function StatCard({ value, suffix, label, accent = false }) {
  return (
    <div className={`relative rounded-3xl p-8 flex flex-col justify-between overflow-hidden ${
      accent
        ? 'bg-orange-500 text-white'
        : 'bg-card border border-border hover:border-orange-500/30 transition-colors'
    }`}>
      {accent && (
        <div className="absolute inset-0 opacity-20 noise pointer-events-none" />
      )}
      <div className={`text-5xl md:text-6xl font-black tracking-tighter leading-none mb-3 ${accent ? 'text-white' : 'text-gradient-orange'}`}>
        <CountNum value={value} suffix={suffix} />
      </div>
      <p className={`text-sm font-bold uppercase tracking-widest ${accent ? 'text-white/75' : 'text-muted-foreground'}`}>
        {label}
      </p>
    </div>
  );
}

/* ── Main component ── */
export default function HomeClient({ dict = { home: {} }, lang = 'sv' }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const SERVICES = [
    { ...dict.home?.services?.[0], icon: Building2 },
    { ...dict.home?.services?.[1], icon: Home },
    { ...dict.home?.services?.[2], icon: Hammer },
    { ...dict.home?.services?.[3], icon: Factory },
    { ...dict.home?.services?.[4], icon: Warehouse },
    { ...dict.home?.services?.[5], icon: HardHat },
  ];

  const WHY_FEATURES = [
    { ...dict.home?.features?.[0], icon: ShieldCheck },
    { ...dict.home?.features?.[1], icon: Clock },
    { ...dict.home?.features?.[2], icon: CircleDollarSign },
    { ...dict.home?.features?.[3], icon: CheckCircle2 },
  ];

  const TESTIMONIALS = [
    { quote: "BuildPro delivered our headquarters flawlessly — on time, within budget, and beyond spec. Their attention to detail is unmatched.", name: "Tariq Ahmed", role: "CEO, Nexus Corp", rating: 5 },
    { quote: "We hired them for a 200-unit housing society. Quality workmanship, finished two weeks early. We'll never use another contractor.", name: "Sara Khan", role: "Director, Skyline Developers", rating: 5 },
    { quote: "Professional, reliable, and skilled. Our factory expansion was executed exactly as planned. BuildPro is our go-to partner.", name: "Omar Farooq", role: "Operations Manager, Atlas Industries", rating: 5 },
  ];

  const PROCESS = [
    { step: "01", title: "Discovery", desc: "We listen, assess site, review requirements, and align on project objectives." },
    { step: "02", title: "Design & Plan", desc: "Detailed blueprints, phased schedule, and a transparent fixed-price quote." },
    { step: "03", title: "Build", desc: "Expert teams execute with daily updates, quality gates at every milestone." },
    { step: "04", title: "Handover", desc: "Full snagging, documentation handover, and 5-year structural warranty." },
  ];

  return (
    <>
      {/* ═══════════════════════════════ HERO ══════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden bg-zinc-950">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <Image
            src="/hero-modern.png"
            alt="Modern construction site"
            fill
            className="object-cover opacity-50"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        </motion.div>

        {/* Grid overlay */}
        <div className="absolute inset-0 z-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <motion.div
          className="container relative z-10 mx-auto px-4 md:px-6 pt-24 pb-40 md:pt-36"
          style={{ opacity: heroOpacity }}
        >
          <motion.div initial="hidden" animate="visible" variants={staggerSlow} className="max-w-5xl">
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 font-semibold text-xs uppercase tracking-widest mb-8 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                </span>
                {dict.home?.badge || "Scandinavia's #1 Trusted Construction Partner"}
              </span>
            </motion.div>

            {/* Display headline */}
            <motion.h1
              variants={fadeUp}
              className="text-[clamp(3.5rem,9vw,8rem)] font-black text-white leading-[1.02] tracking-[-0.03em] mb-8"
            >
              <span className="block">{dict.home?.title1 || "We Build"}{" "}
                <span className="text-gradient-orange">{dict.home?.titleStronger || "Stronger."}</span>
              </span>
              <span className="block">{dict.home?.title2 || "We Build"}{" "}
                <span className="text-gradient-white italic">{dict.home?.titleSmarter || "Smarter."}</span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10 font-medium"
            >
              {dict.home?.heroDesc}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link
                href={`/${lang}/contact`}
                className="group inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_4px_24px_rgba(244,82,10,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(244,82,10,0.5)]"
              >
                {dict.home?.getQuote || "Get a Free Quote"}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={`/${lang}/projects`}
                className="inline-flex items-center justify-center gap-2 glass-dark text-white hover:bg-white/10 font-bold py-4 px-8 rounded-2xl transition-all duration-300"
              >
                {dict.home?.viewPortfolio || "View Our Portfolio"}
              </Link>
            </motion.div>

            {/* Trust flags */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-x-6 gap-y-3">
              {(dict.home?.features || []).map((item) => (
                <span key={item.title} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <CheckCircle2 size={14} className="text-orange-500 flex-shrink-0" />
                  {item.title}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Floating stats card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: [0.22,1,0.36,1] }}
          className="hidden xl:grid absolute right-[8%] top-1/2 -translate-y-1/2 z-20 grid-cols-2 gap-px rounded-3xl overflow-hidden glass-dark shadow-2xl w-72"
        >
          {[
            { num: "350+", lbl: "Projects" },
            { num: "18+",  lbl: "Yrs Exp" },
            { num: "98%",  lbl: "Satisfied" },
            { num: "500+", lbl: "Workers" },
          ].map((s) => (
            <div key={s.lbl} className="bg-zinc-900/80 p-6 text-center hover:bg-orange-500/10 transition-colors">
              <div className="text-3xl font-black text-white mb-0.5">{s.num}</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{s.lbl}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 rounded-full bg-orange-500" />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════ MARQUEE ═══════════════════════════ */}
      <MarqueeStrip />

      {/* ═══════════════════════════ SERVICES ════════════════════════════ */}
      <section className="py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
            {/* Sticky label column */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={staggerSlow}
              >
                <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
                  <div className="divider-orange" />
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                    {dict.home?.whatWeDo || "What We Do"}
                  </span>
                </motion.div>
                <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight mb-6">
                  {dict.home?.compConstruction || "Comprehensive Construction"}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-10">
                  {dict.home?.compDesc}
                </motion.p>
                <motion.div variants={fadeUp}>
                  <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:gap-3 transition-all">
                    Explore all services <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Services list */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
            >
              {SERVICES.map((s, i) => (
                <ServiceCard key={s.title} {...s} index={i} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ STATS BENTO ═══════════════════════════ */}
      <section className="py-20 bg-zinc-950 dark:bg-zinc-950">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <motion.div variants={fadeUp}><StatCard value="350" suffix="+" label="Projects Completed" accent /></motion.div>
            <motion.div variants={fadeUp}><StatCard value="18" suffix="+" label="Years of Excellence" /></motion.div>
            <motion.div variants={fadeUp}><StatCard value="98" suffix="%" label="Client Satisfaction" /></motion.div>
            <motion.div variants={fadeUp}><StatCard value="500" suffix="+" label="Skilled Workers" /></motion.div>
          </motion.div>

          {/* Bottom banner inside bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-4 rounded-3xl border border-border/30 bg-card/40 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <p className="text-2xl font-black text-white tracking-tight">PKR 25B+ Total Project Value Delivered</p>
              <p className="text-zinc-500 text-sm mt-1 font-medium">Across 15+ cities in Scandinavia and internationally</p>
            </div>
            <Link
              href={`/${lang}/projects`}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300"
            >
              View Portfolio <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════ WHY CHOOSE US ═══════════════════════════ */}
      <section className="py-28 md:py-36 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
              className="relative"
            >
              <div className="relative h-[480px] md:h-[600px] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.2)] border border-border">
                <Image src="/why_choose_us_modern.png" alt="Expert engineering team" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Floating badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 glass-dark rounded-2xl px-6 py-4 shadow-2xl border border-white/10"
              >
                <div className="text-4xl font-black text-orange-500 leading-none">18+</div>
                <div className="text-xs font-bold text-white/60 uppercase tracking-widest mt-1">Years of Excellence</div>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-6 -right-5 bg-orange-500 rounded-2xl px-4 py-2.5 shadow-[0_8px_24px_rgba(244,82,10,0.5)]"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-white" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">ISO 9001</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerSlow}>
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
                <div className="divider-orange" />
                <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
                  {dict.home?.whyChooseUs || "Why Choose Us"}
                </span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] mb-5">
                {dict.home?.trustTitle || "Construction You Can Trust"}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-10">
                {dict.home?.trustDesc}
              </motion.p>

              <div className="space-y-3 mb-10">
                {WHY_FEATURES.map((f, i) => (
                  <motion.div
                    key={f.title}
                    variants={fadeUp}
                    className="group flex gap-4 p-4 rounded-2xl border border-transparent hover:border-border hover:bg-secondary/50 transition-all duration-300"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                      <f.icon size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold text-base mb-1">{f.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeUp}>
                <Link
                  href={`/${lang}/about`}
                  className="group inline-flex items-center gap-2 font-bold text-sm border border-border hover:border-orange-500/50 hover:text-orange-500 py-3 px-6 rounded-xl transition-all duration-300"
                >
                  {dict.home?.learnMore || "Learn More About Us"}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ PROCESS ═══════════════════════════ */}
      <section className="py-24 bg-secondary/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <div className="divider-orange" />
              <span className="text-xs font-bold uppercase tracking-widest text-orange-500">How We Work</span>
              <div className="divider-orange" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black tracking-tight">
              Our Process
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22,1,0.36,1] }}
                className="relative group"
              >
                {/* Connector line */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%-0px)] w-full h-px bg-border z-0" />
                )}

                <div className="relative z-10 bg-card border border-border rounded-2xl p-7 hover:border-orange-500/30 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-all duration-300 h-full">
                  <div className="text-5xl font-black tracking-tighter text-orange-500/20 group-hover:text-orange-500/40 transition-colors leading-none mb-4">
                    {p.step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
                    <ChevronRight size={18} className="text-orange-500" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ TESTIMONIALS ════════════════════════ */}
      <section className="py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <div className="divider-orange" />
              <span className="text-xs font-bold uppercase tracking-widest text-orange-500">Client Reviews</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black tracking-tight mb-16">
              Trusted by Industry Leaders
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative bg-card border border-border rounded-3xl p-8 hover:border-orange-500/30 hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-all duration-400"
              >
                {/* Huge quote glyph */}
                <div className="absolute top-4 right-6 text-7xl font-black text-orange-500/10 group-hover:text-orange-500/20 transition-colors leading-none font-serif select-none">
                  "
                </div>

                <div className="flex gap-0.5 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-base leading-relaxed mb-8 relative z-10">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3 pt-6 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-muted-foreground text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════ CTA BANNER ════════════════════════ */}
      <section className="relative overflow-hidden">
        <Image
          src="/cta_banner_modern.png"
          alt=""
          fill
          className="object-cover z-0"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-zinc-950/88 z-10" />

        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-orange-500/10 blur-[100px] z-10 pointer-events-none" />

        <div className="relative z-20 container mx-auto px-4 md:px-6 py-32 md:py-40 text-center">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerSlow}
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-6">
              <div className="divider-orange" />
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">Start Today</span>
              <div className="divider-orange" />
            </motion.div>

            <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6 max-w-4xl mx-auto">
              {dict.home?.readyStart || "Ready to Start Your Project?"}
            </motion.h2>

            <motion.p variants={fadeUp} className="text-xl text-zinc-400 max-w-xl mx-auto mb-12 leading-relaxed">
              {dict.home?.talkExpert || "Talk to our expert team and get a detailed, no-obligation quote."}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${lang}/contact`}
                className="group inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-wider py-5 px-10 rounded-2xl transition-all duration-300 shadow-[0_4px_30px_rgba(244,82,10,0.4)] hover:shadow-[0_8px_50px_rgba(244,82,10,0.6)] hover:-translate-y-1"
              >
                {dict.home?.getQuote || "Get Free Quote"}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={`/${lang}/projects`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-5 px-10 rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                See Our Portfolio
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
