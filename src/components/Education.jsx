import { profile } from '../data/profile';

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="page-shell">
        <div className="section-heading heading-light" data-aos="fade-up">
          <p className="eyebrow"><span className="eyebrow-line" /> Learning path</p>
          <h2>Always building <span>the next layer.</span></h2>
        </div>
        <div className="education-grid">
          {profile.education.map((item, index) => (
            <article className={`education-card education-card-${index}`} data-aos="zoom-in" data-aos-delay={index * 100} key={item.institution}>
              <div className="education-top"><span className="education-number">0{index + 1}</span><span className="education-year">{item.year}</span></div>
              <div className="education-icon">{index === 0 ? 'A' : index === 1 ? 'CU' : 'G'}</div>
              <h3>{item.institution}</h3>
              <p>{item.degree}</p>
            </article>
          ))}
        </div>
        <div className="education-footnote" data-aos="fade-up"><span className="footnote-line" /> ACCA professional qualification in progress <strong>12 of 13 exams cleared</strong></div>
      </div>
    </section>
  );
}
