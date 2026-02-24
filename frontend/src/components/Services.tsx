interface ScopeItem {
  text: string;
}

interface Service {
  number: string;
  title: string;
  description: string;
  scope: ScopeItem[];
}

const services: Service[] = [
  {
    number: '01',
    title: 'Architectural Design',
    description:
      'We provide end-to-end architectural services from concept development to construction documentation. Our process includes site analysis, feasibility studies, schematic design, design development, detailed working drawings, and coordination with consultants to ensure seamless execution on site.',
    scope: [
      { text: 'Concept & master planning' },
      { text: 'Schematic design' },
      { text: 'Design development' },
      { text: 'Working drawings' },
      { text: 'Construction documentation' },
      { text: 'Site coordination' },
    ],
  },
  {
    number: '02',
    title: 'Interior Architecture & Spatial Design',
    description:
      'We design interior environments that integrate material strategy, lighting, circulation, and spatial hierarchy. Our approach ensures cohesion between architecture and interiors while enhancing functionality and experiential quality.',
    scope: [
      { text: 'Interior layout planning' },
      { text: 'Material & finish selection' },
      { text: 'Lighting design coordination' },
      { text: 'Custom furniture design' },
      { text: 'Detailed interior drawings' },
      { text: 'Site supervision' },
    ],
  },
  {
    number: '03',
    title: 'Project Coordination & Execution Support',
    description:
      'We collaborate closely with structural engineers, MEP consultants, contractors, and vendors to ensure design intent is accurately realized during construction. Our involvement extends through execution to maintain quality, precision, and timeline integrity.',
    scope: [
      { text: 'Consultant coordination' },
      { text: 'Tender documentation' },
      { text: 'BOQ assistance' },
      { text: 'Site visits & inspections' },
      { text: 'Design clarifications' },
      { text: 'Quality control guidance' },
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.97 0.012 80)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="section-title text-gold mb-4">What We Offer</p>
          <h2
            className="font-serif text-deep-green font-light"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            Services
          </h2>
        </div>

        {/* Services vertical layout */}
        <div className="flex flex-col">
          {services.map((service, index) => (
            <div key={service.number}>
              {/* Divider above each service block */}
              {index === 0 && (
                <div
                  style={{
                    height: '1px',
                    backgroundColor: 'oklch(0.72 0.09 75)',
                    opacity: 0.35,
                  }}
                />
              )}

              {/* Service block */}
              <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                {/* Number */}
                <div className="md:col-span-1 flex md:block items-center gap-4">
                  <span
                    className="font-sans text-gold"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.2em', fontWeight: 500 }}
                  >
                    {service.number}
                  </span>
                </div>

                {/* Title + Description */}
                <div className="md:col-span-6">
                  <h3
                    className="font-serif text-deep-green font-semibold mb-5"
                    style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', letterSpacing: '0.02em', lineHeight: 1.3 }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="font-sans text-charcoal-light"
                    style={{ fontSize: '0.875rem', lineHeight: 1.9, letterSpacing: '0.02em' }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Scope list */}
                <div className="md:col-span-5">
                  <p
                    className="font-sans text-gold mb-4 uppercase"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.22em', fontWeight: 500 }}
                  >
                    Scope includes
                  </p>
                  <ul className="flex flex-col gap-2">
                    {service.scope.map((item) => (
                      <li
                        key={item.text}
                        className="font-sans text-charcoal flex items-start gap-3"
                        style={{ fontSize: '0.82rem', lineHeight: 1.7, letterSpacing: '0.02em' }}
                      >
                        <span
                          className="mt-2 shrink-0"
                          style={{
                            display: 'inline-block',
                            width: '16px',
                            height: '1px',
                            backgroundColor: 'oklch(0.72 0.09 75)',
                            verticalAlign: 'middle',
                          }}
                        />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Divider below each service block */}
              <div
                style={{
                  height: '1px',
                  backgroundColor: 'oklch(0.72 0.09 75)',
                  opacity: 0.35,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
