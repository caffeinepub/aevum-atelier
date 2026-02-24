interface SpecialisationItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const specialisations: SpecialisationItem[] = [
  {
    title: 'Hospitality Architecture',
    description: 'Crafting environments where space becomes experience — from intimate boutique hotels to landmark resorts.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 32V16L20 8L32 16V32" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 32V24H25V32" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 8V4" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
        <path d="M12 20H16M24 20H28" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Interiors & Experience Design',
    description: 'Layering materiality, light, and memory into every room — spaces that speak before words are needed.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="28" height="28" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
        <path d="M6 18H34" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
        <path d="M18 18V34" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2" stroke="oklch(0.72 0.09 75)" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    title: 'Longevity & Adaptability Planning',
    description: 'Designing structures that evolve gracefully with time — built for the present, ready for the future.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="13" stroke="oklch(0.72 0.09 75)" strokeWidth="1"/>
        <path d="M20 10V20L26 26" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 7V4M20 36V33M7 20H4M36 20H33" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Concept-to-Execution Design',
    description: 'From the first sketch to the final detail — every decision guided by intent, every space shaped by purpose.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 32L16 20L22 26L28 16L34 24" stroke="oklch(0.72 0.09 75)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="28" cy="12" r="4" stroke="oklch(0.72 0.09 75)" strokeWidth="1"/>
        <path d="M28 8V4M28 20V16M32 12H36M20 12H24" stroke="oklch(0.72 0.09 75)" strokeWidth="0.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export function Specialisation() {
  return (
    <section
      id="specialisations"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.245 0.062 155)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <p className="section-title text-gold mb-4">Our Focus</p>
          <h2
            className="font-serif text-off-white font-light"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            Specialisations
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {specialisations.map((item, index) => (
            <div
              key={item.title}
              className="group p-10 md:p-12 border-off-white/10 transition-colors duration-300 hover:bg-deep-green-light/30"
              style={{
                borderTop: index >= 2 ? '1px solid oklch(0.97 0.012 80 / 0.1)' : undefined,
                borderBottom: index < 2 ? '1px solid oklch(0.97 0.012 80 / 0.1)' : undefined,
                borderRight: index % 2 === 0 ? '1px solid oklch(0.97 0.012 80 / 0.1)' : undefined,
              }}
            >
              <div className="mb-6 transition-transform duration-300 group-hover:translate-y-[-2px]">
                {item.icon}
              </div>
              <h3
                className="font-serif text-off-white font-light mb-4"
                style={{ fontSize: '1.4rem', letterSpacing: '0.02em', lineHeight: 1.3 }}
              >
                {item.title}
              </h3>
              <p
                className="font-sans text-white"
                style={{ fontSize: '0.85rem', lineHeight: 1.85, letterSpacing: '0.02em' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
