import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, CheckCircle, Code2, Globe, Layers, BookOpen } from 'lucide-react'

const services = [
    {
        num: '01',
        title: 'Custom SDK Development',
        desc: 'We build SDKs that are consistent, stable and pleasant to use.',
        points: [
            'Clean API surface design',
            'Typed interfaces and models',
            'Comprehensive error handling and retries',
            'Token lifecycle and auth flows',
            'Versioning strategy (semver + deprecation policy)',
            'CI/CD pipelines for release automation',
        ],
        icon: <Code2 size={56} strokeWidth={1} />,
        accent: '#2F80ED',
        tags: ['TypeScript', 'Python', 'Java', 'Swift', 'C#'],
    },
    {
        num: '02',
        title: 'Multi-Platform SDKs',
        desc: 'When you need reach across ecosystems:',
        points: [
            'Java/Kotlin for Android',
            'Swift for iOS',
            'TypeScript for Web/Node',
            'C#/.NET for enterprise apps',
            'Python for data and automation workloads',
        ],
        icon: <Globe size={56} strokeWidth={1} />,
        accent: '#00C2A8',
        tags: ['Android', 'iOS', 'Web', '.NET', 'Python'],
    },
    {
        num: '03',
        title: 'Integration Architecture',
        desc: 'We design and implement integration layers that keep systems reliable:',
        points: [
            'API gateway patterns',
            'Webhooks & idempotency',
            'Event-driven messaging',
            'Rate limiting, throttling and backpressure',
            'Observability and tracing strategy',
        ],
        icon: <Layers size={56} strokeWidth={1} />,
        accent: '#2F80ED',
        tags: ['REST', 'gRPC', 'Webhooks', 'Streams', 'Events'],
    },
    {
        num: '04',
        title: 'Developer Experience & Documentation',
        desc: 'Adoption depends on clarity.',
        points: [
            'Documentation-first approach',
            'Quickstarts and samples',
            'Reference docs and generated API docs',
            'Postman collections / SDK playgrounds',
            'Internal handover to your product and support teams',
        ],
        icon: <BookOpen size={56} strokeWidth={1} />,
        accent: '#00C2A8',
        tags: ['Docs', 'Samples', 'Postman', 'Guides', 'Handover'],
    },
]

function ServiceIllustration({ icon, accent, tags }) {
    return (
        <div
            className="glass-card rounded-card p-10 flex flex-col items-center justify-center gap-6 aspect-video"
            style={{ background: 'rgba(17,24,39,0.6)' }}
        >
            <div style={{ color: accent, opacity: 0.85 }}>
                {icon}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
                {tags.map(t => (
                    <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full font-mono"
                        style={{
                            background: `${accent}14`,
                            color: accent,
                            border: `1px solid ${accent}30`,
                        }}
                    >
                        {t}
                    </span>
                ))}
            </div>
        </div>
    )
}

export default function Solutions() {
    return (
      <>
        <Helmet>
          <title>Custom SDK Development Services | SYNCLYTIX</title>
          <meta
            name="description"
            content="SYNCLYTIX provides specialist SDK development and integration engineering for businesses that rely on partner adoption."
          />
        </Helmet>

        {/* Hero */}
        <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))",
            }}
          />
          <div className="container-custom relative z-10 text-center">
            <div className="section-tag">Solutions</div>
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
              SDK Engineering and{" "}
              <span className="gradient-text">Integration Infrastructure</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
              SYNCLYTIX provides specialist SDK development and integration
              engineering for businesses that rely on partner adoption. We work
              across platform, security and developer experience to deliver SDKs
              that teams trust in production.
            </p>
            <div className="hidden lg:flex lg:col-span-2 justify-center items-center">
              <div
                className="relative w-full h-full max-w-[350px] flex items-center justify-center bg-no-repeat bg-center bg-contain"
                style={{ backgroundImage: "url('/assets/bg1.png')" }}
              >
                
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding">
          <div className="container-custom space-y-24">
            {services.map((s, i) => (
              <div key={i} className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Content */}
                <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <span className="text-xs font-mono text-text-secondary mb-3 block">
                    {s.num}
                  </span>
                  <h2 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary mb-4">
                    {s.title}
                  </h2>
                  <p className="text-text-secondary mb-6">{s.desc}</p>
                  <ul className="space-y-3">
                    {s.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle
                          size={16}
                          className="text-accent-teal mt-0.5 shrink-0"
                        />
                        <span className="text-text-secondary text-sm">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Illustration */}
                <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                  <ServiceIllustration
                    icon={s.icon}
                    accent={s.accent}
                    tags={s.tags}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24" style={{ background: "#0d1526" }}>
          <div className="container-custom text-center">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-text-primary mb-4">
              Tell us what you're building.
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              We'll recommend the best SDK architecture for your product.
            </p>
            <Link
              to="/contact"
              className="btn-primary inline-flex text-base px-8 py-4"
            >
              Contact SYNCLYTIX <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </>
    );
}
