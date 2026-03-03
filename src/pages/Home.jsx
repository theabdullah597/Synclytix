import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, CheckCircle, Code2, Layers, BookOpen, Zap, Shield, Eye, RefreshCw, ChevronRight } from 'lucide-react'
import { useEffect, useRef } from 'react'

const services = [
    {
        icon: <Code2 size={28} />,
        title: 'SDK Development',
        desc: 'Cross-platform SDKs built for adoption: clear APIs, consistent patterns, robust error handling, and predictable versioning.',
    },
    {
        icon: <Layers size={28} />,
        title: 'Integration Architecture',
        desc: 'We design the connective tissue between systems—API gateways, event pipelines, auth flows and service boundaries.',
    },
    {
        icon: <BookOpen size={28} />,
        title: 'Developer Experience',
        desc: 'We ship SDKs with complete docs, samples, tooling and test harnesses so integration teams can move quickly with confidence.',
    },
]

const whyPoints = [
    'Clean, opinionated API design',
    'Backwards compatibility strategies',
    'Strong typing and predictable contracts',
    'Observability and telemetry patterns',
    'Security-first authentication and key management',
]

const capabilities = [
    { title: 'Languages & Platforms', value: 'TypeScript, Python, Java/Kotlin, Swift, C#/.NET', icon: <Code2 size={20} /> },
    { title: 'Delivery', value: 'SDK + docs + samples + CI pipelines + release process', icon: <Zap size={20} /> },
    { title: 'Integration Patterns', value: 'REST, gRPC, webhooks, event-driven, streaming', icon: <Layers size={20} /> },
    { title: 'Security', value: 'OAuth2, JWT, HMAC signing, mTLS, secrets management', icon: <Shield size={20} /> },
    { title: 'Observability', value: 'Structured logging, telemetry hooks, trace correlation', icon: <Eye size={20} /> },
    { title: 'Versioning', value: 'Semver policy, deprecation plans, migration guides', icon: <RefreshCw size={20} /> },
]

const steps = [
    { num: '01', title: 'Discover', desc: 'We map your product requirements, target platforms and integration constraints.' },
    { num: '02', title: 'Design', desc: 'We define SDK architecture, API ergonomics, versioning rules, and error models.' },
    { num: '03', title: 'Build & Validate', desc: 'We implement, test, benchmark and harden—ensuring compatibility and stability.' },
    { num: '04', title: 'Ship & Support', desc: 'We provide documentation, sample apps, migration guidance and release automation.' },
]

const useCases = [
    'Payment and wallet SDKs',
    'Embedded onboarding flows',
    'Compliance / KYC / KYB SDKs',
    'Analytics and telemetry libraries',
    'Platform connectors and integration toolkits',
]


export default function Home() {
    return (
        <>
            <Helmet>
                <title>SDK Development & Integration Engineering | SYNCLYTIX</title>
                <meta name="description" content="SYNCLYTIX LTD builds secure, scalable SDKs and integration infrastructure for fintech, SaaS and enterprise platforms." />
            </Helmet>

            {/* HERO */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-transparent">
                {/* Soft glowing orbs */}
                <div className="absolute top-0 left-[20%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 bg-sky-500/30"></div>
                <div className="absolute bottom-0 right-[10%] w-[800px] h-[600px] rounded-full blur-[150px] opacity-[0.05] bg-blue-600/20"></div>

                <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-32 pb-20">
                    {/* Left */}
                    <div className="space-y-6 max-w-2xl">
                        <h1 className="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-text-primary tracking-tight">
                            Engineering SDKs that<br />
                            scale <span className="gradient-text">with confidence.</span>
                        </h1>
                        <p className="text-text-secondary text-lg leading-relaxed max-w-lg mb-8">
                            SYNCLYTIX builds high-performance SDKs and integration systems for fintech, SaaS, and enterprise platforms.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 w-full sm:w-auto justify-center">
                                Book Technical Call
                            </Link>
                            <Link to="/solutions" className="btn-secondary text-sm px-8 py-3.5 w-full sm:w-auto justify-center">
                                View Capabilities
                            </Link>
                        </div>
                    </div>

                    {/* Right — Hero Graphic as per mockup */}
                    <div className="hidden lg:flex relative h-[500px] w-full items-center justify-center">
                        <img
                            src="/assets/logo.png"
                            alt="SYNCLYTIX Logo Graphic"
                            className="h-96 w-auto object-contain drop-shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-transform duration-700 hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* SERVICES SNAPSHOT */}
            <section className="py-24 relative bg-transparent">
                {/* Divider glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-900/30 to-transparent"></div>

                <div className="container-custom">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <h2 className="font-poppins font-semibold text-3xl md:text-4xl text-text-primary mb-4">
                            What We Do
                        </h2>
                        <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                            SYNCLYTIX builds high-performance SDKs and integration systems for fintech, SaaS, and enterprise platforms.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-5 gap-8 items-center">
                        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
                            {services.slice(0, 2).map((s, i) => (
                                <div
                                    key={i}
                                    className="glass-card p-8 group relative overflow-hidden"
                                >
                                    {/* Top highlight */}
                                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 to-blue-600 opacity-50"></div>

                                    <div className="mb-6 h-16 w-16 rounded-xl bg-blue-900/30 border border-blue-500/20 flex items-center justify-center text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                                        {s.icon}
                                    </div>
                                    <h3 className="font-poppins font-semibold text-text-primary text-xl mb-3">{s.title}</h3>
                                    <p className="text-text-secondary text-xs leading-relaxed opacity-80">{s.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Graphic connecting right side */}
                        <div className="hidden lg:flex lg:col-span-2 justify-center items-center">
                            <img
                                src="/assets/logo.png"
                                alt="Services Graphic"
                                className="w-[70%] max-w-[300px] h-auto object-contain drop-shadow-[0_0_20px_rgba(56,189,248,0.3)] opacity-90 transition-transform duration-700 hover:-translate-y-2"
                            />
                        </div>
                    </div>

                    <div className="mt-12 text-center">
                        <Link to="/solutions" className="btn-secondary text-xs px-6 py-2.5 rounded hover:bg-white/5 border-white/10 text-white/70">
                            See All Solutions
                        </Link>
                    </div>
                </div>
            </section>

            {/* CAPABILITIES SNAPSHOT */}
            <section className="py-24 relative bg-transparent">
                {/* Divider glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent"></div>

                <div className="container-custom relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="font-poppins font-semibold text-3xl md:text-4xl text-text-primary">
                            Capabilities <span className="text-sky-400">Snapshot</span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Card 1 */}
                        <div className="glass-card p-6 flex flex-col items-center text-center group">
                            <div className="mb-4 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                                <Layers size={48} strokeWidth={1} />
                            </div>
                            <h3 className="font-poppins font-semibold text-text-primary text-sm mb-4">Languages &<br />Platforms</h3>
                            <ul className="text-xs text-text-secondary space-y-2 text-left w-full pl-4 opacity-80 list-disc">
                                <li>TypeScript, Javascript, Python</li>
                                <li>Architecture, Clang, C++, Go</li>
                            </ul>
                        </div>
                        {/* Card 2 */}
                        <div className="glass-card p-6 flex flex-col items-center text-center group">
                            <div className="mb-4 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                                <RefreshCw size={48} strokeWidth={1} />
                            </div>
                            <h3 className="font-poppins font-semibold text-text-primary text-sm mb-4">Delivery</h3>
                            <ul className="text-xs text-text-secondary space-y-2 text-left w-full pl-4 opacity-80 list-disc">
                                <li>Define SDK architecture</li>
                                <li>API design standards & modeling</li>
                                <li>Release static complexity</li>
                            </ul>
                        </div>
                        {/* Card 3 */}
                        <div className="glass-card p-6 flex flex-col items-center text-center group">
                            <div className="mb-4 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                                <Code2 size={48} strokeWidth={1} />
                            </div>
                            <h3 className="font-poppins font-semibold text-text-primary text-sm mb-4">Integration Patterns</h3>
                            <ul className="text-xs text-text-secondary space-y-2 text-left w-full pl-4 opacity-80 list-disc">
                                <li>Performance focused usages</li>
                                <li>Telecom, Fintech, and Smart devices</li>
                                <li>Industrial and Medical devices</li>
                            </ul>
                        </div>
                        {/* Card 4 */}
                        <div className="glass-card p-6 flex flex-col items-center text-center group">
                            <div className="mb-4 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                                <Shield size={48} strokeWidth={1} />
                            </div>
                            <h3 className="font-poppins font-semibold text-text-primary text-sm mb-4">Security</h3>
                            <ul className="text-xs text-text-secondary space-y-2 text-left w-full pl-4 opacity-80 list-disc">
                                <li>Consistent, distributed Gateway</li>
                                <li>Timebox production, Execution Rules</li>
                                <li>and telemetry orchestration</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA BAND */}
            <section className="py-32 relative overflow-hidden bg-transparent">
                {/* Divider glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-900/30 to-transparent"></div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[100px] opacity-10 bg-blue-600/30"></div>

                <div className="container-custom relative z-10 text-center">
                    <h2 className="font-poppins font-semibold text-3xl md:text-4xl text-text-primary mb-4 tracking-tight">
                        Ready to make <span className="text-sky-400">integration effortless?</span>
                    </h2>
                    <p className="text-text-secondary mb-10 max-w-xl mx-auto opacity-80">
                        Talk to our engineers. We'll outline a clear delivery plan and timeline.
                    </p>
                    <Link to="/contact" className="btn-primary text-sm px-10 py-3.5">
                        Contact SYNCLYTIX
                    </Link>
                </div>
            </section>
        </>
    )
}
