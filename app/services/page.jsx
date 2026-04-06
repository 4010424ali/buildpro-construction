import Image from "next/image";
import Link from "next/link";

const HERO_IMG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80";

const SERVICES = [
  {
    icon: "🏢",
    title: "Commercial Construction",
    desc: "We design and build world-class commercial spaces — from office towers and shopping malls to hotels and mixed-use developments. Our commercial team manages every phase: design coordination, permitting, procurement, and construction.",
    features: ["Office Buildings", "Retail & Shopping Centers", "Hotels & Hospitality", "Mixed-Use Developments"],
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: "🏠",
    title: "Residential Construction",
    desc: "Whether it's a custom dream home or a large-scale housing society, our residential division delivers quality homes that families love. We work closely with clients to bring their vision to life on time and within budget.",
    features: ["Custom Homes", "Housing Societies", "Apartment Complexes", "Villas & Bungalows"],
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: "🔨",
    title: "Renovation & Remodeling",
    desc: "Breathe new life into existing properties with our comprehensive renovation services. From structural modifications to interior finishes, we handle all types of remodeling with minimal disruption.",
    features: ["Structural Renovation", "Interior Remodeling", "Office Fit-Out", "Facade Upgrades"],
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: "🏭",
    title: "Industrial Construction",
    desc: "We build industrial facilities engineered for performance, efficiency, and safety. Our team understands the unique requirements of manufacturing, storage, and processing environments.",
    features: ["Warehouses", "Manufacturing Plants", "Logistics Centers", "Cold Storage Facilities"],
    img: "https://images.unsplash.com/photo-1565636316253-d08c4f3fba42?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: "🛣️",
    title: "Infrastructure & Civil Works",
    desc: "Roads, bridges, drainage systems, and other critical infrastructure — our civil engineering team delivers robust solutions backed by strong project management and quality control.",
    features: ["Road Construction", "Bridge Engineering", "Drainage Systems", "Utility Networks"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: "🏗️",
    title: "Project Management",
    desc: "Need oversight without full construction services? Our project management team integrates with your existing contractors to ensure projects stay on scope, on schedule, and on budget.",
    features: ["Cost Management", "Schedule Control", "Quality Assurance", "Risk Management"],
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image src={HERO_IMG} alt="Construction cranes" fill className="page-hero-img" style={{ objectFit: 'cover' }} sizes="100vw" priority />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="page-hero-content">
            <div className="label" style={{ justifyContent: 'center' }}>What We Offer</div>
            <h1 className="heading-lg">Our Construction Services</h1>
            <p>Full-spectrum construction solutions for every sector and project scale.</p>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '3.5rem',
                  alignItems: 'center',
                  direction: i % 2 !== 0 ? 'rtl' : 'ltr',
                }}
                className="service-split"
              >
                {/* Image */}
                <div style={{
                  position: 'relative',
                  height: '380px',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  direction: 'ltr',
                }}>
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom right, rgba(9,9,11,0.5), transparent)',
                  }} />
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    left: '1.5rem',
                    width: '52px',
                    height: '52px',
                    background: 'rgba(9,9,11,0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(249,115,22,0.3)',
                    borderRadius: 'var(--radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                  }}>
                    {s.icon}
                  </div>
                </div>

                {/* Content */}
                <div style={{ direction: 'ltr' }}>
                  <div className="label">{s.icon} {s.title}</div>
                  <h2 className="heading-md" style={{ marginBottom: '1rem' }}>{s.title}</h2>
                  <p style={{ color: 'var(--text-2)', lineHeight: '1.75', marginBottom: '1.5rem' }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
                    {s.features.map((f) => (
                      <span
                        key={f}
                        style={{
                          background: 'var(--orange-dim)',
                          border: '1px solid rgba(249,115,22,0.2)',
                          color: 'var(--orange-light)',
                          padding: '0.35rem 0.9rem',
                          borderRadius: '99px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                        }}
                      >
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                  <Link href="/contact" className="btn btn-primary">
                    Request This Service →
                  </Link>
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
              <h2 className="heading-md">Have a Project in Mind?</h2>
              <p>Tell us about your project and we'll prepare a tailored proposal.</p>
            </div>
            <Link href="/contact" className="btn btn-white btn-lg">
              Request a Quote →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
