import { profile } from '../data/profile';

export default function Experience() {
  return (
    <section className="section section-dark experience-section" id="experience">
      <div className="page-shell">
        <div className="section-heading heading-light" data-aos="fade-up">
          <p className="eyebrow"><span className="eyebrow-line" /> Career journey</p>
          <h2>Experience that <span>keeps moving.</span></h2>
          <p className="section-intro">From asset management to financial education, each chapter has strengthened my ability to turn insight into action.</p>
        </div>
        <div className="experience-list">
          {profile.experience.map((item, index) => (
            <article className="experience-card" data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'} key={`${item.company}-${item.role}`}>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-main">
                <div className="experience-meta"><span>{item.duration}</span><span className="meta-dot" /><span>{index === 0 ? 'Current role' : 'Previous role'}</span></div>
                <h3>{item.role}</h3>
                <p className="company-name">{item.company}</p>
                <p className="experience-description">{item.description}</p>
              </div>
              <div className="card-arrow">↗</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
