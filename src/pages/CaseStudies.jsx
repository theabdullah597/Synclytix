import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
    {
        tag: 'Fintech',
        title: 'Partner Integration SDK',
        challenge: 'A payments platform needed to reduce integration time and support burden across its growing partner network. Inconsistent auth patterns and poor error messages were causing high support ticket volumes.',
        approach: 'We standardised the auth model (OAuth2 + HMAC fallback), unified the error taxonomy, added automatic retries, and delivered complete onboarding docs and Postman collections.',
        outcome: 'Faster partner onboarding, significantly fewer integration tickets, and improved partner confidence in the platform.',
    },
    {
        tag: 'SaaS',
        title: 'Multi-Platform SDK Release Process',
        challenge: 'A SaaS company was shipping frequent breaking changes across four SDK targets (Web, iOS, Android, .NET). Partners were stuck on old versions because upgrades were too unpredictable.',
        approach: 'We introduced a semver policy, designed a deprecation plan with clear timelines, built an automated release pipeline (tags, changelogs, distribution), and created migration guides for each major version.',
        outcome: 'Stable adoption across partner ecosystem, predictable upgrade cycles, and reduced platform support load.',
    },
    {
        tag: 'Enterprise',
        title: 'Internal SDK Framework',
        challenge: 'A large enterprise had 8 product squads each implementing auth, logging, and API calls differently. No shared standards, inconsistent error handling, and zero observability across services.',
        approach: 'We designed a shared internal SDK with standardised auth middleware, structured logging hooks, and consistent error models. Built with TypeScript and full documentation for developer handover.',
        outcome: 'Engineering velocity improved, onboarding time for new engineers reduced, and observability gaps resolved.',
    },
    {
        tag: 'Analytics',
        title: 'Telemetry Ingestion Client',
        challenge: 'An analytics platform needed a lightweight event SDK that could run in browser, Node.js and mobile environments without blocking or losing events under load.',
        approach: 'We built a batched, retry-aware ingestion client with structured event schemas, offline queue support and configurable telemetry hooks.',
        outcome: 'Reliable event delivery across all platforms, reduced data loss under network degradation, and simplified integration for product teams.',
    },
]

export default function CaseStudies() {
    return (
        <>
            <Helmet>
                <title>Case Studies | SYNCLYTIX</title>
                <meta name="description" content="Selected SDK and integration engineering engagements by SYNCLYTIX LTD. Real challenges, structured approaches, and measurable outcomes." />
            </Helmet>

            {/* Hero */}
            <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))' }} />
                <div className="container-custom relative z-10 text-center">
                    <div className="section-tag">Case Studies</div>
                    <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
                        Selected <span className="gradient-text">Engagements</span>
                    </h1>
                    <p className="text-text-secondary text-lg max-w-xl mx-auto">
                        Real-world SDK and integration engineering work — challenges we've solved, approaches we've taken, outcomes we've delivered.
                    </p>
                </div>
            </section>

            {/* Case Study Grid */}
            <section className="section-padding">
                <div className="container-custom grid md:grid-cols-2 gap-8">
                    {caseStudies.map((cs, i) => (
                        <div key={i} className="glass-card p-8 flex flex-col gap-6 hover:-translate-y-1 transition-all duration-300">
                            {/* Tag */}
                            <div className="section-tag w-fit">{cs.tag}</div>

                            {/* Title */}
                            <h2 className="font-poppins font-bold text-xl text-text-primary">{cs.title}</h2>

                            {/* Challenge */}
                            <div>
                                <p className="text-xs uppercase tracking-widest text-text-secondary mb-2">Challenge</p>
                                <p className="text-text-secondary text-sm leading-relaxed">{cs.challenge}</p>
                            </div>

                            {/* Approach */}
                            <div>
                                <p className="text-xs uppercase tracking-widest text-accent-blue mb-2">Approach</p>
                                <p className="text-text-secondary text-sm leading-relaxed">{cs.approach}</p>
                            </div>

                            {/* Outcome */}
                            <div className="glass-card p-4 mt-auto" style={{ borderColor: 'rgba(0,194,168,0.2)', background: 'rgba(0,194,168,0.04)' }}>
                                <p className="text-xs uppercase tracking-widest text-accent-teal mb-2">Outcome</p>
                                <p className="text-text-secondary text-sm leading-relaxed">{cs.outcome}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center" style={{ background: '#0d1526' }}>
                <div className="container-custom">
                    <h2 className="font-poppins font-bold text-3xl text-text-primary mb-4">
                        Have a similar challenge?
                    </h2>
                    <p className="text-text-secondary mb-8 max-w-md mx-auto">
                        Let's discuss your SDK or integration project and define the right approach.
                    </p>
                    <Link to="/contact" className="btn-primary inline-flex">
                        Get in Touch <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    )
}
