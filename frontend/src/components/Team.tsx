interface TeamMember {
  image: string;
  name: string;
  designation: string;
}

const team: TeamMember[] = [
  {
    image: '/assets/01.png',
    name: 'Advait Bansal',
    designation: 'Principal Architect',
  },
  {
    image: '/assets/02.png',
    name: 'Apaar Agrawal',
    designation: 'Associate Architect',
  },
  {
    image: '/assets/03.png',
    name: 'Avani Khurana',
    designation: 'Junior Architect',
  },
  {
    image: '/assets/04.png',
    name: 'Ishan Shukla',
    designation: 'Site Architect',
  },
  {
    image: '/assets/05.png',
    name: 'Maitreyi Rathore',
    designation: 'Project Manager',
  },
  {
    image: '/assets/06.png',
    name: 'Chahat Suneja',
    designation: 'Interior Architect',
  },
  {
    image: '/assets/07.png',
    name: 'Auditya Sheoran',
    designation: '3D Visualiser',
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.95 0.015 80)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <p className="section-title text-gold mb-4">The People</p>
          <h2
            className="font-serif text-deep-green font-light"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            Our Team
          </h2>
        </div>

        {/* Team grid — 1 col mobile, 2 col sm, 3 col md, 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-12">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col items-center text-center group">
              {/* Portrait */}
              <div
                className="relative overflow-hidden mb-6"
                style={{
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  border: '1px solid oklch(0.72 0.09 75 / 0.3)',
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Name */}
              <h3
                className="font-serif text-deep-green font-semibold mb-1"
                style={{ fontSize: '1.1rem', letterSpacing: '0.03em' }}
              >
                {member.name}
              </h3>

              {/* Designation */}
              <p
                className="font-sans text-charcoal-light"
                style={{ fontSize: '0.72rem', letterSpacing: '0.08em', fontStyle: 'italic' }}
              >
                {member.designation}
              </p>

              {/* Gold accent line */}
              <div
                className="mt-4 transition-all duration-300 group-hover:w-8"
                style={{ width: '20px', height: '1px', backgroundColor: 'oklch(0.72 0.09 75)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
