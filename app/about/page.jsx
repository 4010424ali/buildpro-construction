import Image from "next/image";
import Link from "next/link";

const HERO_IMG  = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80";
const STORY_IMG = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80";

const VALUES = [
  { icon: "🎯", title: "Precision",      desc: "Every measurement, every joint — executed to exact specifications." },
  { icon: "🤝", title: "Integrity",      desc: "Transparent communication and honest dealings at every milestone." },
  { icon: "💡", title: "Innovation",     desc: "We embrace modern construction technology for better outcomes." },
  { icon: "🌱", title: "Sustainability", desc: "Green building practices and eco-friendly materials wherever possible." },
  { icon: "🛡️", title: "Safety First",  desc: "Zero-compromise safety culture protecting every worker on site." },
  { icon: "⭐", title: "Excellence",     desc: "We never settle — every project is an opportunity to raise the bar." },
];

const MILESTONES = [
  { year: "2006", event: "BuildPro founded with 5 employees in Lahore" },
  { year: "2010", event: "Crossed PKR 1 Billion in completed project value" },
  { year: "2014", event: "Expanded to Islamabad and Karachi operations" },
  { year: "2017", event: "Received ISO 9001 quality management certification" },
  { year: "2020", event: "Launched dedicated industrial construction division" },
  { year: "2024", event: "350+ projects completed — 500-person strong workforce" },
];

// Using professional Unsplash portrait photos
const TEAM = [
  {
    name: "Khalid Mehmood",
    role: "CEO & Founder",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Aisha Raza",
    role: "Chief Operating Officer",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Bilal Hassan",
    role: "Head of Engineering",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sara Noor",
    role: "Lead Architect",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Usman Ali",
    role: "Project Director",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Fatima Sheikh",
    role: "Quality & Compliance",
    img: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ahmed Khan",
    role: "Senior Site Manager",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Zara Malik",
    role: "Client Relations",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image src={HERO_IMG} alt="Construction team at work" fill className="page-hero-img" style={{ objectFit: 'cover' }} sizes="100vw" priority />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="page-hero-content">
            <div className="label" style={{ justifyContent: 'center' }}>Our Story</div>
            <h1 className="heading-lg">About BuildPro</h1>
            <p>18 years of building landmarks, communities, and trust across Pakistan.</p>
          </div>
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="split-grid">
            <div className="split-img-wrap" style={{ height: '500px' }}>
              <Image
                src={STORY_IMG}
                alt="BuildPro night-time construction site"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width:768px) 100vw, 50vw"
              />
              <div className="split-img-accent">🏆 Best Builder 2024</div>
              <div className="split-img-badge">
                <div className="big-num">2006</div>
                <div className="big-lbl">Year Founded, Lahore</div>
              </div>
            </div>

            <div>
              <div className="label">Who We Are</div>
              <h2 className="heading-lg">Built on Hard Work &amp; Integrity</h2>
              <p style={{ color: 'var(--text-2)', lineHeight: '1.8', margin: '1rem 0 1.2rem' }}>
                Founded in 2006 by Khalid Mehmood, BuildPro started as a small contracting firm
                with a big dream: to set a new standard for construction quality in Pakistan.
                18 years later, we've grown into a 500-person organization completing landmark
                projects across the country.
              </p>
              <p style={{ color: 'var(--text-2)', lineHeight: '1.8', marginBottom: '2rem' }}>
                From high-rise towers in Lahore to housing societies in Islamabad and industrial
                facilities in Karachi, our work spans every sector. Our commitment remains constant —
                deliver exceptional quality, on time, and within budget.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { val: "350+", lbl: "Projects Completed" },
                  { val: "18+",  lbl: "Years Experience" },
                  { val: "500+", lbl: "Team Members" },
                  { val: "98%",  lbl: "Client Satisfaction" },
                ].map((s) => (
                  <div
                    key={s.lbl}
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--orange)', fontFamily: 'var(--font-heading)' }}>{s.val}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>{s.lbl}</div>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn btn-primary">
                Work With Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head centered">
            <div className="label">What Drives Us</div>
            <h2 className="heading-lg">Our Core Values</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div key={v.title} className="value-card">
                <span className="v-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <div className="label">Our Journey</div>
              <h2 className="heading-lg" style={{ marginBottom: '2.5rem' }}>Key Milestones</h2>
              <div className="timeline">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="tl-item">
                    <div className="tl-dot" />
                    <span className="tl-year">{m.year}</span>
                    <p>{m.event}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                height: '520px',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
                alt="Construction blueprint planning"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width:768px) 100vw, 50vw"
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, transparent 40%, rgba(9,9,11,0.9) 100%)',
              }} />
              <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                right: '2rem',
              }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--orange)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  Our Mission
                </div>
                <p style={{ fontSize: '1.05rem', fontWeight: '600', lineHeight: '1.6' }}>
                  "To deliver world-class construction that enriches communities and
                  stands as a testament to Pakistani craftsmanship."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head centered">
            <div className="label">The People</div>
            <h2 className="heading-lg">Meet Our Leadership Team</h2>
            <p className="subtext" style={{ margin: '0.8rem auto 0' }}>
              Experienced professionals who bring passion and expertise to every project.
            </p>
          </div>

          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.name} className="team-card">
                <div className="team-img-wrap">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width:768px) 50vw, 25vw"
                  />
                </div>
                <div className="team-body">
                  <h3>{m.name}</h3>
                  <span>{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <Image src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1800&q=80" alt="" fill style={{ objectFit: 'cover' }} sizes="100vw" />
        <div className="cta-banner-overlay" />
        <div className="container">
          <div className="cta-banner-content">
            <div>
              <h2 className="heading-md">Let's Build Something Great Together</h2>
              <p>Reach out to discuss your project and get a free consultation.</p>
            </div>
            <Link href="/contact" className="btn btn-white btn-lg">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
