import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, Landmark, Cloud, Building2, BarChart3 } from 'lucide-react'

const industries = [
    {
        icon: Landmark,
        title: 'Fintech & Payments',
        subtitle: 'Wallets, payouts, onboarding, compliance flows.',
        problem: 'Payment platforms need SDKs that are secure by default, handle network failures gracefully, and work across mobile and server targets without inconsistency.',
        solution: 'We build SDKs with OAuth2/JWT auth, idempotent payment flows, strong error typing, and HMAC signing—ready for PCI-scoped environments.',
        tags: ['OAuth2', 'HMAC Signing', 'mTLS', 'Idempotency'],
        accent: '#2F80ED',
    },
    {
        icon: Cloud,
        title: 'SaaS Platforms',
        subtitle: 'Connectors, embedded features, customer integrations.',
        problem: 'SaaS businesses need partner SDKs that reduce onboarding friction, scale to hundreds of integrators, and stay stable across API versions.',
        solution: 'We deliver consistent API surfaces, deprecation-safe versioning, complete developer docs and sandbox environments that accelerate partner adoption.',
        tags: ['Semver', 'REST', 'Partner APIs', 'Sandboxing'],
        accent: '#00C2A8',
    },
    {
        icon: Building2,
        title: 'Enterprise Systems',
        subtitle: 'Internal SDKs for standardisation across teams and products.',
        problem: 'Large engineering orgs suffer from inconsistent integration patterns, duplicated auth logic, and poor observability across distributed teams.',
        solution: 'We design internal SDK frameworks that standardise patterns across squads—shared auth, error models, logging and release tooling.',
        tags: ['Standardisation', 'Observability', 'Auth', 'Release tooling'],
        accent: '#2F80ED',
    },
    {
        icon: BarChart3,
        title: 'Data & Analytics',
        subtitle: 'Telemetry libraries, ingestion clients, event schemas.',
        problem: 'Analytics platforms need lightweight, reliable ingestion SDKs that handle batching, retries, and structured event schemas without heavy dependencies.',
        solution: 'We build event-driven ingestion clients with structured telemetry hooks, batching strategies and schema validation built in from day one.',
        tags: ['Event-driven', 'Batching', 'Telemetry', 'Schemas'],
        accent: '#00C2A8',
    },
]

function IndustryPanel({ icon: Icon, tags, accent }) {
    return (
        <div
            className="glass-card rounded-card p-10 flex flex-col items-center justify-center gap-6 aspect-video"
            style={{ background: 'rgba(17,24,39,0.6)' }}
        >
            <Icon size={72} strokeWidth={1} style={{ color: accent }} className="opacity-80" />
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

export default function Industries() {
    return (
        <>
            <Helmet>
                <title>Industries We Serve | SYNCLYTIX</title>
                <meta name="description" content="SYNCLYTIX builds SDKs for fintech, SaaS platforms, enterprise systems, and data & analytics—platforms that cannot afford ambiguity." />
            </Helmet>

            {/* Hero */}
            <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))' }} />
                <div className="container-custom relative z-10 text-center">
                    <div className="section-tag">Industries</div>
                    <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
                        SDKs for platforms that{' '}
                        <span className="gradient-text">cannot afford ambiguity.</span>
                    </h1>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        We commonly support fintech, SaaS, enterprise systems, and data platforms — where reliability and developer trust are non-negotiable.
                    </p>
                </div>
            </section>

            {/* Industry blocks */}
            <section className="section-padding">
                <div className="container-custom space-y-16">
                    {industries.map((ind, i) => (
                        <div key={i} className="grid lg:grid-cols-2 gap-12 items-center">
                            {/* Content */}
                            <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                                <div className="flex items-center gap-3 mb-4">
                                    <ind.icon size={36} strokeWidth={1.5} style={{ color: ind.accent }} className="shrink-0" />
                                    <div>
                                        <h2 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">{ind.title}</h2>
                                        <p className="text-accent-teal text-sm">{ind.subtitle}</p>
                                    </div>
                                </div>
                                <div className="space-y-5 mt-6">
                                    <div className="glass-card p-5">
                                        <p className="text-xs uppercase tracking-widest text-text-secondary mb-2">The Challenge</p>
                                        <p className="text-text-secondary text-sm leading-relaxed">{ind.problem}</p>
                                    </div>
                                    <div className="glass-card p-5" style={{ borderColor: 'rgba(0,194,168,0.2)' }}>
                                        <p className="text-xs uppercase tracking-widest text-accent-teal mb-2">How We Solve It</p>
                                        <p className="text-text-secondary text-sm leading-relaxed">{ind.solution}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Illustration */}
                            <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                                <IndustryPanel icon={ind.icon} tags={ind.tags} accent={ind.accent} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24" style={{ background: '#0d1526' }}>
                <div className="container-custom text-center">
                    <h2 className="font-poppins font-bold text-3xl text-text-primary mb-4">
                        Don't see your industry?
                    </h2>
                    <p className="text-text-secondary mb-8 max-w-md mx-auto">
                        We work across many sectors. If your platform needs SDK engineering, let's talk.
                    </p>
                    <Link to="/contact" className="btn-primary inline-flex">
                        Contact SYNCLYTIX <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    )
}
