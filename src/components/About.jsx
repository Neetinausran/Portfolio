import { profile } from '../data/profile';

export default function About() {
  return (
    <section className="section section-light about-section" id="about">
      <div className="page-shell">
        <div className="section-heading" data-aos="fade-up">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> A little context</p>
          <h2>Thoughtful finance, <span>human impact.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-card" data-aos="fade-right">
            <div className="quote-mark">“</div>
            <p>{profile.about}</p>
            <div className="about-signature">Neeti Nausran <span>•</span> Finance strategist</div>
          </div>
          <div className="about-aside" data-aos="fade-left">
            <p className="aside-label">The way I work</p>
            <div className="principle-list">
              <div className="principle"><span>01</span><div><strong>Audit the detail</strong><p>Curious, precise, and grounded in the numbers.</p></div></div>
              <div className="principle"><span>02</span><div><strong>See the bigger picture</strong><p>Connecting analysis to decisions that move work forward.</p></div></div>
              <div className="principle"><span>03</span><div><strong>Create real impact</strong><p>Building solutions and stories that people can use.</p></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
