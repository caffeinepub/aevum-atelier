export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.97 0.012 80)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '9/7' }}>
            <img
              src="/assets/generated/about-arch.dim_900x700.png"
              alt="Aevum Atelier architectural project — arched hospitality building"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.96) contrast(1.02)' }}
            />
            {/* Subtle gold frame accent */}
            <div
              className="absolute bottom-0 left-0 w-16 h-16 pointer-events-none"
              style={{
                borderBottom: '1px solid oklch(0.72 0.09 75)',
                borderLeft: '1px solid oklch(0.72 0.09 75)',
              }}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <p
              className="section-title text-gold mb-6"
            >
              About
            </p>

            <h2
              className="font-serif text-deep-green font-light mb-8"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                lineHeight: 1.2,
                letterSpacing: '0.02em',
              }}
            >
              Architecture as a Continuum
            </h2>

            <div
              className="mb-6"
              style={{ width: '40px', height: '1px', backgroundColor: 'oklch(0.72 0.09 75)' }}
            />

            <p
              className="font-sans text-charcoal-light mb-6"
              style={{ fontSize: '0.9rem', lineHeight: 1.9, letterSpacing: '0.02em' }}
            >
              At Aevum Atelier, architecture is a continuum shaped by memory, context, and the future. We design spaces that are not merely built — they are remembered.
            </p>

            <p
              className="font-sans text-charcoal-light mb-6"
              style={{ fontSize: '0.9rem', lineHeight: 1.9, letterSpacing: '0.02em' }}
            >
              Our practice is rooted in the belief that every structure carries the weight of its place and time. We work with hospitality brands, private clients, and institutions to create environments that endure — not through spectacle, but through quiet, considered intent.
            </p>

            <p
              className="font-sans text-charcoal-light"
              style={{ fontSize: '0.9rem', lineHeight: 1.9, letterSpacing: '0.02em' }}
            >
              Based in Gurugram, Haryana, we bring a global sensibility to deeply local contexts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
