import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { profile } from '../data/profile';

export default function Hero() {
  const contentRef = useRef(null);

  useEffect(() => {
    const elements = contentRef.current?.querySelectorAll('[data-hero-item]');
    if (!elements) return;
    gsap.fromTo(elements, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
  }, []);

  return (
    <section className="hero-section" id="top">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-grid" />
      <div className="page-shell hero-layout" ref={contentRef}>
        <div className="hero-copy">
          <p className="eyebrow" data-hero-item><span className="eyebrow-line" /> Finance, audit & growth</p>
          <h1 data-hero-item>Turning complex numbers into <span>clear stories.</span></h1>
          <p className="hero-title" data-hero-item>{profile.title}</p>
          <p className="hero-location" data-hero-item><span className="location-dot" /> {profile.location}</p>
          <div className="hero-actions" data-hero-item>
            <a className="button button-primary" href="#experience">View my experience <span>↓</span></a>
            <a className="button button-ghost" href={profile.linkedIn} target="_blank" rel="noreferrer"><span className="linkedin-icon">in</span> LinkedIn</a>
          </div>
        </div>
        <div className="hero-portrait" data-hero-item aria-label="Portrait of Neeti Nausran">
          <div className="portrait-ring portrait-ring-one" />
          <div className="portrait-ring portrait-ring-two" />
          <div className="portrait-photo">
            <img src={`${import.meta.env.BASE_URL}${profile.image}`} alt="Neeti Nausran" />
            <div className="photo-wash" />
            <span className="photo-caption">Finance<br />& audit</span>
          </div>
          <span className="floating-label floating-label-top">ACCA 12/13</span>
          <span className="floating-label floating-label-bottom">Impact & growth</span>
        </div>
      </div>
      <div className="scroll-cue"><span /> Scroll to explore</div>
    </section>
  );
}
