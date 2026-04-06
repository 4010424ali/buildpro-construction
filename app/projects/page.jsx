import Image from "next/image";
import Link from "next/link";

const HERO_IMG = "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1800&q=80";

const PROJECTS = [
  {
    tag: "Commercial",
    title: "Horizon Business Tower",
    desc: "24-floor mixed-use commercial tower featuring Grade-A office space, retail podium, and underground parking for 400 vehicles.",
    location: "Lahore",
    year: "2024",
    area: "280,000 sq ft",
    value: "PKR 2.4 Billion",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    tag: "Residential",
    title: "Green Valley Residences",
    desc: "200-unit gated housing society with smart homes, parks, community center, and underground utilities.",
    location: "Islamabad",
    year: "2023",
    area: "45 Acres",
    value: "PKR 1.8 Billion",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Industrial",
    title: "Atlas Logistics Hub",
    desc: "State-of-the-art 120,000 sq ft distribution center with automated racking and temperature-control zones.",
    location: "Karachi",
    year: "2024",
    area: "120,000 sq ft",
    value: "PKR 850 Million",
    img: "https://images.unsplash.com/photo-1565636316253-d08c4f3fba42?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Infrastructure",
    title: "River Crossing Bridge",
    desc: "Three-lane reinforced concrete bridge spanning 280 meters over the Ravi River, cutting commute time by 40 minutes.",
    location: "Lahore",
    year: "2023",
    area: "280 meters",
    value: "PKR 650 Million",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80",
    featured: true,
  },
  {
    tag: "Commercial",
    title: "Pearl Continental Annex",
    desc: "120-room hotel annex with banquet hall, rooftop restaurant, spa, and business center.",
    location: "Rawalpindi",
    year: "2022",
    area: "95,000 sq ft",
    value: "PKR 1.1 Billion",
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Institutional",
    title: "City Education Complex",
    desc: "Modern campus for 3,000 students with classrooms, labs, sports facilities, and a 500-seat auditorium.",
    location: "Faisalabad",
    year: "2022",
    area: "8 Acres",
    value: "PKR 780 Million",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Residential",
    title: "The Villas at Bahria",
    desc: "Collection of 60 ultra-luxury villas with Italian finishes, private pools, and smart home automation.",
    location: "Lahore",
    year: "2024",
    area: "200 Kanals",
    value: "PKR 2.2 Billion",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Commercial",
    title: "Emporium Mall Extension",
    desc: "350,000 sq ft retail extension adding 150+ stores, food court, entertainment zone, and cinema.",
    location: "Lahore",
    year: "2023",
    area: "350,000 sq ft",
    value: "PKR 3.1 Billion",
    img: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=700&q=80",
  },
  {
    tag: "Institutional",
    title: "Shaukat Khanum Annex",
    desc: "Specialized oncology ward expansion with 80 patient rooms, advanced imaging suite, and research labs.",
    location: "Peshawar",
    year: "2021",
    area: "60,000 sq ft",
    value: "PKR 920 Million",
    img: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=700&q=80",
  },
];

const STATS = [
  { val: "350+",      lbl: "Projects Completed" },
  { val: "18+",       lbl: "Years in Business" },
  { val: "15+",       lbl: "Cities Covered" },
  { val: "PKR 25B+",  lbl: "Total Project Value" },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image src={HERO_IMG} alt="City skyline" fill className="page-hero-img" style={{ objectFit: 'cover' }} sizes="100vw" priority />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="page-hero-content">
            <div className="label" style={{ justifyContent: 'center' }}>Our Portfolio</div>
            <h1 className="heading-lg">Our Projects</h1>
            <p>Explore 350+ completed projects spanning every sector and scale across Pakistan.</p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div key={s.lbl} className="stat-item">
                <div className="num">{s.val}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}
          className="all-projects-grid"
          >
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                className="project-card"
                style={p.featured ? { gridColumn: 'span 2' } : {}}
              >
                <div
                  className="project-img-wrap"
                  style={{ height: p.featured ? '420px' : '280px' }}
                >
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 700px"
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
                    <span>📐 {p.area}</span>
                    <span style={{ color: 'var(--orange-light)' }}>💰 {p.value}</span>
                  </div>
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
              <h2 className="heading-md">Start Your Next Project with Us</h2>
              <p>Join 350+ satisfied clients who trusted BuildPro with their vision.</p>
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
