import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { profile } from '../data/profile';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-shell">
        <div className="skills-header" data-aos="fade-up">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Core strengths</p>
            <h2>Skills with <span>purpose.</span></h2>
          </div>
          <p className="section-intro intro-dark">The tools and disciplines I bring to every project, grounded in finance and communicated with clarity.</p>
        </div>
        <div className="skills-carousel" data-aos="zoom-in">
          <Swiper modules={[Autoplay]} autoplay={{ delay: 2300, disableOnInteraction: false }} loop slidesPerView="auto" spaceBetween={16} className="skills-swiper">
            {[...profile.skills, ...profile.skills].map((skill, index) => (
              <SwiperSlide key={`${skill}-${index}`} className="skill-slide"><span className={`skill-pill skill-pill-${index % 3}`}>{skill}<span>↗</span></span></SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="skill-notes" data-aos="fade-up">
          <div><span className="note-number">01</span><strong>Global finance</strong><p>Comfortable thinking across markets, operations, and financial stories.</p></div>
          <div><span className="note-number">02</span><strong>Business communications</strong><p>Making complex ideas easier to understand and act on.</p></div>
          <div><span className="note-number">03</span><strong>Tableau</strong><p>Bringing data to life through clear visual storytelling.</p></div>
        </div>
      </div>
    </section>
  );
}
