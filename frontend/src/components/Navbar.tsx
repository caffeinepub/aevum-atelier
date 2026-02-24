import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-off-white/95 backdrop-blur-sm border-b border-gold/20 shadow-xs'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          {/* Logo + Wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3"
          >
            <img
              src="/assets/generated/logo-transparent.dim_400x300.png"
              alt="Aevum Atelier Logo"
              className="object-contain flex-shrink-0"
              style={{ height: '32px', width: 'auto' }}
            />
            <span
              className={`font-serif text-base md:text-lg font-light tracking-widest-lg transition-colors duration-500 ${
                scrolled ? 'text-deep-green' : 'text-off-white'
              }`}
              style={{ letterSpacing: '0.18em' }}
            >
              AEVUM ATELIER
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`nav-link transition-colors duration-500 ${
                  scrolled ? 'text-white hover:text-deep-green' : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`md:hidden transition-colors duration-300 ${
              scrolled ? 'text-deep-green' : 'text-off-white'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-deep-green flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-10">
          {/* Logo in mobile menu */}
          <img
            src="/assets/generated/logo-transparent.dim_400x300.png"
            alt="Aevum Atelier Logo"
            className="object-contain mb-2"
            style={{ height: '40px', width: 'auto' }}
          />
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="font-serif text-3xl text-off-white/90 hover:text-gold transition-colors duration-300"
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
