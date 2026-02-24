import { MapPin, Phone, Mail, Globe } from 'lucide-react';

export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-36"
      style={{ backgroundColor: 'oklch(0.245 0.062 155)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="section-title text-gold mb-4">Reach Us</p>
          <h2
            className="font-serif text-off-white font-light"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            Get in Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Contact details */}
          <div className="flex flex-col justify-between gap-12">
            <div className="space-y-8">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: 'oklch(0.72 0.09 75)' }}
                />
                <div>
                  <p
                    className="font-sans text-white mb-1"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="font-sans text-white hover:text-gold transition-colors duration-300"
                    style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: 'oklch(0.72 0.09 75)' }}
                />
                <div>
                  <p
                    className="font-sans text-white mb-1"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:studio@aevumatelier.com"
                    className="font-sans text-white hover:text-gold transition-colors duration-300"
                    style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}
                  >
                    studio@aevumatelier.com
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4">
                <Globe
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: 'oklch(0.72 0.09 75)' }}
                />
                <div>
                  <p
                    className="font-sans text-white mb-1"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
                  >
                    Website
                  </p>
                  <span
                    className="font-sans text-white"
                    style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}
                  >
                    www.aevumatelier.com
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: 'oklch(0.72 0.09 75)' }}
                />
                <div>
                  <p
                    className="font-sans text-white mb-1"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
                  >
                    Address
                  </p>
                  <span
                    className="font-sans text-white"
                    style={{ fontSize: '0.9rem', letterSpacing: '0.05em', lineHeight: 1.7 }}
                  >
                    A/111, Sector 55,<br />Gurugram, Haryana
                  </span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div>
              <a href="mailto:studio@aevumatelier.com" className="gold-btn inline-block">
                Start a Conversation
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div
            className="relative overflow-hidden"
            style={{
              minHeight: '320px',
              border: '1px solid oklch(0.72 0.09 75 / 0.2)',
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ backgroundColor: 'oklch(0.20 0.055 155)' }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 320"
                xmlns="http://www.w3.org/2000/svg"
                style={{ opacity: 0.4 }}
              >
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    y1={64 * i}
                    x2="400"
                    y2={64 * i}
                    stroke="oklch(0.72 0.09 75)"
                    strokeWidth="0.5"
                  />
                ))}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <line
                    key={`v${i}`}
                    x1={80 * i}
                    y1="0"
                    x2={80 * i}
                    y2="320"
                    stroke="oklch(0.72 0.09 75)"
                    strokeWidth="0.5"
                  />
                ))}
                {/* Location pin */}
                <circle cx="200" cy="150" r="6" fill="oklch(0.72 0.09 75)" />
                <line x1="200" y1="156" x2="200" y2="180" stroke="oklch(0.72 0.09 75)" strokeWidth="1.5" />
                <text
                  x="200"
                  y="200"
                  textAnchor="middle"
                  fill="oklch(0.72 0.09 75)"
                  fontSize="10"
                  fontFamily="serif"
                  letterSpacing="2"
                >
                  GURUGRAM
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
