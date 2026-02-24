interface Project {
  image: string;
  name: string;
  location: string;
  year: string;
  aspectClass: string;
}

const projects: Project[] = [
  {
    image: '/assets/generated/project-1.dim_800x1000.png',
    name: 'The Meridian Resort',
    location: 'Udaipur, Rajasthan',
    year: '2023',
    aspectClass: 'aspect-[4/5]',
  },
  {
    image: '/assets/generated/project-2.dim_800x1200.png',
    name: 'Colonnade Courtyard',
    location: 'Jaipur, Rajasthan',
    year: '2022',
    aspectClass: 'aspect-[2/3]',
  },
  {
    image: '/assets/generated/project-3.dim_800x900.png',
    name: 'Villa Verdant',
    location: 'Alibaug, Maharashtra',
    year: '2023',
    aspectClass: 'aspect-[8/9]',
  },
  {
    image: '/assets/generated/project-4.dim_800x1100.png',
    name: 'The Grand Atrium',
    location: 'New Delhi',
    year: '2021',
    aspectClass: 'aspect-[8/11]',
  },
  {
    image: '/assets/generated/project-5.dim_800x1000.png',
    name: 'Arched Passage',
    location: 'Gurugram, Haryana',
    year: '2024',
    aspectClass: 'aspect-[4/5]',
  },
];

export function FeaturedProjects() {
  return (
    <section
      id="work"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.97 0.012 80)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="section-title text-gold mb-4">Portfolio</p>
            <h2
              className="font-serif text-deep-green font-light"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                letterSpacing: '0.02em',
                lineHeight: 1.2,
              }}
            >
              Selected Works
            </h2>
          </div>
          <p
            className="font-sans text-charcoal-light"
            style={{ fontSize: '0.8rem', letterSpacing: '0.08em', maxWidth: '240px' }}
          >
            A curated selection of our most considered projects.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group break-inside-avoid overflow-hidden"
            >
              <div className={`relative overflow-hidden ${project.aspectClass}`}>
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-deep-green/0 group-hover:bg-deep-green/20 transition-colors duration-500 pointer-events-none" />
              </div>
              <div className="pt-4 pb-2">
                <h3
                  className="project-name-link font-serif text-deep-green font-light cursor-default"
                  style={{ fontSize: '1.15rem', letterSpacing: '0.02em' }}
                >
                  {project.name}
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <span
                    className="font-sans text-charcoal-light"
                    style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
                  >
                    {project.location}
                  </span>
                  <span
                    className="font-sans text-gold"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}
                  >
                    {project.year}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
