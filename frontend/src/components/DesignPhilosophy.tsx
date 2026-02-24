export function DesignPhilosophy() {
  return (
    <section
      className="py-28 md:py-44"
      style={{ backgroundColor: 'oklch(0.95 0.015 80)' }}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Gold decorative line */}
        <div
          className="mx-auto mb-12"
          style={{ width: '1px', height: '60px', backgroundColor: 'oklch(0.72 0.09 75)' }}
        />

        {/* Quote */}
        <div className="relative">
          {/* Opening quotation mark */}
          <span
            className="font-serif text-gold absolute"
            style={{
              fontSize: 'clamp(4rem, 10vw, 8rem)',
              lineHeight: 1,
              top: '-1.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: 0.25,
              fontStyle: 'italic',
              userSelect: 'none',
            }}
          >
            "
          </span>

          <blockquote
            className="font-serif text-deep-green font-light relative z-10"
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 3rem)',
              lineHeight: 1.4,
              letterSpacing: '0.02em',
              fontStyle: 'italic',
            }}
          >
            When designed with intent,<br />it becomes timeless.
          </blockquote>

          {/* Closing quotation mark */}
          <span
            className="font-serif text-gold"
            style={{
              fontSize: 'clamp(4rem, 10vw, 8rem)',
              lineHeight: 1,
              opacity: 0.25,
              fontStyle: 'italic',
              userSelect: 'none',
              display: 'block',
              marginTop: '-1rem',
            }}
          >
            "
          </span>
        </div>

        {/* Gold divider */}
        <div
          className="mx-auto my-10"
          style={{ width: '40px', height: '1px', backgroundColor: 'oklch(0.72 0.09 75)' }}
        />

        {/* Attribution */}
        <p
          className="font-sans text-charcoal-light"
          style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}
        >
          — Aevum Atelier
        </p>

        {/* Bottom gold line */}
        <div
          className="mx-auto mt-12"
          style={{ width: '1px', height: '60px', backgroundColor: 'oklch(0.72 0.09 75)' }}
        />
      </div>
    </section>
  );
}
