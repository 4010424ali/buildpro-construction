'use client';
import Image from 'next/image';
import { useState } from 'react';

const HERO_IMG = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80";

const SERVICES_OPTIONS = [
  "Commercial Construction",
  "Residential Construction",
  "Renovation & Remodeling",
  "Industrial Facility",
  "Infrastructure / Civil Works",
  "Project Management",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under PKR 50 Million",
  "PKR 50M – 200M",
  "PKR 200M – 500M",
  "PKR 500M – 1 Billion",
  "Over PKR 1 Billion",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Within 6–12 months",
  "Still in planning phase",
];

const CONTACT_INFO = [
  { icon: "📞", label: "Phone",       value: "+92 300 123 4567",          sub: "Mon–Sat, 8am–6pm PKT" },
  { icon: "✉️", label: "Email",       value: "info@buildpro.pk",          sub: "Reply within 24 hours" },
  { icon: "📍", label: "Head Office", value: "14-A Gulberg III, Lahore",   sub: "Punjab, Pakistan" },
  { icon: "🏢", label: "Regional",    value: "Islamabad · Karachi · Peshawar", sub: "Nationwide Coverage" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    company: '', service: '', budget: '', timeline: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim())  e.lastName  = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim())     e.phone    = 'Required';
    if (!form.service)          e.service  = 'Please select a service';
    if (!form.message.trim())   e.message  = 'Please describe your project';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  const inputStyle = (name) => ({
    borderColor: errors[name] ? '#ef4444' : undefined,
  });

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <Image src={HERO_IMG} alt="Construction planning" fill className="page-hero-img" style={{ objectFit: 'cover' }} sizes="100vw" priority />
        <div className="page-hero-overlay" />
        <div className="container">
          <div className="page-hero-content">
            <div className="label" style={{ justifyContent: 'center' }}>Get In Touch</div>
            <h1 className="heading-lg">Request a Free Quote</h1>
            <p>Tell us about your project and our team will prepare a detailed proposal within 24 hours.</p>
          </div>
        </div>
      </section>

      {/* Main contact section */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="contact-grid">
            {/* Left: Info */}
            <div>
              <div className="label">Contact Information</div>
              <h2 className="heading-md" style={{ marginBottom: '0.8rem' }}>
                We'd Love to Hear From You
              </h2>
              <p style={{ color: 'var(--text-2)', lineHeight: '1.75', marginBottom: '2.5rem' }}>
                Whether you have a fully formed brief or just an idea, our team
                is ready to listen, advise, and build something extraordinary together.
              </p>

              <div className="contact-info-list">
                {CONTACT_INFO.map((c) => (
                  <div key={c.label} className="contact-info-item">
                    <div className="ci-icon">{c.icon}</div>
                    <div>
                      <h4>{c.label}</h4>
                      <p>{c.value}</p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>{c.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini stats */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginTop: '2.5rem',
                }}
              >
                {[
                  { val: '24h',  lbl: 'Quote turnaround' },
                  { val: '350+', lbl: 'Projects done' },
                  { val: '98%',  lbl: 'Client satisfaction' },
                  { val: 'Free', lbl: 'Consultation' },
                ].map((s) => (
                  <div
                    key={s.lbl}
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius)',
                      padding: '1.1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--orange)', fontFamily: 'var(--font-heading)' }}>{s.val}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>{s.lbl}</div>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div
                style={{
                  marginTop: '2rem',
                  padding: '1.2rem',
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  gap: '0.6rem',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginRight: '0.3rem' }}>Certified:</span>
                {['PEC Registered', 'ISO 9001', 'PCATP Member', 'NESPAK Partner'].map((b) => (
                  <span
                    key={b}
                    style={{
                      background: 'var(--orange-dim)',
                      border: '1px solid rgba(249,115,22,0.2)',
                      color: 'var(--orange-light)',
                      padding: '0.2rem 0.65rem',
                      borderRadius: '4px',
                      fontSize: '0.72rem',
                      fontWeight: '600',
                    }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="form-card">
              {submitted ? (
                <div className="form-success">
                  <div className="s-icon">✅</div>
                  <h3>Message Received!</h3>
                  <p>
                    Thank you for reaching out to BuildPro. Our team will review your project
                    details and get back to you within 24 hours with a tailored proposal.
                  </p>
                  <button
                    className="btn btn-primary"
                    style={{ marginTop: '1.8rem', width: '100%', justifyContent: 'center' }}
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ firstName:'',lastName:'',email:'',phone:'',company:'',service:'',budget:'',timeline:'',message:'' });
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3>Project Inquiry Form</h3>
                  <p className="form-sub">
                    Fill in the details below and we'll prepare a free, no-obligation quote for you.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label>First Name *</label>
                        <input name="firstName" type="text" placeholder="Ali" value={form.firstName} onChange={handleChange} style={inputStyle('firstName')} />
                        {errors.firstName && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.firstName}</span>}
                      </div>
                      <div className="form-group">
                        <label>Last Name *</label>
                        <input name="lastName" type="text" placeholder="Hamza" value={form.lastName} onChange={handleChange} style={inputStyle('lastName')} />
                        {errors.lastName && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.lastName}</span>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input name="email" type="email" placeholder="ali@example.com" value={form.email} onChange={handleChange} style={inputStyle('email')} />
                        {errors.email && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.email}</span>}
                      </div>
                      <div className="form-group">
                        <label>Phone Number *</label>
                        <input name="phone" type="tel" placeholder="+92 300 0000000" value={form.phone} onChange={handleChange} style={inputStyle('phone')} />
                        {errors.phone && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.phone}</span>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Company / Organization</label>
                      <input name="company" type="text" placeholder="Your company name (optional)" value={form.company} onChange={handleChange} />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Service Required *</label>
                        <select name="service" value={form.service} onChange={handleChange} style={inputStyle('service')}>
                          <option value="">Select a service</option>
                          {SERVICES_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        {errors.service && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.service}</span>}
                      </div>
                      <div className="form-group">
                        <label>Estimated Budget</label>
                        <select name="budget" value={form.budget} onChange={handleChange}>
                          <option value="">Select budget range</option>
                          {BUDGET_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Project Timeline</label>
                      <select name="timeline" value={form.timeline} onChange={handleChange}>
                        <option value="">When do you want to start?</option>
                        {TIMELINE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Project Description *</label>
                      <textarea
                        name="message"
                        placeholder="Tell us about your project — location, size, special requirements, any design ideas..."
                        value={form.message}
                        onChange={handleChange}
                        style={inputStyle('message')}
                      />
                      {errors.message && <span style={{ fontSize: '0.72rem', color: '#ef4444' }}>{errors.message}</span>}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary form-submit-btn"
                      disabled={loading}
                    >
                      {loading
                        ? <><span style={{ display: 'inline-block', width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Sending...</>
                        : 'Submit Inquiry →'
                      }
                    </button>

                    <p style={{ fontSize: '0.72rem', color: 'var(--text-3)', textAlign: 'center', marginTop: '1rem', lineHeight: '1.5' }}>
                      By submitting, you agree to be contacted by BuildPro regarding your project. Your information is kept strictly confidential.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
