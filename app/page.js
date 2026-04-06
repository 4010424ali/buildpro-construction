import Image from "next/image";
import Link from "next/link";

/* ── Unsplash image URLs ── */
const HERO_IMG       = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85";
const WHY_IMG        = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80";
const CTA_BG         = "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1800&q=80";

const SERVICES = [
  {
    icon: "🏢",
    title: "Commercial Construction",
    desc: "Office towers, retail centers, and mixed-use developments built to Grade-A standards.",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=700&q=75",
  },
  {
    icon: "🏠",
    title: "Residential Projects",
    desc: "Custom homes, housing societies, and luxury apartments delivered with precision.",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=75",
  },
  {
    icon: "🔨",
    title: "Renovation & Remodeling",
    desc: "Breathe new life into existing spaces with structural and interior upgrades.",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=75",
  },
  {
    icon: "🏭",
    title: "Industrial Facilities",
    desc: "Warehouses, factories, and logistics hubs engineered for peak performance.",
    img: "https://images.unsplash.com/photo-1565636316253-d08c4f3fba42?auto=format&fit=crop&w=700&q=75",
  },
  {
    icon: "🛣️",
    title: "Infrastructure",
    desc: "Roads, bridges, and civil works backed by rigorous engineering and QC.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=75",
  },
  {
    icon: "🏗️",
    title: "Project Management",
    desc: "Full-scope oversight — schedule, cost, quality, and stakeholder reporting.",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=75",
  },
];

const PROJECTS = [
  {
    tag: "Commercial",
    title: "Horizon Business Tower",
    desc: "24-floor Grade-A office tower in central Lahore — completed on schedule, 4% under budget.",
    location: "Lahore",
    year: "2024",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    tag: "Residential",
    title: "Green Valley Residences",
    desc: "200-unit smart-home gated community with parks and underground utilities.",
    location: "Islamabad",
    year: "2023",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=75",
  },
  {
    tag: "Industrial",
    title: "Atlas Logistics Hub",
    desc: "120,000 sq ft distribution center with automated racking and climate control.",
    location: "Karachi",
    year: "2024",
    img: "https://images.unsplash.com/photo-1565636316253-d08c4f3fba42?auto=format&fit=crop&w=700&q=75",
  },
];

const TESTIMONIALS = [
  {
    stars: "★★★★★",
    quote: "BuildPro delivered our corporate headquarters flawlessly. Their transparency and attention to detail made the entire process stress-free.",
    name: "Tariq Ahmed",
    role: "CEO, Nexus Corp",
  },
  {
    stars: "★★★★★",
    quote: "We hired BuildPro for our 200-unit housing society and they exceeded every expectation. Quality workmanship and they finished two weeks early!",
    name: "Sara Khan",
    role: "Director, Skyline Developers",
  },
  {
    stars: "★★★★★",
    quote: "Professional, reliable, and skilled. Our factory expansion was completed exactly as planned. BuildPro is now our go-to contractor.",
    name: "Omar Farooq",
    role: "Operations Manager, Atlas Industries",
  },
];

const WHY_FEATURES = [
  { icon: "✅", title: "Licensed & Certified", desc: "PEC registered, PCATP member, ISO 9001 quality management certified." },
  { icon: "⏱️", title: "On-Time Delivery", desc: "97% of our projects delivered on or before the agreed deadline." },
  { icon: "💰", title: "Transparent Pricing", desc: "Detailed estimates upfront — no hidden costs, no surprises at handover." },
  { icon: "🛡️", title: "5-Year Structural Warranty", desc: "Every structure we build carries a comprehensive 5-year warranty." },
];

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <Image
          src={HERO_IMG}
          alt="Construction site with tower cranes"
          fill
          className="hero-img"
          priority
          quality={85}
        />
        <div className="hero-overlay" />
        <div className="hero-overlay-bottom" />

        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              🏆 Pakistan's #1 Trusted Construction Partner
            </div>

            <h1 className="heading-xl">
              <span className="line">We Build</span>
              <span className="line accent">Stronger.</span>
              <span className="line">We Build</span>
              <span className="line accent">Smarter.</span>
            </h1>

            <p className="hero-sub">
              From groundbreaking to ribbon-cutting, BuildPro delivers
              commercial, residential, and industrial projects on time,
              on budget, and built to last a lifetime.
            </p>

            <div className="hero-btns">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get a Free Quote →
              </Link>
              <Link href="/projects" className="btn btn-outline btn-lg">
                View Our Work
              </Link>
            </div>

            <div className="hero-trust">
              <span className="hero-trust-item">ISO 9001 Certified</span>
              <span className="hero-trust-item">PEC Registered</span>
              <span className="hero-trust-item">5-Year Warranty</span>
              <span className="hero-trust-item">Free Consultation</span>
            </div>
          </div>
        </div>

        {/* Floating stats */}
        <div className="hero-stats-bar">
          <div className="container">
            <div className="hero-stats-inner">
              {[
                { num: "350+", lbl: "Projects Completed" },
                { num: "18+",  lbl: "Years of Experience" },
                { num: "98%",  lbl: "Client Satisfaction" },
                { num: "500+", lbl: "Skilled Workers" },
              ].map((s) => (
                <div key={s.lbl} className="hero-stat">
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-head">
            <div className="label">What We Do</div>
            <h2 className="heading-lg">Comprehensive Construction Services</h2>
            <p className="subtext" style={{ marginTop: '0.8rem' }}>
              From planning to handover, we cover every phase of construction
              with expert teams and proven processes.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card">
                <div className="service-img-wrap">
                  <Image src={s.img} alt={s.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 100vw, 400px" />
                  <div className="service-img-overlay" />
                </div>
                <div className="service-body">
                  <div className="service-icon-badge">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/services" className="btn btn-outline">
              Explore All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <div className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {[
              { num: "350+",    lbl: "Projects Completed" },
              { num: "PKR 25B+", lbl: "Total Project Value" },
              { num: "15+",    lbl: "Cities Covered" },
              { num: "97%",    lbl: "On-Time Delivery Rate" },
            ].map((s) => (
              <div key={s.lbl} className="stat-item">
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ FEATURED PROJECTS ═══ */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="label">Portfolio</div>
              <h2 className="heading-lg">Featured Projects</h2>
            </div>
            <Link href="/projects" className="btn btn-ghost">
              View All 350+ Projects →
            </Link>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <div key={p.title} className={`project-card ${p.featured ? 'featured' : ''}`}>
                <div className="project-img-wrap">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 800px"
                  />
                  <div className="project-img-overlay" />
                </div>
                <div className="project-content">
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="project-meta">
                    <span>📍 {p.location}</span>
                    <span>📅 {p.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="split-grid">
            {/* Image side */}
            <div className="split-img-wrap" style={{ height: '520px' }}>
              <Image
                src={WHY_IMG}
                alt="BuildPro construction site at work"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width:768px) 100vw, 50vw"
              />
              <div className="split-img-accent">⭐ ISO 9001 Certified</div>
              <div className="split-img-badge">
                <div className="big-num">18+</div>
                <div className="big-lbl">Years of Excellence</div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <div className="label">Why Choose Us</div>
              <h2 className="heading-lg">Construction You Can Trust</h2>
              <p className="subtext" style={{ marginTop: '0.8rem' }}>
                We combine decades of on-ground expertise with modern technology
                to deliver buildings that stand the test of time.
              </p>

              <div className="features-list">
                {WHY_FEATURES.map((f) => (
                  <div key={f.title} className="feature-item">
                    <div className="feature-icon">{f.icon}</div>
                    <div>
                      <h4>{f.title}</h4>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem' }}>
                <Link href="/about" className="btn btn-outline">
                  Learn More About Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head centered">
            <div className="label">Client Reviews</div>
            <h2 className="heading-lg">What Our Clients Say</h2>
            <p className="subtext" style={{ marginTop: '0.8rem' }}>
              Trusted by 350+ clients — here's what some of them have to say.
            </p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="stars">{t.stars}</div>
                <p className="quote">{t.quote}</p>
                <div className="t-author">
                  <div className="t-avatar">{t.name[0]}</div>
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="cta-banner">
        <Image
          src={CTA_BG}
          alt="Construction site"
          fill
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
        <div className="cta-banner-overlay" />
        <div className="container">
          <div className="cta-banner-content">
            <div>
              <h2 className="heading-md">Ready to Start Your Project?</h2>
              <p>Talk to our team today and get a detailed, no-obligation quote.</p>
            </div>
            <Link href="/contact" className="btn btn-white btn-lg">
              Get Free Quote →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
