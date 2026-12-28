import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" />
      <div className="page-shell contact-layout">
        <div data-aos="fade-right">
          <p className="eyebrow"><span className="eyebrow-line" /> Let’s connect</p>
          <h2>Have a story<br /><span>worth building?</span></h2>
          <p className="contact-copy">Always open to conversations and connections. If you’re working on something meaningful, let’s talk.</p>
        </div>
        <div className="contact-links" data-aos="fade-left">
          <a href={`mailto:${profile.contact.email}`} className="contact-link"><span className="contact-link-label">Email</span><span>{profile.contact.email}</span><b>↗</b></a>
          <a href={`tel:+91${profile.contact.phone}`} className="contact-link"><span className="contact-link-label">Phone</span><span>+91 {profile.contact.phone}</span><b>↗</b></a>
          <a href={profile.linkedIn} target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link-label">LinkedIn</span><span>neetinausran</span><b>↗</b></a>
          <a href={profile.contact.portfolio} target="_blank" rel="noreferrer" className="contact-link"><span className="contact-link-label">Portfolio</span><span>neetinausran.github.io</span><b>↗</b></a>
        </div>
      </div>
      <footer className="page-shell site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Finance & audit professional</span><a href="#top">Back to top ↑</a></footer>
    </section>
  );
}
