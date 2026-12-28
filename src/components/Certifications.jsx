import { profile } from '../data/profile';

export default function Certifications() {
  return (
    <section className="section section-light certifications-section" id="certifications">
      <div className="page-shell certification-layout">
        <div className="section-heading" data-aos="fade-up">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Continued learning</p>
          <h2>Curiosity is a <span>career asset.</span></h2>
        </div>
        <div className="certification-list" data-aos="fade-up" data-aos-delay="100">
          {profile.certifications.map((certification, index) => (
            <div className="certification-item" key={certification}><span>{String(index + 1).padStart(2, '0')}</span><p>{certification}</p><b>↗</b></div>
          ))}
        </div>
      </div>
    </section>
  );
}
