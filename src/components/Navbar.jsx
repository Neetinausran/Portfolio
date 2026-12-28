import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { profile } from '../data/profile';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(navRef.current, { y: -36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' });
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" ref={navRef}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>{profile.name}</span>
        </a>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span />
          <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="nav-link-button" href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
        </div>
      </nav>
    </header>
  );
}
