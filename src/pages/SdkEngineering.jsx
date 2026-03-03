import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle } from 'lucide-react'

const standards = [
    {
        title: 'API Design',
        points: [
            'Consistent naming and structure',
            'Minimal breaking changes',
            'Clear request/response models',
            'Strongly-typed contracts where applicable',
        ],
    },
    {
        title: 'Reliability',
        points: [
            'Idempotency support',
            'Retries with sensible backoff',
            'Timeout strategy',
            'Offline-safe patterns (where relevant)',
        ],
    },
    {
        title: 'Security',
        points: [
            'OAuth2 / JWT patterns',
            'HMAC request signing',
            'Secure storage guidance',
            'Least-privilege key scopes',
        ],
    },
    {
        title: 'Observability',
        points: [
            'Standardised error codes',
            'Structured logging conventions',
            'Optional telemetry hooks',
            'Trace correlation patterns',
        ],
    },
]

const deliverables = [
    'SDK repository + build tools',
    'Automated tests and benchmarks',
    'Documentation site content',
    'Sample apps and integration guides',
    'Release workflow (tags, changelog, distribution)',
    'Migration notes & deprecation policy',
]

const codeExample = `// Example: Initialising the SYNCLYTIX SDK
import { SynclytixClient } from '@synclytix/sdk';

const client = new SynclytixClient({
  apiKey: process.env.SYNCLYTIX_API_KEY,
  environment: 'production',
  retries: 3,
  timeout: 10_000,
  telemetry: {
    enabled: true,
    tracePrefix: 'app.synclytix',
  },
});

// Make a typed API call
const result = await client.integrations.create({
  platform: 'web',
  authMethod: 'oauth2',
  scopes: ['read', 'write'],
});

console.log(result.integrationId); // "int_abc123..."`

export default function SdkEngineering() {
    return (
        <>
            <Helmet>
                <title>Production-Ready SDK Engineering | SYNCLYTIX</title>
                <meta name="description" content="Our SDK engineering approach focuses on correctness, performance and backwards compatibility so your partners can integrate once and scale confidently." />
            </Helmet>

            {/* Hero */}
            <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))' }} />
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <div className="section-tag">SDK Engineering</div>
                        <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
                            Built like a product, delivered like infrastructure.
                        </h1>
                        <p className="text-text-secondary text-lg leading-relaxed">
                            An SDK must be predictable, discoverable and safe. Our engineering approach focuses on correctness, performance and backwards compatibility so your partners can integrate once and scale confidently.
                        </p>
                    </div>
                </div>
            </section>

            {/* Technical Standards */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <div className="section-tag">Standards</div>
                        <h2 className="font-poppins font-bold text-3xl md:text-4xl text-text-primary mt-2">
                            Technical Standards We Implement
                        </h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {standards.map((s, i) => (
                            <div key={i} className="glass-card p-8">
                                <h3 className="font-poppins font-semibold text-text-primary text-xl mb-5">{s.title}</h3>
                                <ul className="space-y-3">
                                    {s.points.map((p, j) => (
                                        <li key={j} className="flex items-start gap-3">
                                            <CheckCircle size={16} className="text-accent-teal mt-0.5 shrink-0" />
                                            <span className="text-text-secondary text-sm">{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Code example */}
            <section className="py-16" style={{ background: '#0d1526' }}>
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="section-tag">Code Quality</div>
                            <h2 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary mt-2 mb-4">
                                Clean SDK Interfaces
                            </h2>
                            <p className="text-text-secondary leading-relaxed">
                                Every SDK we ship is designed for clarity and consistency from the first line. Typed interfaces, predictable error models, and clear naming conventions make adoption fast and integration errors rare.
                            </p>
                        </div>
                        <div className="glass-card overflow-hidden rounded-card">
                            <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(47,128,237,0.15)', background: 'rgba(0,0,0,0.3)' }}>
                                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                                <span className="text-text-secondary text-xs ml-2 font-mono">sdk-init.ts</span>
                            </div>
                            <pre className="p-6 text-xs leading-relaxed overflow-x-auto" style={{ color: '#E6F0FF', fontFamily: "'JetBrains Mono', monospace" }}>
                                <code>{codeExample}</code>
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deliverables */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <div className="section-tag">Deliverables</div>
                            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-text-primary mt-2 mb-6">
                                Every engagement can include:
                            </h2>
                            <p className="text-text-secondary leading-relaxed">
                                We don't just write code — we deliver complete, production-ready SDK systems. Each engagement is scoped to your platform, team, and delivery timeline.
                            </p>
                        </div>
                        <div className="glass-card p-8 space-y-4">
                            {deliverables.map((d, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle size={16} className="text-accent-teal mt-0.5 shrink-0" />
                                    <span className="text-text-primary text-sm">{d}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center" style={{ background: '#0d1526' }}>
                <div className="container-custom">
                    <h2 className="font-poppins font-bold text-3xl text-text-primary mb-4">
                        Ready to build a production-ready SDK?
                    </h2>
                    <Link to="/contact" className="btn-primary inline-flex mt-4">
                        Get in Touch <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    )
}
