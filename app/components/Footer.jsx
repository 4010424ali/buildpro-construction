import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="navbar-logo logo" style={{ fontSize: '1.25rem' }}>
              <div className="logo-icon">🏗</div>
              Build<span className="logo-accent">Pro</span>
            </div>
            <p>
              Building landmark structures and thriving communities across Pakistan
              since 2006. Quality, integrity, and innovation in every project.
            </p>
            <div className="socials">
              {['in', 'fb', 'tw', 'yt'].map((s) => (
                <div key={s} className="social-btn">{s}</div>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services">Commercial Build</Link></li>
              <li><Link href="/services">Residential</Link></li>
              <li><Link href="/services">Renovation</Link></li>
              <li><Link href="/services">Industrial</Link></li>
              <li><Link href="/services">Infrastructure</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/about">Our Team</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/contact">Careers</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+923001234567">+92 300 123 4567</a></li>
              <li><a href="mailto:info@buildpro.pk">info@buildpro.pk</a></li>
              <li><a href="#">14-A Gulberg III, Lahore</a></li>
              <li><a href="#">Islamabad · Karachi</a></li>
              <li><a href="#">Mon–Sat 8am–6pm</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BuildPro Construction Ltd. All rights reserved.</span>
          <div className="certifications">
            <span className="cert-badge">PEC Registered</span>
            <span className="cert-badge">ISO 9001</span>
            <span className="cert-badge">PCATP Member</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
