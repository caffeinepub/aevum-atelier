export function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'aevum-atelier');

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'oklch(0.245 0.062 155)',
        borderTop: '1px solid oklch(0.72 0.09 75 / 0.25)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Logo + Wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300"
          >
            <img
              src="/assets/generated/logo-transparent.dim_400x300.png"
              alt="Aevum Atelier Logo"
              className="object-contain flex-shrink-0"
              style={{ height: '28px', width: 'auto' }}
            />
            <span className="font-serif text-white font-light text-lg tracking-widest hover:text-gold transition-colors duration-300">
              AEVUM ATELIER
            </span>
          </button>

          {/* Nav links */}
          <nav className="flex items-center gap-8 text-white">
            <button
              onClick={() => handleNavClick('#work')}
              className="font-sans text-white text-xs tracking-widest uppercase hover:text-gold transition-colors duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className="font-sans text-white text-xs tracking-widest uppercase hover:text-gold transition-colors duration-300"
            >
              Contact
            </button>
          </nav>
        </div>

        {/* Bottom row */}
        <div
          className="mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid oklch(0.72 0.09 75 / 0.12)' }}
        >
          <p className="font-sans text-white text-xs tracking-wider">
            © {year} Aevum Atelier. All rights reserved.
          </p>
          <p className="font-sans text-white text-xs tracking-wider">
            Built with{' '}
            <span style={{ color: 'oklch(0.72 0.09 75)' }}>♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors duration-300 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
