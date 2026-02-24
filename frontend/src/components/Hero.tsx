import { useEffect, useState } from 'react';

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleViewWork = () => {
    const target = document.querySelector('#work');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'oklch(0.245 0.062 155)' }}
    >
      {/* Geometric pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url('/assets/generated/hero-pattern.dim_1920x1080.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.07,
        }}
      />

      {/* Subtle geometric SVG pattern fallback */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity: 0.06 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geo" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect x="20" y="20" width="40" height="40" fill="none" stroke="oklch(0.72 0.09 75)" strokeWidth="0.5" transform="rotate(45 40 40)" />
              <rect x="30" y="30" width="20" height="20" fill="none" stroke="oklch(0.72 0.09 75)" strokeWidth="0.3" transform="rotate(45 40 40)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geo)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Firm Logo */}
        <div
          className={`transition-all duration-1000 flex justify-center mb-6 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0ms' }}
        >
          <img
            src="/assets/generated/logo-transparent.dim_400x300.png"
            alt="Aevum Atelier"
            className="object-contain"
            style={{ height: '56px', width: 'auto' }}
          />
        </div>

        {/* Studio name */}
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <h1
            className="font-serif text-off-white font-light mb-4"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 6rem)',
              letterSpacing: '0.18em',
              lineHeight: 1.1,
            }}
          >
            AEVUM ATELIER
          </h1>
        </div>

        {/* Tagline */}
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '500ms' }}
        >
          <p
            className="text-gold font-sans font-light mb-8"
            style={{ fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase' }}
          >
            Built for Eternity
          </p>
        </div>

        {/* Gold divider */}
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}
          style={{ transitionDelay: '700ms', transformOrigin: 'center' }}
        >
          <div
            className="mx-auto mb-8"
            style={{ width: '60px', height: '1px', backgroundColor: 'oklch(0.72 0.09 75)' }}
          />
        </div>

        {/* Subtext */}
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '900ms' }}
        >
          <p
            className="text-white font-sans font-light mb-12 mx-auto"
            style={{
              fontSize: '0.85rem',
              lineHeight: 1.9,
              letterSpacing: '0.04em',
              maxWidth: '480px',
            }}
          >
            Architecture is not bound to a moment in time. It carries memory, responds to the present, and quietly shapes what comes next.
          </p>
        </div>

        {/* CTA */}
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '1100ms' }}
        >
          <button onClick={handleViewWork} className="gold-btn">
            View Our Work
          </button>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 ${loaded ? 'opacity-40' : 'opacity-0'}`}
        style={{ transitionDelay: '1400ms' }}
      >
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-px bg-gold/60"
            style={{
              height: '40px',
              animation: 'scrollLine 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; opacity: 0; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
